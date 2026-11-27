"""Marketplace AI assistant.

Two engines:
  * Claude (claude-opus-5-5) when the `anthropic` package is installed and credentials are
    available (ANTHROPIC_API_KEY or an `ant auth login` profile).
  * A built-in catalogue matcher otherwise, so the assistant always works offline.

Both return the same shape:
  {"reply": str, "picks": [{"coId", "svcId", "why"}], "suggestions": [str], "engine": str}
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
CATALOG_PATH = os.path.join(ROOT, "data", "partners.json")
MODEL = os.environ.get("GM_ASSISTANT_MODEL", "claude-opus-5-5")

EMERGENCY = re.compile(
    r"chest pain|heart attack|stroke|can'?t breathe|cannot breathe|short(ness)? of breath|"
    r"suicid|kill myself|end my life|overdose|unconscious|severe bleeding|brustschmerz|notfall",
    re.I,
)
EMERGENCY_REPLY = (
    "This sounds like it could be an emergency. Please call 112 now, or go to the nearest emergency room. "
    "For urgent but non-life-threatening problems in Germany, call the on-call medical service on 116117. "
    "If you are having thoughts of ending your life, you can reach the Telefonseelsorge any time on 0800 111 0 111."
)

DEFAULT_SUGGESTIONS = ["I sleep badly", "Check my thyroid", "Lose weight with a doctor", "What does my GP see?"]


def load_catalog():
    with open(CATALOG_PATH) as f:
        return json.load(f)


def _price(p):
    try:
        return float(re.sub(r"[^0-9.,]", "", p).replace(",", "."))
    except ValueError:
        return 0.0


def _valid_picks(catalog, picks):
    out = []
    for p in picks or []:
        co = next((c for c in catalog["CO"] if c["id"] == p.get("coId")), None)
        if co and any(s["id"] == p.get("svcId") for s in co["services"]):
            out.append({"coId": co["id"], "svcId": p["svcId"], "why": (p.get("why") or "")[:160]})
    return out[:3]


# ------------------------------------------------------------------ local engine
TOPICS = [
    (r"gp|doctor see|share|sync|privacy|data|consent|datenschutz", "data"),
    (r"^\s*(hi|hello|hey|hallo|guten tag|moin)\b|how (does|do) (it|this|the marketplace) work|what is this|help me|what can you", "about"),
    (r"compare|difference|vs\.?|versus|which is better", "compare"),
]


def local_answer(catalog, text, context):
    q = text.lower()
    budget = None
    m = re.search(r"(under|below|less than|max(imum)?|up to|bis)\s*€?\s*(\d+)", q)
    if m:
        budget = float(m.group(3))
    elif re.search(r"cheap|budget|affordable|günstig", q):
        budget = 50.0

    words = [w for w in re.findall(r"[a-zäöüß0-9]+", q) if len(w) > 2]
    scored = []
    for co in catalog["CO"]:
        kws = catalog["KEYWORDS"].get(co["id"], [])
        co_hit = sum(2 for k in kws if k in q) + (3 if co["name"].lower() in q else 0)
        co_hit += sum(1 for w in words if w in co["cat"].lower() or w in co["tagline"].lower())
        for s in co["services"]:
            hay = " ".join([s["name"], s.get("desc", ""), s.get("sub", ""), s.get("badge", "")]).lower()
            score = co_hit + sum(2 for w in words if w in hay)
            if score <= 0:
                continue
            if budget is not None and _price(s["price"]) > budget:
                continue
            if s.get("badge") == "Most popular":
                score += 0.5
            scored.append((score, co, s))
    scored.sort(key=lambda x: -x[0])

    topic = next((name for pat, name in TOPICS if re.search(pat, q)), None)
    if topic == "data" and not scored:
        return {
            "reply": "You decide what is shared. When you order, you switch each item on or off. For example, lab results "
                     "can go to your GP, and your medication plan can go to the partner. Items you share sync into your "
                     "GoMedicus profile after the partner sends its first results. You can change or revoke this at any "
                     "time under My health services, and \"What your GP sees\" shows exactly what your GP can see.",
            "picks": [], "suggestions": ["Show me lab tests", "Open my health services", "Is my data stored in Germany?"]}
    if topic == "about" and not scored:
        return {
            "reply": "I can help you find the right health program or test from our verified partners. Tell me what is "
                     "bothering you or what you want to check, for example \"I wake up at night\" or \"vitamin test under "
                     "€70\", and I'll suggest options. I'll also explain what data each one can share with your GP.",
            "picks": [], "suggestions": DEFAULT_SUGGESTIONS}
    if not scored:
        cats = ", ".join(sorted({c["cat"] for c in catalog["CO"]}))
        extra = " within that budget" if budget is not None else ""
        return {
            "reply": "I couldn't find a matching product" + extra + ". Our partners cover " + cats + ". "
                     "Could you describe your goal or symptoms in a few words?",
            "picks": [], "suggestions": DEFAULT_SUGGESTIONS}

    top = []
    seen = set()
    for score, co, s in scored:  # prefer variety across partners
        if co["id"] in seen and len(scored) > 3:
            continue
        seen.add(co["id"])
        top.append((co, s))
        if len(top) == 3:
            break
    first_co, first_s = top[0]
    lines = ["Here are good matches from verified partners" + (" within your budget" if budget is not None else "") + ":"]
    picks = []
    for co, s in top:
        why = s.get("desc", "")
        picks.append({"coId": co["id"], "svcId": s["id"], "why": why})
    syncs = ", ".join(d["label"].lower() for d in first_co["toGp"][:2])
    lines.append("With your consent, " + first_co["name"] + " can sync " + syncs + " to your GoMedicus profile.")
    if topic == "compare" and len(top) > 1:
        a, b = top[0], top[1]
        lines.append(a[1]["name"] + " costs " + a[1]["price"] + " " + a[1]["period"] + ", and " + b[1]["name"]
                     + " costs " + b[1]["price"] + " " + b[1]["period"] + ".")
    sugg = ["Something cheaper", "What data is shared?", "Compare these"]
    return {"reply": " ".join(lines), "picks": picks, "suggestions": sugg}


# ------------------------------------------------------------------ Claude engine
REPLY_SCHEMA = {
    "type": "object",
    "properties": {
        "reply": {"type": "string"},
        "picks": {"type": "array", "items": {
            "type": "object",
            "properties": {"coId": {"type": "string"}, "svcId": {"type": "string"}, "why": {"type": "string"}},
            "required": ["coId", "svcId", "why"], "additionalProperties": False}},
        "suggestions": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["reply", "picks", "suggestions"],
    "additionalProperties": False,
}


def _system_prompt(catalog):
    lines = []
    for co in catalog["CO"]:
        lines.append("## %s (coId: %s) - %s, %s. Rating %s." % (co["name"], co["id"], co["cat"], co["tagline"], co["rating"]))
        for s in co["services"]:
            lines.append("- svcId %s: %s, %s %s. %s" % (s["id"], s["name"], s["price"], s["period"], s.get("desc", "")))
        lines.append("  Can sync to the patient's GP: " + "; ".join(d["label"] for d in co["toGp"]))
        lines.append("  May request from the patient's record: " + "; ".join(d["label"] for d in co["fromGp"]))
    return (
        "You are the shopping assistant of the GoMedicus Health Marketplace, a German platform where patients buy "
        "digital health programs and home tests from verified partners. Purchases link to the patient's GoMedicus "
        "profile, and results the patient chooses to share sync to their GP.\n\n"
        "Help the user find suitable products from the catalogue below and explain how data sharing works. "
        "Recommend only products in the catalogue, by their exact coId and svcId, with at most 3 picks, each with "
        "a one-sentence reason. Write 2-4 short sentences in plain language, in the user's language. "
        "You are not a doctor: do not diagnose, and suggest seeing their GP when symptoms are unclear, severe or "
        "persistent. For possible emergencies, tell them to call 112 and recommend no products. "
        "Offer 2-3 short follow-up questions the user might tap next, as suggestions.\n\n"
        "Catalogue:\n" + "\n".join(lines)
    )


def claude_answer(catalog, messages, context):
    import anthropic  # optional dependency

    client = anthropic.Anthropic()
    convo = [{"role": m["role"], "content": m["content"]} for m in messages[-12:]
             if m.get("role") in ("user", "assistant") and m.get("content")]
    if context:
        convo[-1] = {"role": "user", "content": convo[-1]["content"] + "\n\n(The user is currently viewing: " + context + ")"}
    response = client.beta.messages.create(
        model=MODEL,
        max_tokens=4000,
        betas=["server-side-fallback-2026-07-01"],
        fallbacks="default",
        system=[{"type": "text", "text": _system_prompt(catalog), "cache_control": {"type": "ephemeral"}}],
        output_config={"effort": "low", "format": {"type": "json_schema", "schema": REPLY_SCHEMA}},
        messages=convo,
    )
    if response.stop_reason == "refusal":
        return {"reply": "I can't help with that here. Please talk to your GP.", "picks": [], "suggestions": DEFAULT_SUGGESTIONS}
    text = next(b.text for b in response.content if b.type == "text")
    data = json.loads(text)
    return {"reply": data["reply"], "picks": _valid_picks(catalog, data.get("picks")),
            "suggestions": [s for s in data.get("suggestions", []) if isinstance(s, str)][:3]}


def claude_available():
    try:
        import anthropic  # noqa: F401
    except ImportError:
        return False
    return bool(os.environ.get("ANTHROPIC_API_KEY") or os.environ.get("ANTHROPIC_AUTH_TOKEN")
                or os.path.isdir(os.path.expanduser("~/.config/anthropic")))


def answer(messages, context=""):
    catalog = load_catalog()
    last = next((m["content"] for m in reversed(messages) if m.get("role") == "user"), "").strip()
    if not last:
        return {"reply": "Hi! What would you like to improve or check about your health?", "picks": [],
                "suggestions": DEFAULT_SUGGESTIONS, "engine": "local"}
    if EMERGENCY.search(last):
        return {"reply": EMERGENCY_REPLY, "picks": [], "suggestions": [], "engine": "safety"}
    if claude_available():
        try:
            out = claude_answer(catalog, messages, context)
            out["engine"] = "claude"
            return out
        except Exception as e:  # network, auth, rate limit: fall back to the local engine
            print("assistant: Claude unavailable, using local engine:", type(e).__name__, e)
    out = local_answer(catalog, last, context)
    if not out["picks"]:
        # Follow-ups like "something cheaper" or "compare these": reuse the previous request's topic.
        users = [m["content"] for m in messages if m.get("role") == "user" and m.get("content")]
        if len(users) > 1:
            again = local_answer(catalog, users[-2] + " " + last, context)
            if again["picks"]:
                out = again
    out["picks"] = _valid_picks(catalog, out["picks"])
    out["engine"] = "local"
    return out
