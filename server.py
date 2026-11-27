#!/usr/bin/env python3
"""GoMedicus Health Marketplace - local dev server.

Zero dependencies (Python 3 standard library only).
Serves the front end from ./public and a small JSON API backed by ./data/db.json.

    python3 server.py            # http://localhost:3001
    PORT=4000 python3 server.py  # other port
"""
import hashlib
import json
import os
import secrets
import threading
from datetime import datetime
from http import cookies
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

import assistant

ROOT = os.path.dirname(os.path.abspath(__file__))
PUBLIC = os.path.join(ROOT, "public")
DB_PATH = os.path.join(ROOT, "data", "db.json")
PORT = int(os.environ.get("PORT", "3001"))
COOKIE = "gm_session"
LOCK = threading.Lock()


# ---------------------------------------------------------------- storage
def hash_pw(password, salt=None):
    salt = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 120_000).hex()
    return salt + "$" + digest


def check_pw(password, stored):
    salt = stored.split("$", 1)[0]
    return secrets.compare_digest(hash_pw(password, salt), stored)


def catalog_js():
    return "window.GM_PARTNERS = " + json.dumps(assistant.load_catalog(), ensure_ascii=False) + ";\n"


def write_catalog_js():
    """Keep public/js/partners.js in step with data/partners.json, so static hosts (Vercel) can serve it."""
    path = os.path.join(PUBLIC, "js", "partners.js")
    body = catalog_js()
    if not os.path.exists(path) or open(path, encoding="utf-8").read() != body:
        with open(path, "w", encoding="utf-8") as f:
            f.write(body)


def seed_db():
    return {
        "users": [{
            "id": "u_demo",
            "firstName": "Lena",
            "lastName": "Hoffmann",
            "email": "lena.hoffmann@example.de",
            "password": hash_pw("demo-password"),
            "insurance": "Private insurance",
            "gp": "Dr. Jonas Hoffmann",
        }],
        "sessions": {},
        "connections": [{
            "id": "c_seed01", "userId": "u_demo", "coId": "probe", "svcId": "p1", "since": "Oct 2026", "active": True,
            "orderId": "o_seed01",
            "share": {"to_res": True, "to_note": True, "from_lab": False}, "lastSync": "2026-10-12T09:30:00",
        }],
        "orders": [{
            "id": "o_seed01", "userId": "u_demo", "coId": "probe", "svcId": "p1", "pay": "card", "price": "€69",
            "share": {"to_res": True, "to_note": True, "from_lab": False},
            "createdAt": "2026-10-03T18:12:00", "status": "confirmed",
        }],
    }


def load_db():
    if not os.path.exists(DB_PATH):
        save_db(seed_db())
    with open(DB_PATH) as f:
        db = json.load(f)
    for c in db["connections"]:  # older databases: connections had no id
        c.setdefault("id", "c_" + c["coId"] + "_" + c["svcId"])
    return db


def save_db(db):
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    tmp = DB_PATH + ".tmp"
    with open(tmp, "w") as f:
        json.dump(db, f, indent=2)
    os.replace(tmp, DB_PATH)


def public_user(u):
    return {k: u[k] for k in ("id", "firstName", "lastName", "email", "insurance", "gp")}


def user_conns(db, uid):
    return [{k: v for k, v in c.items() if k != "userId"} for c in db["connections"] if c["userId"] == uid]


def user_orders(db, uid):
    return [{k: v for k, v in o.items() if k != "userId"} for o in db["orders"] if o["userId"] == uid]


def state(db, u):
    """Everything the front end needs about the signed-in user."""
    if not u:
        return {"user": None, "connections": [], "orders": []}
    return {"user": public_user(u), "connections": user_conns(db, u["id"]), "orders": user_orders(db, u["id"])}


# ---------------------------------------------------------------- handler
class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=PUBLIC, **kw)

    def log_message(self, fmt, *args):
        print("%s  %s" % (datetime.now().strftime("%H:%M:%S"), fmt % args))

    def end_headers(self):
        if not self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    # -- helpers
    def send_json(self, status, payload, set_cookie=None):
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if set_cookie is not None:
            self.send_header("Set-Cookie", set_cookie)
        self.end_headers()
        self.wfile.write(body)

    def body(self):
        n = int(self.headers.get("Content-Length") or 0)
        if not n:
            return {}
        try:
            return json.loads(self.rfile.read(n) or b"{}")
        except ValueError:
            return {}

    def token(self):
        c = cookies.SimpleCookie(self.headers.get("Cookie", ""))
        return c[COOKIE].value if COOKIE in c else None

    def current_user(self, db):
        uid = db["sessions"].get(self.token() or "")
        return next((u for u in db["users"] if u["id"] == uid), None)

    def start_session(self, db, user):
        tok = secrets.token_urlsafe(24)
        db["sessions"][tok] = user["id"]
        return "%s=%s; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000" % (COOKIE, tok)

    # -- routing
    def do_GET(self):
        if self.path.split("?", 1)[0] == "/js/partners.js":
            # The catalogue lives in data/partners.json; the page gets it as a script.
            body = catalog_js().encode()
            self.send_response(200)
            self.send_header("Content-Type", "text/javascript; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            return self.wfile.write(body)
        if self.path.startswith("/api/"):
            return self.api("GET")
        # single page app: unknown non-file paths fall back to index.html
        path = self.path.split("?", 1)[0]
        if not os.path.exists(os.path.join(PUBLIC, path.lstrip("/"))):
            self.path = "/index.html"
        return super().do_GET()

    def do_POST(self):
        self.api("POST")

    def do_PATCH(self):
        self.api("PATCH")

    def api(self, method):
        path = self.path.split("?", 1)[0].rstrip("/")
        with LOCK:
            db = load_db()
            user = self.current_user(db)

            if method == "POST" and path == "/api/assistant":
                b = self.body()
                msgs = [m for m in (b.get("messages") or []) if isinstance(m, dict)][-20:]
                return self.send_json(200, assistant.answer(msgs, str(b.get("context") or "")[:200]))

            if method == "GET" and path == "/api/health":
                return self.send_json(200, {"ok": True})

            if method == "GET" and path == "/api/me":
                return self.send_json(200, state(db, user))

            if method == "POST" and path == "/api/auth/login":
                b = self.body()
                email = (b.get("email") or "").strip().lower()
                u = next((x for x in db["users"] if x["email"].lower() == email), None)
                if not u or not check_pw(b.get("password") or "", u["password"]):
                    return self.send_json(401, {"error": "Email or password is incorrect."})
                ck = self.start_session(db, u)
                save_db(db)
                return self.send_json(200, state(db, u), ck)

            if method == "POST" and path == "/api/auth/demo":
                u = next(x for x in db["users"] if x["id"] == "u_demo")
                ck = self.start_session(db, u)
                save_db(db)
                return self.send_json(200, state(db, u), ck)

            if method == "POST" and path == "/api/auth/register":
                b = self.body()
                first, last = (b.get("firstName") or "").strip(), (b.get("lastName") or "").strip()
                email, pw = (b.get("email") or "").strip().lower(), b.get("password") or ""
                if not first or not last or "@" not in email:
                    return self.send_json(400, {"error": "Please fill in name and a valid email."})
                if len(pw) < 8:
                    return self.send_json(400, {"error": "Password must be at least 8 characters."})
                if any(x["email"].lower() == email for x in db["users"]):
                    return self.send_json(409, {"error": "An account with this email already exists. Sign in instead."})
                u = {"id": "u_" + secrets.token_hex(6), "firstName": first, "lastName": last, "email": email,
                     "password": hash_pw(pw), "insurance": "Private insurance", "gp": "Dr. Jonas Hoffmann"}
                db["users"].append(u)
                ck = self.start_session(db, u)
                save_db(db)
                return self.send_json(201, state(db, u), ck)

            if method == "POST" and path == "/api/auth/logout":
                db["sessions"].pop(self.token() or "", None)
                save_db(db)
                return self.send_json(200, {"ok": True}, "%s=; Path=/; Max-Age=0" % COOKIE)

            if not user:
                return self.send_json(401, {"error": "Please sign in."})

            if method == "POST" and path == "/api/orders":
                b = self.body()
                co_id, svc_id = b.get("coId"), b.get("svcId")
                if not co_id or not svc_id:
                    return self.send_json(400, {"error": "coId and svcId are required."})
                share = {k: bool(v) for k, v in (b.get("share") or {}).items()}
                since = datetime.now().strftime("%b %Y")
                order = {"id": "o_" + secrets.token_hex(6), "userId": user["id"], "coId": co_id, "svcId": svc_id,
                         "pay": b.get("pay") or "card", "price": b.get("price"), "share": share,
                         "createdAt": datetime.now().isoformat(timespec="seconds"), "status": "confirmed"}
                db["orders"].append(order)
                # One connection per product: a second product from the same partner is added alongside.
                # Re-ordering the same product renews that connection.
                old = next((c for c in db["connections"]
                            if c["userId"] == user["id"] and c["coId"] == co_id and c["svcId"] == svc_id), None)
                conn_id = old["id"] if old else "c_" + secrets.token_hex(6)
                db["connections"] = [c for c in db["connections"] if c is not old]
                db["connections"].append({"id": conn_id, "userId": user["id"], "coId": co_id, "svcId": svc_id, "since": since,
                                          "active": True, "share": share, "orderId": order["id"], "lastSync": None})
                order["connectionId"] = conn_id
                save_db(db)
                return self.send_json(201, dict(state(db, user), order=order))

            if method == "GET" and path == "/api/orders":
                return self.send_json(200, {"orders": [o for o in db["orders"] if o["userId"] == user["id"]]})

            if method == "POST" and path.startswith("/api/connections/") and path.endswith("/sync"):
                # Demo helper: pretend the partner delivered its first results.
                conn_id = path.split("/")[3]
                conn = next((c for c in db["connections"] if c["userId"] == user["id"] and c["id"] == conn_id), None)
                if not conn:
                    return self.send_json(404, {"error": "Connection not found."})
                conn["lastSync"] = datetime.now().isoformat(timespec="seconds")
                save_db(db)
                return self.send_json(200, state(db, user))

            if method == "PATCH" and path.startswith("/api/connections/"):
                conn_id = path.rsplit("/", 1)[1]
                conn = next((c for c in db["connections"] if c["userId"] == user["id"] and c["id"] == conn_id), None)
                if not conn:
                    return self.send_json(404, {"error": "Connection not found."})
                b = self.body()
                if "active" in b:
                    conn["active"] = bool(b["active"])
                for k, v in (b.get("share") or {}).items():
                    conn["share"][k] = bool(v)
                save_db(db)
                return self.send_json(200, state(db, user))

            return self.send_json(404, {"error": "Not found"})


if __name__ == "__main__":
    load_db()
    write_catalog_js()
    httpd = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print("GoMedicus Health Marketplace running at http://localhost:%d" % PORT)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
