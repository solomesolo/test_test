/* @ds-bundle: {"format":4,"namespace":"GoMedicusDesignSystem_dc463a","components":[],"sourceHashes":{"design_handoff_kids_landing/design/kids.jsx":"bebc68323536","gomedicus-kids/kids.jsx":"a44b5ae3dbce","ui_kits/app/components.jsx":"9a66a077784a","ui_kits/app/standalone-components.jsx":"5c394e01a84d","ui_kits/web/components.jsx":"98764dda5069"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.GoMedicusDesignSystem_dc463a = window.GoMedicusDesignSystem_dc463a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// design_handoff_kids_landing/design/kids.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// GoMedicus Kids — Landing Page
const {
  useState,
  useEffect
} = React;
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroVariant": "widget",
  "accentColor": "green",
  "tone": "warm"
} /*EDITMODE-END*/;
const Icon = ({
  name,
  size = 16,
  stroke = 1.75,
  style,
  ...rest
}) => /*#__PURE__*/React.createElement("i", _extends({
  "data-lucide": name,
  style: {
    width: size,
    height: size,
    strokeWidth: stroke,
    display: 'inline-flex',
    ...style
  }
}, rest));
const Header = () => /*#__PURE__*/React.createElement("header", {
  className: "k-header"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-header-inner"
}, /*#__PURE__*/React.createElement("a", {
  className: "k-logo"
}, /*#__PURE__*/React.createElement("img", {
  src: "../assets/logo_full.svg",
  alt: "GoMedicus"
}), /*#__PURE__*/React.createElement("span", {
  className: "sub"
}, "Kids")), /*#__PURE__*/React.createElement("nav", null, /*#__PURE__*/React.createElement("a", null, "Praxen finden"), /*#__PURE__*/React.createElement("a", null, "U-Untersuchungen"), /*#__PURE__*/React.createElement("a", null, "Video-Sprechstunde"), /*#__PURE__*/React.createElement("a", null, "Prime Familie")), /*#__PURE__*/React.createElement("button", {
  className: "k-hero-widget",
  style: {
    padding: '10px 18px',
    fontSize: 14,
    fontWeight: 600,
    background: 'var(--kids-accent)',
    color: 'var(--kids-accent-ink)',
    border: 0,
    borderRadius: 10,
    cursor: 'pointer',
    boxShadow: 'none'
  }
}, "Termin buchen")));
const Hero = () => /*#__PURE__*/React.createElement("section", {
  className: "k-hero"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-hero-left"
}, /*#__PURE__*/React.createElement("span", {
  className: "k-hero-eyebrow"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "heart",
  size: 14
}), "P\xE4diatrie im GoMedicus-Netzwerk"), /*#__PURE__*/React.createElement("h1", null, "Kindermedizin, die ", /*#__PURE__*/React.createElement("em", null, "mitw\xE4chst"), "."), /*#__PURE__*/React.createElement("p", {
  className: "lede"
}, "Von der U1 bis zur J2: feste Kinder\xE4rzt\xB7innen, schnelle Video-Sprechstunden bei Fieber und ein digitaler Impfpass, den Sie nie wieder suchen m\xFCssen."), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 10,
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 32
  }
}, /*#__PURE__*/React.createElement("button", {
  style: {
    background: 'var(--kids-accent)',
    color: 'var(--kids-accent-ink)',
    border: 0,
    borderRadius: 12,
    padding: '14px 22px',
    font: '700 15px/1 var(--font-sans)',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "calendar-check",
  size: 16,
  stroke: 2
}), "Termin f\xFCr mein Kind"), /*#__PURE__*/React.createElement("button", {
  style: {
    background: 'transparent',
    color: 'var(--navy)',
    border: '1px solid #E5E7EB',
    borderRadius: 12,
    padding: '14px 22px',
    font: '600 15px/1 var(--font-sans)',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "map-pin",
  size: 16,
  stroke: 2
}), "Praxen in der N\xE4he")), /*#__PURE__*/React.createElement("div", {
  className: "k-hero-photo",
  style: {
    aspectRatio: '16/10'
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "brief"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "tag"
}, "Bild-Briefing"), /*#__PURE__*/React.createElement("div", {
  className: "label"
}, "Kind (4 J.) + Kinder\xE4rztin, Untersuchungsgespr\xE4ch"), /*#__PURE__*/React.createElement("div", {
  className: "desc"
}, "Nat\xFCrliches Fensterlicht. Weiche Pastell-Praxis. Kind lacht entspannt, \xC4rztin h\xF6rt mit Stethoskop. Keine sterile Klinik-Optik."), /*#__PURE__*/React.createElement("div", {
  className: "specs"
}, /*#__PURE__*/React.createElement("span", {
  className: "spec"
}, "16:10"), /*#__PURE__*/React.createElement("span", {
  className: "spec"
}, "warm"), /*#__PURE__*/React.createElement("span", {
  className: "spec"
}, "nat\xFCrlich"))), /*#__PURE__*/React.createElement("div", {
  className: "footer"
}, "Platzhalter \u2014 echtes Foto folgt.")))), /*#__PURE__*/React.createElement("div", {
  className: "k-hero-right"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-hero-widget"
}, /*#__PURE__*/React.createElement("h3", null, /*#__PURE__*/React.createElement(Icon, {
  name: "calendar-check",
  size: 18,
  stroke: 2
}), "Termin buchen"), /*#__PURE__*/React.createElement("div", {
  className: "field"
}, /*#__PURE__*/React.createElement("label", null, "Kind"), /*#__PURE__*/React.createElement("div", {
  className: "gom-input",
  style: {
    background: '#FAFAFB'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "user",
  style: {
    color: '#94A3B8'
  }
}), /*#__PURE__*/React.createElement("select", {
  style: {
    border: 0,
    background: 'transparent',
    flex: 1,
    font: 'inherit',
    color: 'inherit'
  }
}, /*#__PURE__*/React.createElement("option", null, "Mila, 4 Jahre"), /*#__PURE__*/React.createElement("option", null, "Jonas, 8 Jahre"), /*#__PURE__*/React.createElement("option", null, "Neues Kind hinzuf\xFCgen\u2026")))), /*#__PURE__*/React.createElement("div", {
  className: "field"
}, /*#__PURE__*/React.createElement("label", null, "Anlass"), /*#__PURE__*/React.createElement("div", {
  className: "gom-input",
  style: {
    background: '#FAFAFB'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "stethoscope",
  style: {
    color: '#94A3B8'
  }
}), /*#__PURE__*/React.createElement("select", {
  style: {
    border: 0,
    background: 'transparent',
    flex: 1,
    font: 'inherit',
    color: 'inherit'
  }
}, /*#__PURE__*/React.createElement("option", null, "U8 \u2013 Vorsorge (3,5\u20134 J.)"), /*#__PURE__*/React.createElement("option", null, "Akutes Problem (Fieber, Husten\u2026)"), /*#__PURE__*/React.createElement("option", null, "Impfung"), /*#__PURE__*/React.createElement("option", null, "Sonstiges")))), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 10
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "field",
  style: {
    margin: 0
  }
}, /*#__PURE__*/React.createElement("label", null, "Praxis"), /*#__PURE__*/React.createElement("div", {
  className: "gom-input",
  style: {
    background: '#FAFAFB',
    padding: '9px 12px'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "map-pin",
  style: {
    color: '#94A3B8'
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 13
  }
}, "Berlin Mitte"))), /*#__PURE__*/React.createElement("div", {
  className: "field",
  style: {
    margin: 0
  }
}, /*#__PURE__*/React.createElement("label", null, "Format"), /*#__PURE__*/React.createElement("div", {
  className: "gom-input",
  style: {
    background: '#FAFAFB',
    padding: '9px 12px'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "video",
  style: {
    color: '#94A3B8'
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 13
  }
}, "Vor Ort")))), /*#__PURE__*/React.createElement("button", {
  className: "btn-cta"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 16,
  stroke: 2.5
}), "Freie Termine anzeigen"), /*#__PURE__*/React.createElement("div", {
  className: "k-hero-trust"
}, /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "star"
}), "4,9 \xB7 1.240 Eltern"), /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "clock"
}), "meist < 48 h"), /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "shield-check"
}), "DSGVO")), /*#__PURE__*/React.createElement("div", {
  className: "k-kassen"
}, /*#__PURE__*/React.createElement("b", null, "Alle Kassen:"), /*#__PURE__*/React.createElement("span", {
  className: "kk"
}, "TK"), /*#__PURE__*/React.createElement("span", {
  className: "kk"
}, "AOK"), /*#__PURE__*/React.createElement("span", {
  className: "kk"
}, "BARMER"), /*#__PURE__*/React.createElement("span", {
  className: "kk"
}, "DAK"), /*#__PURE__*/React.createElement("span", {
  className: "kk"
}, "+ privat")))));
const U_UNTERSUCHUNGEN = [{
  id: 'u1',
  label: 'U1',
  when: 'Geburt',
  done: true,
  desc: 'Erstuntersuchung · Direkt nach der Geburt',
  icon: 'baby'
}, {
  id: 'u2',
  label: 'U2',
  when: '3.–10. Tag',
  done: true,
  desc: 'Basis-Check · Herz, Atmung, Reflexe',
  icon: 'baby'
}, {
  id: 'u3',
  label: 'U3',
  when: '4.–5. Woche',
  done: true,
  desc: 'Entwicklung · Hüfte, Hören, Sehen',
  icon: 'ear'
}, {
  id: 'u4',
  label: 'U4',
  when: '3.–4. Monat',
  done: true,
  desc: 'Impfungen beginnen · 6-fach-Impfung',
  icon: 'syringe'
}, {
  id: 'u5',
  label: 'U5',
  when: '6.–7. Monat',
  active: true,
  desc: 'Motorik & Ernährung · Nächste Vorsorge: 12. Juni 2026',
  icon: 'activity'
}, {
  id: 'u6',
  label: 'U6',
  when: '10.–12. Monat',
  upcoming: true,
  desc: 'Sprache & Bewegung',
  icon: 'message-circle'
}, {
  id: 'u7',
  label: 'U7',
  when: '21.–24. Monat',
  desc: 'Sprachentwicklung · Zähne',
  icon: 'smile'
}, {
  id: 'u8',
  label: 'U8',
  when: '3,5–4 Jahre',
  desc: 'Schulfähigkeit · Sehtest',
  icon: 'glasses'
}, {
  id: 'u9',
  label: 'U9',
  when: '5 Jahre',
  desc: 'Vor-Einschulung · Koordination',
  icon: 'graduation-cap'
}, {
  id: 'j1',
  label: 'J1',
  when: '12–14 Jahre',
  desc: 'Pubertät · Impfstatus',
  icon: 'user'
}, {
  id: 'j2',
  label: 'J2',
  when: '16–17 Jahre',
  desc: 'Übergang Erwachsenenmedizin',
  icon: 'user-check'
}];
const Timeline = () => {
  const [sel, setSel] = useState(4); // U5 aktiv
  const cur = U_UNTERSUCHUNGEN[sel];
  return /*#__PURE__*/React.createElement("section", {
    className: "k-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k-sec-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Vorsorge-Zeitleiste"), /*#__PURE__*/React.createElement("h2", null, "U1 bis J2 \u2014 und Sie verpassen keinen Termin."), /*#__PURE__*/React.createElement("p", null, "Wir erinnern Sie automatisch an die n\xE4chste Untersuchung, die passt. Sie sehen jederzeit, was ansteht.")), /*#__PURE__*/React.createElement("div", {
    className: "k-timeline"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k-tl-track"
  }, U_UNTERSUCHUNGEN.map((u, i) => /*#__PURE__*/React.createElement("div", {
    key: u.id,
    className: 'k-tl-node ' + (u.done ? 'done ' : '') + (u.active ? 'active ' : '') + (u.upcoming ? 'upcoming ' : '') + (sel === i ? 'sel' : ''),
    onClick: () => setSel(i)
  }, /*#__PURE__*/React.createElement("div", {
    className: "age"
  }, u.when.split('·')[0]), /*#__PURE__*/React.createElement("div", {
    className: "dot"
  }, u.done ? /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16,
    stroke: 3
  }) : u.label), /*#__PURE__*/React.createElement("div", {
    className: "label"
  }, u.label))))), /*#__PURE__*/React.createElement("div", {
    className: "k-tl-detail"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: cur.icon,
    size: 28
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", null, cur.label, " \u2014 ", cur.when), /*#__PURE__*/React.createElement("p", null, cur.desc)), /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'var(--kids-accent)',
      color: 'var(--kids-accent-ink)',
      border: 0,
      borderRadius: 12,
      padding: '12px 20px',
      font: '600 14px/1 var(--font-sans)',
      cursor: 'pointer',
      whiteSpace: 'nowrap'
    }
  }, cur.done ? 'Befund ansehen' : cur.active ? 'Termin buchen' : 'Erinnern lassen')));
};
const Features = () => /*#__PURE__*/React.createElement("section", {
  className: "k-section alt"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "k-sec-head"
}, /*#__PURE__*/React.createElement("span", {
  className: "eyebrow"
}, "Was Sie bekommen"), /*#__PURE__*/React.createElement("h2", null, "Alles, was Eltern 2026 erwarten d\xFCrfen."), /*#__PURE__*/React.createElement("p", null, "Keine Faxe, keine Wartezimmer-Schlachten bei 39 Grad Fieber, kein verlorener gelber Impfpass.")), /*#__PURE__*/React.createElement("div", {
  className: "k-features"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-feat green"
}, /*#__PURE__*/React.createElement("div", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "video",
  size: 24
})), /*#__PURE__*/React.createElement("h3", null, "Video bei Fieber & Erk\xE4ltung"), /*#__PURE__*/React.createElement("p", null, "Innerhalb von 30 Minuten mit einer Kinder\xE4rztin sprechen. Rezept, Krankschreibung, Beratung \u2014 ohne das Kind aus dem Bett zu holen."), /*#__PURE__*/React.createElement("a", {
  className: "learn"
}, "So funktioniert's ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14,
  stroke: 2.5
}))), /*#__PURE__*/React.createElement("div", {
  className: "k-feat blue"
}, /*#__PURE__*/React.createElement("div", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "shield",
  size: 24
})), /*#__PURE__*/React.createElement("h3", null, "Digitaler Impfpass"), /*#__PURE__*/React.createElement("p", null, "Alle Impfungen automatisch dokumentiert. Push-Reminder f\xFCr die n\xE4chste Auffrischung. Export f\xFCr Kita, Schule, Reise."), /*#__PURE__*/React.createElement("a", {
  className: "learn"
}, "Details ansehen ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14,
  stroke: 2.5
}))), /*#__PURE__*/React.createElement("div", {
  className: "k-feat warm"
}, /*#__PURE__*/React.createElement("div", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "calendar-heart",
  size: 24
})), /*#__PURE__*/React.createElement("h3", null, "Vorsorge-Zeitleiste"), /*#__PURE__*/React.createElement("p", null, "U1 bis J2 auf einen Blick. Wir melden uns rechtzeitig, bevor die n\xE4chste Untersuchung f\xE4llig ist \u2014 f\xFCr jedes Kind einzeln."), /*#__PURE__*/React.createElement("a", {
  className: "learn"
}, "Zeitleiste \xF6ffnen ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14,
  stroke: 2.5
}))))));
const PRAXEN = [{
  name: 'Kinderarztpraxis Mitte',
  addr: 'Chausseestraße 88, 10115 Berlin',
  km: '1,2 km',
  wait: 'ca. 2 Tage',
  team: '4 Ärzt·innen'
}, {
  name: 'Kinderarztpraxis Prenzlberg',
  addr: 'Schönhauser Allee 140, 10437 Berlin',
  km: '3,4 km',
  wait: 'ca. 4 Tage',
  team: '3 Ärzt·innen'
}, {
  name: 'Kinderarztpraxis Hamburg Eimsbüttel',
  addr: 'Osterstraße 112, 20255 Hamburg',
  km: '—',
  wait: 'ca. 3 Tage',
  team: '5 Ärzt·innen'
}, {
  name: 'Kinderarztpraxis München Schwabing',
  addr: 'Leopoldstr. 76, 80802 München',
  km: '—',
  wait: 'ca. 1 Tag',
  team: '4 Ärzt·innen'
}];
const Praxen = () => /*#__PURE__*/React.createElement("section", {
  className: "k-section"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-sec-head"
}, /*#__PURE__*/React.createElement("span", {
  className: "eyebrow"
}, "Praxen-Netzwerk"), /*#__PURE__*/React.createElement("h2", null, "Kinder\xE4rzt\xB7innen, die Sie kennen."), /*#__PURE__*/React.createElement("p", null, "12 p\xE4diatrische Praxen in Berlin, Hamburg und M\xFCnchen \u2014 alle mit denselben digitalen Services, einer gemeinsamen Akte.")), /*#__PURE__*/React.createElement("div", {
  className: "k-praxen"
}, PRAXEN.map(p => /*#__PURE__*/React.createElement("a", {
  className: "k-praxis",
  key: p.name
}, /*#__PURE__*/React.createElement("div", {
  className: "pin"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "map-pin",
  size: 24
})), /*#__PURE__*/React.createElement("div", {
  className: "info"
}, /*#__PURE__*/React.createElement("h3", null, p.name), /*#__PURE__*/React.createElement("div", {
  className: "addr"
}, p.addr), /*#__PURE__*/React.createElement("div", {
  className: "meta"
}, /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "navigation"
}), p.km), /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "clock"
}), p.wait), /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "users"
}), p.team))), /*#__PURE__*/React.createElement(Icon, {
  name: "chevron-right",
  size: 20,
  style: {
    color: '#CBD5E1'
  }
})))), /*#__PURE__*/React.createElement("div", {
  style: {
    textAlign: 'center',
    marginTop: 28
  }
}, /*#__PURE__*/React.createElement("button", {
  style: {
    background: 'transparent',
    color: 'var(--navy)',
    border: '1px solid #E5E7EB',
    borderRadius: 12,
    padding: '12px 20px',
    font: '600 14px/1 var(--font-sans)',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8
  }
}, "Alle 12 Praxen auf Karte ", /*#__PURE__*/React.createElement(Icon, {
  name: "map",
  size: 14,
  stroke: 2
}))));
const TESTIS = [{
  q: 'Endlich eine Praxis, die versteht, dass wir mit drei Kindern nicht zweimal die Woche im Wartezimmer sitzen können. Die Video-Sprechstunde bei Mittelohr­entzündung war Gold wert.',
  name: 'Jana K.',
  ctx: 'Mutter von 3 (2, 5, 8 Jahre)'
}, {
  q: 'Der digitale Impfpass hat uns schon zweimal im Urlaub gerettet. Kita-Nachweis? Zwei Taps. Was früher ein Drama war, dauert jetzt 10 Sekunden.',
  name: 'Thomas R.',
  ctx: 'Vater einer 4-Jährigen'
}, {
  q: 'Unsere Kinderärztin nimmt sich Zeit, die App erinnert uns freundlich an die U-Untersuchungen, und bei akuten Sachen sind wir per Video innerhalb einer Stunde dran. Besser geht es nicht.',
  name: 'Aylin & Marc',
  ctx: 'Eltern von Zwillingen (2 Jahre)'
}];
const Testimonials = () => /*#__PURE__*/React.createElement("section", {
  className: "k-section alt"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "k-sec-head"
}, /*#__PURE__*/React.createElement("span", {
  className: "eyebrow"
}, "Was Eltern sagen"), /*#__PURE__*/React.createElement("h2", null, "4,9 \u2605 aus 1.240 Bewertungen."), /*#__PURE__*/React.createElement("p", null, "Die ehrlichsten Rezensent\xB7innen der Welt: M\xFCtter und V\xE4ter, die montags um 7 Uhr fr\xFCh einen Termin brauchen.")), /*#__PURE__*/React.createElement("div", {
  className: "k-testimonials"
}, TESTIS.map(t => /*#__PURE__*/React.createElement("div", {
  className: "k-testi",
  key: t.name
}, /*#__PURE__*/React.createElement("div", {
  className: "quote-mark"
}, "\u201C"), /*#__PURE__*/React.createElement("div", {
  className: "stars"
}, "\u2605\u2605\u2605\u2605\u2605"), /*#__PURE__*/React.createElement("blockquote", null, t.q), /*#__PURE__*/React.createElement("div", {
  className: "who"
}, /*#__PURE__*/React.createElement("div", {
  className: "av"
}, t.name[0]), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "name"
}, t.name), /*#__PURE__*/React.createElement("div", {
  className: "ctx"
}, t.ctx))))))));
const Prime = () => /*#__PURE__*/React.createElement("section", {
  className: "k-prime"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-prime-inner"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
  className: "eyebrow"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "star",
  size: 14,
  stroke: 2.5
}), "Prime Familie"), /*#__PURE__*/React.createElement("h2", null, "Wenn jede Minute z\xE4hlt."), /*#__PURE__*/React.createElement("p", null, "Ein Tarif f\xFCr die ganze Familie. Priorit\xE4t bei Terminen, Video-Sprechstunde ohne Warteschleife, und eine feste Ansprechperson f\xFCr alle Gesundheitsfragen."), /*#__PURE__*/React.createElement("ul", {
  className: "k-prime-benefits"
}, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "check",
  size: 14,
  stroke: 3
})), "Priorit\xE4ts-Termine f\xFCr alle Kinder im Konto"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "check",
  size: 14,
  stroke: 3
})), "Video-Sprechstunde Kinderarzt innerhalb 30 Min."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "check",
  size: 14,
  stroke: 3
})), "Pers\xF6nlicher Care-Kontakt per Chat & Telefon"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "check",
  size: 14,
  stroke: 3
})), "Erinnerungen & digitaler Impfpass inklusive"))), /*#__PURE__*/React.createElement("div", {
  className: "k-prime-price"
}, /*#__PURE__*/React.createElement("span", {
  className: "tag"
}, "Familientarif"), /*#__PURE__*/React.createElement("div", {
  className: "p"
}, /*#__PURE__*/React.createElement("span", {
  className: "big"
}, "29"), /*#__PURE__*/React.createElement("span", {
  className: "unit"
}, ",90 \u20AC / Monat")), /*#__PURE__*/React.createElement("div", {
  className: "fam"
}, "F\xFCr zwei Erwachsene und bis zu vier Kinder. Jederzeit k\xFCndbar."), /*#__PURE__*/React.createElement("button", {
  className: "btn"
}, "Prime Familie 30 Tage testen"), /*#__PURE__*/React.createElement("div", {
  className: "cancel"
}, "Kein Risiko. Kein Papierkram."))));
const Footer = () => /*#__PURE__*/React.createElement("footer", {
  className: "k-footer"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-footer-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "brand"
}, /*#__PURE__*/React.createElement("img", {
  src: "../assets/logo_full.svg",
  alt: "GoMedicus"
}), /*#__PURE__*/React.createElement("p", null, "Das deutschlandweite Netzwerk f\xFCr Hausarzt- und Kindermedizin.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "F\xFCr Eltern"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Termin buchen")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Video-Sprechstunde")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Digitaler Impfpass")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Prime Familie")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Praxen"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Alle Standorte")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "U-Untersuchungen")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Impfungen")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Notfall-Hinweise")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Rechtliches"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Impressum")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Datenschutz")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "AGB"))))), /*#__PURE__*/React.createElement("div", {
  className: "legal"
}, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 GoMedicus Group GmbH \xB7 Kids"), /*#__PURE__*/React.createElement("span", null, "Serverstandort Deutschland")));
const Tweaks = ({
  state,
  set
}) => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = e => {
      if (e.data?.type === '__activate_edit_mode') setOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', h);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', h);
  }, []);
  const persist = edits => {
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
  };
  const setKey = (k, v) => {
    set(s => ({
      ...s,
      [k]: v
    }));
    persist({
      [k]: v
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: 'tweaks ' + (open ? 'open' : '')
  }, /*#__PURE__*/React.createElement("h4", null, "Tweaks ", /*#__PURE__*/React.createElement("span", {
    className: "close",
    onClick: () => setOpen(false)
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "tweak"
  }, /*#__PURE__*/React.createElement("label", null, "Akzentfarbe"), /*#__PURE__*/React.createElement("div", {
    className: "opts"
  }, /*#__PURE__*/React.createElement("button", {
    className: state.accentColor === 'green' ? 'on' : '',
    onClick: () => setKey('accentColor', 'green')
  }, "Prime-Gr\xFCn"), /*#__PURE__*/React.createElement("button", {
    className: state.accentColor === 'warm' ? 'on' : '',
    onClick: () => setKey('accentColor', 'warm')
  }, "Pfirsich"), /*#__PURE__*/React.createElement("button", {
    className: state.accentColor === 'blue' ? 'on' : '',
    onClick: () => setKey('accentColor', 'blue')
  }, "Action-Blau"))), /*#__PURE__*/React.createElement("div", {
    className: "tweak"
  }, /*#__PURE__*/React.createElement("label", null, "Hero-Variante"), /*#__PURE__*/React.createElement("div", {
    className: "opts"
  }, /*#__PURE__*/React.createElement("button", {
    className: state.heroVariant === 'widget' ? 'on' : '',
    onClick: () => setKey('heroVariant', 'widget')
  }, "Widget"), /*#__PURE__*/React.createElement("button", {
    className: state.heroVariant === 'simple' ? 'on' : '',
    onClick: () => setKey('heroVariant', 'simple')
  }, "Schlicht"))), /*#__PURE__*/React.createElement("div", {
    className: "tweak"
  }, /*#__PURE__*/React.createElement("label", null, "Tonalit\xE4t"), /*#__PURE__*/React.createElement("div", {
    className: "opts"
  }, /*#__PURE__*/React.createElement("button", {
    className: state.tone === 'warm' ? 'on' : '',
    onClick: () => setKey('tone', 'warm')
  }, "W\xE4rmer"), /*#__PURE__*/React.createElement("button", {
    className: state.tone === 'system' ? 'on' : '',
    onClick: () => setKey('tone', 'system')
  }, "System-nah"))));
};
function App() {
  const [state, setState] = useState(TWEAK_DEFAULTS);
  useEffect(() => {
    lucide.createIcons();
  });
  useEffect(() => {
    const r = document.documentElement;
    if (state.accentColor === 'warm') {
      r.style.setProperty('--kids-accent', '#FFCFA8');
      r.style.setProperty('--kids-accent-ink', '#7C3A0F');
      r.style.setProperty('--kids-accent-tint', '#FFF6EE');
    } else if (state.accentColor === 'blue') {
      r.style.setProperty('--kids-accent', '#4285F4');
      r.style.setProperty('--kids-accent-ink', '#fff');
      r.style.setProperty('--kids-accent-tint', '#EFF6FF');
    } else {
      r.style.setProperty('--kids-accent', '#42F4AD');
      r.style.setProperty('--kids-accent-ink', '#0B4B32');
      r.style.setProperty('--kids-accent-tint', '#E6FFF5');
    }
  }, [state.accentColor]);
  return /*#__PURE__*/React.createElement("div", {
    "data-screen-label": "Kids Landing Page"
  }, /*#__PURE__*/React.createElement(Header, null), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(Timeline, null), /*#__PURE__*/React.createElement(Features, null), /*#__PURE__*/React.createElement(Praxen, null), /*#__PURE__*/React.createElement(Testimonials, null), /*#__PURE__*/React.createElement(Prime, null), /*#__PURE__*/React.createElement(Footer, null), /*#__PURE__*/React.createElement(Tweaks, {
    state: state,
    set: setState
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "design_handoff_kids_landing/design/kids.jsx", error: String((e && e.message) || e) }); }

// gomedicus-kids/kids.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// GoMedicus Kids — Landing Page
const {
  useState,
  useEffect
} = React;
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroVariant": "widget",
  "accentColor": "green",
  "tone": "warm"
} /*EDITMODE-END*/;
const Icon = ({
  name,
  size = 16,
  stroke = 1.75,
  style,
  ...rest
}) => /*#__PURE__*/React.createElement("i", _extends({
  "data-lucide": name,
  style: {
    width: size,
    height: size,
    strokeWidth: stroke,
    display: 'inline-flex',
    ...style
  }
}, rest));
const Header = () => /*#__PURE__*/React.createElement("header", {
  className: "k-header"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-header-inner"
}, /*#__PURE__*/React.createElement("a", {
  className: "k-logo"
}, /*#__PURE__*/React.createElement("img", {
  src: "../assets/logo-gomedicus.svg",
  alt: "GoMedicus"
}), /*#__PURE__*/React.createElement("span", {
  className: "sub"
}, "Kids")), /*#__PURE__*/React.createElement("nav", null, /*#__PURE__*/React.createElement("a", null, "Praxen finden"), /*#__PURE__*/React.createElement("a", null, "U-Untersuchungen"), /*#__PURE__*/React.createElement("a", null, "Video-Sprechstunde"), /*#__PURE__*/React.createElement("a", null, "Prime Familie")), /*#__PURE__*/React.createElement("button", {
  className: "k-hero-widget",
  style: {
    padding: '10px 18px',
    fontSize: 14,
    fontWeight: 600,
    background: 'var(--kids-accent)',
    color: 'var(--kids-accent-ink)',
    border: 0,
    borderRadius: 10,
    cursor: 'pointer',
    boxShadow: 'none'
  }
}, "Termin buchen")));
const Hero = () => /*#__PURE__*/React.createElement("section", {
  className: "k-hero"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-hero-left"
}, /*#__PURE__*/React.createElement("span", {
  className: "k-hero-eyebrow"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "heart",
  size: 14
}), "P\xE4diatrie im GoMedicus-Netzwerk"), /*#__PURE__*/React.createElement("h1", null, "Kindermedizin, die ", /*#__PURE__*/React.createElement("em", null, "mitw\xE4chst"), "."), /*#__PURE__*/React.createElement("p", {
  className: "lede"
}, "Von der U1 bis zur J2: feste Kinder\xE4rzt\xB7innen, schnelle Video-Sprechstunden bei Fieber und ein digitaler Impfpass, den Sie nie wieder suchen m\xFCssen."), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 10,
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 32
  }
}, /*#__PURE__*/React.createElement("button", {
  style: {
    background: 'var(--kids-accent)',
    color: 'var(--kids-accent-ink)',
    border: 0,
    borderRadius: 12,
    padding: '14px 22px',
    font: '700 15px/1 var(--font-sans)',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "calendar-check",
  size: 16,
  stroke: 2
}), "Termin f\xFCr mein Kind"), /*#__PURE__*/React.createElement("button", {
  style: {
    background: 'transparent',
    color: 'var(--navy)',
    border: '1px solid #E5E7EB',
    borderRadius: 12,
    padding: '14px 22px',
    font: '600 15px/1 var(--font-sans)',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "map-pin",
  size: 16,
  stroke: 2
}), "Praxen in der N\xE4he")), /*#__PURE__*/React.createElement("div", {
  className: "k-hero-photo",
  style: {
    aspectRatio: '16/10'
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "brief"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "tag"
}, "Bild-Briefing"), /*#__PURE__*/React.createElement("div", {
  className: "label"
}, "Kind (4 J.) + Kinder\xE4rztin, Untersuchungsgespr\xE4ch"), /*#__PURE__*/React.createElement("div", {
  className: "desc"
}, "Nat\xFCrliches Fensterlicht. Weiche Pastell-Praxis. Kind lacht entspannt, \xC4rztin h\xF6rt mit Stethoskop. Keine sterile Klinik-Optik."), /*#__PURE__*/React.createElement("div", {
  className: "specs"
}, /*#__PURE__*/React.createElement("span", {
  className: "spec"
}, "16:10"), /*#__PURE__*/React.createElement("span", {
  className: "spec"
}, "warm"), /*#__PURE__*/React.createElement("span", {
  className: "spec"
}, "nat\xFCrlich"))), /*#__PURE__*/React.createElement("div", {
  className: "footer"
}, "Platzhalter \u2014 echtes Foto folgt.")))), /*#__PURE__*/React.createElement("div", {
  className: "k-hero-right"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-hero-widget"
}, /*#__PURE__*/React.createElement("h3", null, /*#__PURE__*/React.createElement(Icon, {
  name: "calendar-check",
  size: 18,
  stroke: 2
}), "Termin buchen"), /*#__PURE__*/React.createElement("div", {
  className: "field"
}, /*#__PURE__*/React.createElement("label", null, "Kind"), /*#__PURE__*/React.createElement("div", {
  className: "gom-input",
  style: {
    background: '#FAFAFB'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "user",
  style: {
    color: '#94A3B8'
  }
}), /*#__PURE__*/React.createElement("select", {
  style: {
    border: 0,
    background: 'transparent',
    flex: 1,
    font: 'inherit',
    color: 'inherit'
  }
}, /*#__PURE__*/React.createElement("option", null, "Mila, 4 Jahre"), /*#__PURE__*/React.createElement("option", null, "Jonas, 8 Jahre"), /*#__PURE__*/React.createElement("option", null, "Neues Kind hinzuf\xFCgen\u2026")))), /*#__PURE__*/React.createElement("div", {
  className: "field"
}, /*#__PURE__*/React.createElement("label", null, "Anlass"), /*#__PURE__*/React.createElement("div", {
  className: "gom-input",
  style: {
    background: '#FAFAFB'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "stethoscope",
  style: {
    color: '#94A3B8'
  }
}), /*#__PURE__*/React.createElement("select", {
  style: {
    border: 0,
    background: 'transparent',
    flex: 1,
    font: 'inherit',
    color: 'inherit'
  }
}, /*#__PURE__*/React.createElement("option", null, "U8 \u2013 Vorsorge (3,5\u20134 J.)"), /*#__PURE__*/React.createElement("option", null, "Akutes Problem (Fieber, Husten\u2026)"), /*#__PURE__*/React.createElement("option", null, "Impfung"), /*#__PURE__*/React.createElement("option", null, "Sonstiges")))), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 10
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "field",
  style: {
    margin: 0
  }
}, /*#__PURE__*/React.createElement("label", null, "Praxis"), /*#__PURE__*/React.createElement("div", {
  className: "gom-input",
  style: {
    background: '#FAFAFB',
    padding: '9px 12px'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "map-pin",
  style: {
    color: '#94A3B8'
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 13
  }
}, "Berlin Mitte"))), /*#__PURE__*/React.createElement("div", {
  className: "field",
  style: {
    margin: 0
  }
}, /*#__PURE__*/React.createElement("label", null, "Format"), /*#__PURE__*/React.createElement("div", {
  className: "gom-input",
  style: {
    background: '#FAFAFB',
    padding: '9px 12px'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "video",
  style: {
    color: '#94A3B8'
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 13
  }
}, "Vor Ort")))), /*#__PURE__*/React.createElement("button", {
  className: "btn-cta"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 16,
  stroke: 2.5
}), "Freie Termine anzeigen"), /*#__PURE__*/React.createElement("div", {
  className: "k-hero-trust"
}, /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "star"
}), "4,9 \xB7 1.240 Eltern"), /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "clock"
}), "meist < 48 h"), /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "shield-check"
}), "DSGVO")), /*#__PURE__*/React.createElement("div", {
  className: "k-kassen"
}, /*#__PURE__*/React.createElement("b", null, "Alle Kassen:"), /*#__PURE__*/React.createElement("span", {
  className: "kk"
}, "TK"), /*#__PURE__*/React.createElement("span", {
  className: "kk"
}, "AOK"), /*#__PURE__*/React.createElement("span", {
  className: "kk"
}, "BARMER"), /*#__PURE__*/React.createElement("span", {
  className: "kk"
}, "DAK"), /*#__PURE__*/React.createElement("span", {
  className: "kk"
}, "+ privat")))));
const U_UNTERSUCHUNGEN = [{
  id: 'u1',
  label: 'U1',
  when: 'Geburt',
  done: true,
  desc: 'Erstuntersuchung · Direkt nach der Geburt',
  icon: 'baby'
}, {
  id: 'u2',
  label: 'U2',
  when: '3.–10. Tag',
  done: true,
  desc: 'Basis-Check · Herz, Atmung, Reflexe',
  icon: 'baby'
}, {
  id: 'u3',
  label: 'U3',
  when: '4.–5. Woche',
  done: true,
  desc: 'Entwicklung · Hüfte, Hören, Sehen',
  icon: 'ear'
}, {
  id: 'u4',
  label: 'U4',
  when: '3.–4. Monat',
  done: true,
  desc: 'Impfungen beginnen · 6-fach-Impfung',
  icon: 'syringe'
}, {
  id: 'u5',
  label: 'U5',
  when: '6.–7. Monat',
  active: true,
  desc: 'Motorik & Ernährung · Nächste Vorsorge: 12. Juni 2026',
  icon: 'activity'
}, {
  id: 'u6',
  label: 'U6',
  when: '10.–12. Monat',
  upcoming: true,
  desc: 'Sprache & Bewegung',
  icon: 'message-circle'
}, {
  id: 'u7',
  label: 'U7',
  when: '21.–24. Monat',
  desc: 'Sprachentwicklung · Zähne',
  icon: 'smile'
}, {
  id: 'u8',
  label: 'U8',
  when: '3,5–4 Jahre',
  desc: 'Schulfähigkeit · Sehtest',
  icon: 'glasses'
}, {
  id: 'u9',
  label: 'U9',
  when: '5 Jahre',
  desc: 'Vor-Einschulung · Koordination',
  icon: 'graduation-cap'
}, {
  id: 'j1',
  label: 'J1',
  when: '12–14 Jahre',
  desc: 'Pubertät · Impfstatus',
  icon: 'user'
}, {
  id: 'j2',
  label: 'J2',
  when: '16–17 Jahre',
  desc: 'Übergang Erwachsenenmedizin',
  icon: 'user-check'
}];
const Timeline = () => {
  const [sel, setSel] = useState(4); // U5 aktiv
  const cur = U_UNTERSUCHUNGEN[sel];
  return /*#__PURE__*/React.createElement("section", {
    className: "k-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k-sec-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Vorsorge-Zeitleiste"), /*#__PURE__*/React.createElement("h2", null, "U1 bis J2 \u2014 und Sie verpassen keinen Termin."), /*#__PURE__*/React.createElement("p", null, "Wir erinnern Sie automatisch an die n\xE4chste Untersuchung, die passt. Sie sehen jederzeit, was ansteht.")), /*#__PURE__*/React.createElement("div", {
    className: "k-timeline"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k-tl-track"
  }, U_UNTERSUCHUNGEN.map((u, i) => /*#__PURE__*/React.createElement("div", {
    key: u.id,
    className: 'k-tl-node ' + (u.done ? 'done ' : '') + (u.active ? 'active ' : '') + (u.upcoming ? 'upcoming ' : '') + (sel === i ? 'sel' : ''),
    onClick: () => setSel(i)
  }, /*#__PURE__*/React.createElement("div", {
    className: "age"
  }, u.when.split('·')[0]), /*#__PURE__*/React.createElement("div", {
    className: "dot"
  }, u.done ? /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16,
    stroke: 3
  }) : u.label), /*#__PURE__*/React.createElement("div", {
    className: "label"
  }, u.label))))), /*#__PURE__*/React.createElement("div", {
    className: "k-tl-detail"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: cur.icon,
    size: 28
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", null, cur.label, " \u2014 ", cur.when), /*#__PURE__*/React.createElement("p", null, cur.desc)), /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'var(--kids-accent)',
      color: 'var(--kids-accent-ink)',
      border: 0,
      borderRadius: 12,
      padding: '12px 20px',
      font: '600 14px/1 var(--font-sans)',
      cursor: 'pointer',
      whiteSpace: 'nowrap'
    }
  }, cur.done ? 'Befund ansehen' : cur.active ? 'Termin buchen' : 'Erinnern lassen')));
};
const Features = () => /*#__PURE__*/React.createElement("section", {
  className: "k-section alt"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "k-sec-head"
}, /*#__PURE__*/React.createElement("span", {
  className: "eyebrow"
}, "Was Sie bekommen"), /*#__PURE__*/React.createElement("h2", null, "Alles, was Eltern 2026 erwarten d\xFCrfen."), /*#__PURE__*/React.createElement("p", null, "Keine Faxe, keine Wartezimmer-Schlachten bei 39 Grad Fieber, kein verlorener gelber Impfpass.")), /*#__PURE__*/React.createElement("div", {
  className: "k-features"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-feat green"
}, /*#__PURE__*/React.createElement("div", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "video",
  size: 24
})), /*#__PURE__*/React.createElement("h3", null, "Video bei Fieber & Erk\xE4ltung"), /*#__PURE__*/React.createElement("p", null, "Innerhalb von 30 Minuten mit einer Kinder\xE4rztin sprechen. Rezept, Krankschreibung, Beratung \u2014 ohne das Kind aus dem Bett zu holen."), /*#__PURE__*/React.createElement("a", {
  className: "learn"
}, "So funktioniert's ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14,
  stroke: 2.5
}))), /*#__PURE__*/React.createElement("div", {
  className: "k-feat blue"
}, /*#__PURE__*/React.createElement("div", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "shield",
  size: 24
})), /*#__PURE__*/React.createElement("h3", null, "Digitaler Impfpass"), /*#__PURE__*/React.createElement("p", null, "Alle Impfungen automatisch dokumentiert. Push-Reminder f\xFCr die n\xE4chste Auffrischung. Export f\xFCr Kita, Schule, Reise."), /*#__PURE__*/React.createElement("a", {
  className: "learn"
}, "Details ansehen ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14,
  stroke: 2.5
}))), /*#__PURE__*/React.createElement("div", {
  className: "k-feat warm"
}, /*#__PURE__*/React.createElement("div", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "calendar-heart",
  size: 24
})), /*#__PURE__*/React.createElement("h3", null, "Vorsorge-Zeitleiste"), /*#__PURE__*/React.createElement("p", null, "U1 bis J2 auf einen Blick. Wir melden uns rechtzeitig, bevor die n\xE4chste Untersuchung f\xE4llig ist \u2014 f\xFCr jedes Kind einzeln."), /*#__PURE__*/React.createElement("a", {
  className: "learn"
}, "Zeitleiste \xF6ffnen ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14,
  stroke: 2.5
}))))));
const PRAXEN = [{
  name: 'Kinderarztpraxis Mitte',
  addr: 'Chausseestraße 88, 10115 Berlin',
  km: '1,2 km',
  wait: 'ca. 2 Tage',
  team: '4 Ärzt·innen'
}, {
  name: 'Kinderarztpraxis Prenzlberg',
  addr: 'Schönhauser Allee 140, 10437 Berlin',
  km: '3,4 km',
  wait: 'ca. 4 Tage',
  team: '3 Ärzt·innen'
}, {
  name: 'Kinderarztpraxis Hamburg Eimsbüttel',
  addr: 'Osterstraße 112, 20255 Hamburg',
  km: '—',
  wait: 'ca. 3 Tage',
  team: '5 Ärzt·innen'
}, {
  name: 'Kinderarztpraxis München Schwabing',
  addr: 'Leopoldstr. 76, 80802 München',
  km: '—',
  wait: 'ca. 1 Tag',
  team: '4 Ärzt·innen'
}];
const Praxen = () => /*#__PURE__*/React.createElement("section", {
  className: "k-section"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-sec-head"
}, /*#__PURE__*/React.createElement("span", {
  className: "eyebrow"
}, "Praxen-Netzwerk"), /*#__PURE__*/React.createElement("h2", null, "Kinder\xE4rzt\xB7innen, die Sie kennen."), /*#__PURE__*/React.createElement("p", null, "12 p\xE4diatrische Praxen in Berlin, Hamburg und M\xFCnchen \u2014 alle mit denselben digitalen Services, einer gemeinsamen Akte.")), /*#__PURE__*/React.createElement("div", {
  className: "k-praxen"
}, PRAXEN.map(p => /*#__PURE__*/React.createElement("a", {
  className: "k-praxis",
  key: p.name
}, /*#__PURE__*/React.createElement("div", {
  className: "pin"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "map-pin",
  size: 24
})), /*#__PURE__*/React.createElement("div", {
  className: "info"
}, /*#__PURE__*/React.createElement("h3", null, p.name), /*#__PURE__*/React.createElement("div", {
  className: "addr"
}, p.addr), /*#__PURE__*/React.createElement("div", {
  className: "meta"
}, /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "navigation"
}), p.km), /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "clock"
}), p.wait), /*#__PURE__*/React.createElement("span", {
  className: "item"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "users"
}), p.team))), /*#__PURE__*/React.createElement(Icon, {
  name: "chevron-right",
  size: 20,
  style: {
    color: '#CBD5E1'
  }
})))), /*#__PURE__*/React.createElement("div", {
  style: {
    textAlign: 'center',
    marginTop: 28
  }
}, /*#__PURE__*/React.createElement("button", {
  style: {
    background: 'transparent',
    color: 'var(--navy)',
    border: '1px solid #E5E7EB',
    borderRadius: 12,
    padding: '12px 20px',
    font: '600 14px/1 var(--font-sans)',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8
  }
}, "Alle 12 Praxen auf Karte ", /*#__PURE__*/React.createElement(Icon, {
  name: "map",
  size: 14,
  stroke: 2
}))));
const TESTIS = [{
  q: 'Endlich eine Praxis, die versteht, dass wir mit drei Kindern nicht zweimal die Woche im Wartezimmer sitzen können. Die Video-Sprechstunde bei Mittelohr­entzündung war Gold wert.',
  name: 'Jana K.',
  ctx: 'Mutter von 3 (2, 5, 8 Jahre)'
}, {
  q: 'Der digitale Impfpass hat uns schon zweimal im Urlaub gerettet. Kita-Nachweis? Zwei Taps. Was früher ein Drama war, dauert jetzt 10 Sekunden.',
  name: 'Thomas R.',
  ctx: 'Vater einer 4-Jährigen'
}, {
  q: 'Unsere Kinderärztin nimmt sich Zeit, die App erinnert uns freundlich an die U-Untersuchungen, und bei akuten Sachen sind wir per Video innerhalb einer Stunde dran. Besser geht es nicht.',
  name: 'Aylin & Marc',
  ctx: 'Eltern von Zwillingen (2 Jahre)'
}];
const Testimonials = () => /*#__PURE__*/React.createElement("section", {
  className: "k-section alt"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "k-sec-head"
}, /*#__PURE__*/React.createElement("span", {
  className: "eyebrow"
}, "Was Eltern sagen"), /*#__PURE__*/React.createElement("h2", null, "4,9 \u2605 aus 1.240 Bewertungen."), /*#__PURE__*/React.createElement("p", null, "Die ehrlichsten Rezensent\xB7innen der Welt: M\xFCtter und V\xE4ter, die montags um 7 Uhr fr\xFCh einen Termin brauchen.")), /*#__PURE__*/React.createElement("div", {
  className: "k-testimonials"
}, TESTIS.map(t => /*#__PURE__*/React.createElement("div", {
  className: "k-testi",
  key: t.name
}, /*#__PURE__*/React.createElement("div", {
  className: "quote-mark"
}, "\u201C"), /*#__PURE__*/React.createElement("div", {
  className: "stars"
}, "\u2605\u2605\u2605\u2605\u2605"), /*#__PURE__*/React.createElement("blockquote", null, t.q), /*#__PURE__*/React.createElement("div", {
  className: "who"
}, /*#__PURE__*/React.createElement("div", {
  className: "av"
}, t.name[0]), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "name"
}, t.name), /*#__PURE__*/React.createElement("div", {
  className: "ctx"
}, t.ctx))))))));
const Prime = () => /*#__PURE__*/React.createElement("section", {
  className: "k-prime"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-prime-inner"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
  className: "eyebrow"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "star",
  size: 14,
  stroke: 2.5
}), "Prime Familie"), /*#__PURE__*/React.createElement("h2", null, "Wenn jede Minute z\xE4hlt."), /*#__PURE__*/React.createElement("p", null, "Ein Tarif f\xFCr die ganze Familie. Priorit\xE4t bei Terminen, Video-Sprechstunde ohne Warteschleife, und eine feste Ansprechperson f\xFCr alle Gesundheitsfragen."), /*#__PURE__*/React.createElement("ul", {
  className: "k-prime-benefits"
}, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "check",
  size: 14,
  stroke: 3
})), "Priorit\xE4ts-Termine f\xFCr alle Kinder im Konto"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "check",
  size: 14,
  stroke: 3
})), "Video-Sprechstunde Kinderarzt innerhalb 30 Min."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "check",
  size: 14,
  stroke: 3
})), "Pers\xF6nlicher Care-Kontakt per Chat & Telefon"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
  className: "ic"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "check",
  size: 14,
  stroke: 3
})), "Erinnerungen & digitaler Impfpass inklusive"))), /*#__PURE__*/React.createElement("div", {
  className: "k-prime-price"
}, /*#__PURE__*/React.createElement("span", {
  className: "tag"
}, "Familientarif"), /*#__PURE__*/React.createElement("div", {
  className: "p"
}, /*#__PURE__*/React.createElement("span", {
  className: "big"
}, "29"), /*#__PURE__*/React.createElement("span", {
  className: "unit"
}, ",90 \u20AC / Monat")), /*#__PURE__*/React.createElement("div", {
  className: "fam"
}, "F\xFCr zwei Erwachsene und bis zu vier Kinder. Jederzeit k\xFCndbar."), /*#__PURE__*/React.createElement("button", {
  className: "btn"
}, "Prime Familie 30 Tage testen"), /*#__PURE__*/React.createElement("div", {
  className: "cancel"
}, "Kein Risiko. Kein Papierkram."))));
const Footer = () => /*#__PURE__*/React.createElement("footer", {
  className: "k-footer"
}, /*#__PURE__*/React.createElement("div", {
  className: "k-footer-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "brand"
}, /*#__PURE__*/React.createElement("img", {
  src: "../assets/logo-gomedicus.svg",
  alt: "GoMedicus"
}), /*#__PURE__*/React.createElement("p", null, "Das deutschlandweite Netzwerk f\xFCr Hausarzt- und Kindermedizin.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "F\xFCr Eltern"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Termin buchen")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Video-Sprechstunde")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Digitaler Impfpass")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Prime Familie")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Praxen"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Alle Standorte")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "U-Untersuchungen")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Impfungen")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Notfall-Hinweise")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Rechtliches"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Impressum")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Datenschutz")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "AGB"))))), /*#__PURE__*/React.createElement("div", {
  className: "legal"
}, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 GoMedicus Group GmbH \xB7 Kids"), /*#__PURE__*/React.createElement("span", null, "Serverstandort Deutschland")));
const Tweaks = ({
  state,
  set
}) => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = e => {
      if (e.data?.type === '__activate_edit_mode') setOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', h);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', h);
  }, []);
  const persist = edits => {
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
  };
  const setKey = (k, v) => {
    set(s => ({
      ...s,
      [k]: v
    }));
    persist({
      [k]: v
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: 'tweaks ' + (open ? 'open' : '')
  }, /*#__PURE__*/React.createElement("h4", null, "Tweaks ", /*#__PURE__*/React.createElement("span", {
    className: "close",
    onClick: () => setOpen(false)
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "tweak"
  }, /*#__PURE__*/React.createElement("label", null, "Akzentfarbe"), /*#__PURE__*/React.createElement("div", {
    className: "opts"
  }, /*#__PURE__*/React.createElement("button", {
    className: state.accentColor === 'green' ? 'on' : '',
    onClick: () => setKey('accentColor', 'green')
  }, "Prime-Gr\xFCn"), /*#__PURE__*/React.createElement("button", {
    className: state.accentColor === 'warm' ? 'on' : '',
    onClick: () => setKey('accentColor', 'warm')
  }, "Pfirsich"), /*#__PURE__*/React.createElement("button", {
    className: state.accentColor === 'blue' ? 'on' : '',
    onClick: () => setKey('accentColor', 'blue')
  }, "Action-Blau"))), /*#__PURE__*/React.createElement("div", {
    className: "tweak"
  }, /*#__PURE__*/React.createElement("label", null, "Hero-Variante"), /*#__PURE__*/React.createElement("div", {
    className: "opts"
  }, /*#__PURE__*/React.createElement("button", {
    className: state.heroVariant === 'widget' ? 'on' : '',
    onClick: () => setKey('heroVariant', 'widget')
  }, "Widget"), /*#__PURE__*/React.createElement("button", {
    className: state.heroVariant === 'simple' ? 'on' : '',
    onClick: () => setKey('heroVariant', 'simple')
  }, "Schlicht"))), /*#__PURE__*/React.createElement("div", {
    className: "tweak"
  }, /*#__PURE__*/React.createElement("label", null, "Tonalit\xE4t"), /*#__PURE__*/React.createElement("div", {
    className: "opts"
  }, /*#__PURE__*/React.createElement("button", {
    className: state.tone === 'warm' ? 'on' : '',
    onClick: () => setKey('tone', 'warm')
  }, "W\xE4rmer"), /*#__PURE__*/React.createElement("button", {
    className: state.tone === 'system' ? 'on' : '',
    onClick: () => setKey('tone', 'system')
  }, "System-nah"))));
};
function App() {
  const [state, setState] = useState(TWEAK_DEFAULTS);
  useEffect(() => {
    lucide.createIcons();
  });
  useEffect(() => {
    const r = document.documentElement;
    if (state.accentColor === 'warm') {
      r.style.setProperty('--kids-accent', '#FFCFA8');
      r.style.setProperty('--kids-accent-ink', '#7C3A0F');
      r.style.setProperty('--kids-accent-tint', '#FFF6EE');
    } else if (state.accentColor === 'blue') {
      r.style.setProperty('--kids-accent', '#4285F4');
      r.style.setProperty('--kids-accent-ink', '#fff');
      r.style.setProperty('--kids-accent-tint', '#EFF6FF');
    } else {
      r.style.setProperty('--kids-accent', '#42F4AD');
      r.style.setProperty('--kids-accent-ink', '#0B4B32');
      r.style.setProperty('--kids-accent-tint', '#E6FFF5');
    }
  }, [state.accentColor]);
  return /*#__PURE__*/React.createElement("div", {
    "data-screen-label": "Kids Landing Page"
  }, /*#__PURE__*/React.createElement(Header, null), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(Timeline, null), /*#__PURE__*/React.createElement(Features, null), /*#__PURE__*/React.createElement(Praxen, null), /*#__PURE__*/React.createElement(Testimonials, null), /*#__PURE__*/React.createElement(Prime, null), /*#__PURE__*/React.createElement(Footer, null), /*#__PURE__*/React.createElement(Tweaks, {
    state: state,
    set: setState
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "gomedicus-kids/kids.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/components.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
function AppIcon({
  name,
  size = 16,
  stroke = 2
}) {
  const p = {
    search: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "11",
      cy: "11",
      r: "7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M21 21l-4.35-4.35"
    })),
    menu: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M3 6h18M3 12h18M3 18h18"
    })),
    plus: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M12 5v14M5 12h14"
    })),
    chevronDown: /*#__PURE__*/React.createElement("path", {
      d: "M6 9l6 6 6-6"
    }),
    chevronRight: /*#__PURE__*/React.createElement("path", {
      d: "M9 18l6-6-6-6"
    }),
    chevronLeft: /*#__PURE__*/React.createElement("path", {
      d: "M15 18l-6-6 6-6"
    }),
    home: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M3 12l9-9 9 9M5 10v10h14V10"
    })),
    calendar: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "4",
      width: "18",
      height: "18",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 2v4M8 2v4M3 10h18"
    })),
    users: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "7",
      r: "4"
    })),
    stethoscope: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M6 3v7a6 6 0 0012 0V3"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "18",
      cy: "15",
      r: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M6 3h2M16 3h2"
    })),
    building: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "4",
      y: "2",
      width: "16",
      height: "20",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9 22v-4h6v4M8 6h.01M8 10h.01M8 14h.01M16 6h.01M16 10h.01M16 14h.01"
    })),
    bell: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M13.73 21a2 2 0 01-3.46 0"
    })),
    sparkles: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z"
    })),
    settings: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
    })),
    briefcase: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "2",
      y: "7",
      width: "20",
      height: "14",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"
    })),
    send: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "22",
      y1: "2",
      x2: "11",
      y2: "13"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "22 2 15 22 11 13 2 9 22 2"
    })),
    circle: /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9"
    }),
    check: /*#__PURE__*/React.createElement("path", {
      d: "M20 6L9 17l-5-5"
    }),
    dot: /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    }),
    fileText: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14 2v6h6M16 13H8M16 17H8M10 9H8"
    })),
    clock: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 6v6l4 2"
    })),
    bar: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "4",
      y1: "20",
      x2: "4",
      y2: "10"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "10",
      y1: "20",
      x2: "10",
      y2: "4"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "16",
      y1: "20",
      x2: "16",
      y2: "14"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "22",
      y1: "20",
      x2: "22",
      y2: "7"
    })),
    video: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
      points: "23 7 16 12 23 17 23 7"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "1",
      y: "5",
      width: "15",
      height: "14",
      rx: "2"
    })),
    phoneIn: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"
    }))
  };
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, p[name]);
}
function Sidebar({
  active,
  setActive
}) {
  const top = [{
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'home'
  }, {
    id: 'calendar',
    label: 'Calendar',
    icon: 'calendar'
  }, {
    id: 'patients',
    label: 'Patients',
    icon: 'users'
  }, {
    id: 'digital-desk',
    label: 'Digital Desk',
    icon: 'stethoscope'
  }, {
    id: 'ai-chat',
    label: 'AI Chat',
    icon: 'sparkles'
  }];
  const bottom = [{
    id: 'networks',
    label: 'Networks',
    icon: 'building'
  }, {
    id: 'services',
    label: 'Services',
    icon: 'briefcase'
  }, {
    id: 'settings',
    label: 'Settings',
    icon: 'settings'
  }];
  const Item = ({
    it
  }) => /*#__PURE__*/React.createElement("button", {
    onClick: () => setActive(it.id),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 10px',
      width: '100%',
      textAlign: 'left',
      background: active === it.id ? 'var(--second)' : 'transparent',
      color: active === it.id ? 'var(--button)' : 'var(--gray-700)',
      fontWeight: active === it.id ? 600 : 500,
      border: 0,
      borderRadius: 8,
      cursor: 'pointer',
      fontSize: 13,
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: it.icon,
    size: 16
  }), it.label);
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: '17rem',
      background: '#fff',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '14px 12px',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '6px 10px 14px',
      borderBottom: '1px solid var(--border)',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-gomedicus.svg",
    style: {
      height: 22
    },
    alt: "GoMedicus"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      color: 'var(--gray-400)',
      padding: '8px 10px 4px',
      fontWeight: 600
    }
  }, "Workspace"), top.map(it => /*#__PURE__*/React.createElement(Item, {
    key: it.id,
    it: it
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      color: 'var(--gray-400)',
      padding: '14px 10px 4px',
      fontWeight: 600
    }
  }, "Manage"), bottom.map(it => /*#__PURE__*/React.createElement(Item, {
    key: it.id,
    it: it
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px',
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/user-placeholder.webp",
    style: {
      width: 32,
      height: 32,
      borderRadius: 999,
      objectFit: 'cover',
      background: 'var(--gray-100)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, "Dr. Anna Krause"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--gray-500)'
    }
  }, "General Medicine")), /*#__PURE__*/React.createElement(AppIcon, {
    name: "chevronDown",
    size: 14
  })));
}
function Topbar({
  title,
  breadcrumbs = []
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '0 24px',
      height: 64,
      background: '#fff',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--gray-500)',
      marginBottom: 2,
      whiteSpace: 'nowrap'
    }
  }, breadcrumbs.join(' / ') || 'GoMedicus Suite'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 500,
      color: 'var(--main)',
      whiteSpace: 'nowrap'
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 360,
      padding: 1,
      borderRadius: 12,
      background: 'linear-gradient(to right, #bbf7d0, #86efac, #60a5fa)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: '#fff',
      borderRadius: 11,
      padding: '8px 12px'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "search",
    size: 16
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search patients, doctors, services\u2026",
    style: {
      flex: 1,
      border: 0,
      outline: 0,
      fontSize: 13,
      background: 'transparent',
      fontFamily: 'inherit',
      color: 'var(--main)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--gray-400)',
      background: 'var(--gray-50)',
      border: '1px solid var(--border)',
      borderRadius: 4,
      padding: '1px 5px',
      fontFamily: 'ui-monospace, monospace'
    }
  }, "\u2318K"))), /*#__PURE__*/React.createElement("button", {
    style: iconBtn
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "bell",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 6,
      right: 6,
      width: 6,
      height: 6,
      background: 'var(--red-500)',
      borderRadius: 999
    }
  })), /*#__PURE__*/React.createElement("button", {
    style: {
      ...pbtn,
      padding: '8px 14px'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "plus",
    size: 14
  }), "\xA0New"));
}
const iconBtn = {
  position: 'relative',
  width: 36,
  height: 36,
  borderRadius: 10,
  border: '1px solid var(--border)',
  background: '#fff',
  color: 'var(--gray-700)',
  display: 'grid',
  placeItems: 'center',
  cursor: 'pointer'
};
const pbtn = {
  background: 'var(--button)',
  color: '#fff',
  border: 0,
  borderRadius: 10,
  padding: '8px 14px',
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 500,
  display: 'inline-flex',
  alignItems: 'center',
  fontFamily: 'inherit'
};
function KpiCard({
  label,
  value,
  trend,
  trendColor = 'var(--green-600)'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--section-container-bg)',
      borderRadius: 16,
      padding: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 18,
      padding: '20px 22px',
      boxShadow: 'var(--shadow-card)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      color: 'var(--gray-500)',
      fontWeight: 600
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 30,
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, value), trend && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: trendColor,
      fontWeight: 600
    }
  }, trend))));
}
function Card({
  title,
  icon,
  children,
  action,
  padding = '28px 32px',
  headerInset = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--card-bg)',
      borderRadius: 'var(--card-radius)',
      padding,
      boxShadow: 'var(--card-shadow)'
    }
  }, (title || action) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: headerInset ? 0 : 22
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--main)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: icon,
    size: 22,
    stroke: 1.7
  })), title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      color: 'var(--main)',
      whiteSpace: 'nowrap',
      letterSpacing: '-0.005em'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), action), children);
}

// Soft-tint status pill (uses tokens from colors_and_type.css)
function StatusPill({
  tone = 'neutral',
  children,
  size = 'sm'
}) {
  const t = {
    success: ['var(--pill-success-bg)', 'var(--pill-success-fg)', 'var(--pill-success-bd)'],
    warn: ['var(--pill-warn-bg)', 'var(--pill-warn-fg)', 'var(--pill-warn-bd)'],
    danger: ['var(--pill-danger-bg)', 'var(--pill-danger-fg)', 'var(--pill-danger-bd)'],
    info: ['var(--pill-info-bg)', 'var(--pill-info-fg)', 'var(--pill-info-bd)'],
    neutral: ['var(--pill-neutral-bg)', 'var(--pill-neutral-fg)', 'var(--pill-neutral-bd)']
  }[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '3px 12px',
      borderRadius: 999,
      fontSize: size === 'lg' ? 13 : 12,
      fontWeight: size === 'lg' ? 600 : 500,
      background: t[0],
      color: t[1],
      border: `1px solid ${t[2]}`
    }
  }, children);
}

// Show-more inline link
function MoreLink({
  children = 'Mehr anzeigen'
}) {
  return /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'transparent',
      border: 0,
      color: 'var(--button)',
      fontSize: 13,
      fontWeight: 500,
      cursor: 'pointer',
      padding: 0,
      fontFamily: 'inherit'
    }
  }, children, " \u2304");
}
function AnzeigenLink({
  children = 'Alle anzeigen'
}) {
  return /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'transparent',
      border: 0,
      color: 'var(--button)',
      fontSize: 12,
      fontWeight: 500,
      cursor: 'pointer',
      padding: 0,
      fontFamily: 'inherit',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, children, " \u2197");
}
function DashboardView() {
  const practices = [{
    name: 'Riverside Family Practice',
    loc: 'Portland, OR',
    status: ['success', 'Geöffnet'],
    staff: 8,
    util: ['info', '85%'],
    alerts: 1
  }, {
    name: 'Valley Medical Center',
    loc: 'Salem, OR',
    status: ['success', 'Geöffnet'],
    staff: 8,
    util: ['warn', '70%'],
    alerts: 3
  }, {
    name: 'Diabetes Virtual Clinic',
    loc: 'Virtual',
    status: ['success', 'Geöffnet'],
    staff: 2,
    util: ['warn', '20%'],
    alerts: '-'
  }, {
    name: 'Mental Healht Virtual Clinic',
    loc: 'Virtual',
    status: ['success', 'Geöffnet'],
    staff: 2,
    util: ['warn', '20%'],
    alerts: '-'
  }, {
    name: 'Cedar Heights',
    loc: 'Eugene, OR',
    status: ['success', 'Geöffnet'],
    staff: 2,
    util: ['danger', '0%'],
    alerts: '-'
  }];
  const tasks = [{
    tone: '#c4b5fd',
    icon: 'fileText',
    title: 'Patienten Updates ( 32 )',
    sub: 'Fällig: Morgen, 16:00 Uhr',
    meta: ''
  }, {
    tone: '#93c5fd',
    icon: 'sparkles',
    title: 'Ana Garcia',
    sub: 'Frage zum Laborbefund: Lorem ipsum dolor sit amet…',
    meta: 'Vor 10 Minuten',
    linked: true
  }, {
    tone: '#f9a8d4',
    icon: 'fileText',
    title: 'Laborwerte Ana Garcia',
    sub: 'Fällig: Heute, 15:30 Uhr',
    urgent: true
  }, {
    tone: '#a5b4fc',
    icon: 'sparkles',
    title: 'Karl-Heinz Schnippe',
    sub: 'Keine Besserung in Sicht. Ich möchte eine alternative …',
    meta: 'Vor 11 Minuten'
  }, {
    tone: '#c4b5fd',
    icon: 'fileText',
    title: 'Rezept: Peter Klinger',
    sub: 'Fällig: Morgen, 16:00 Uhr'
  }, {
    tone: '#f9a8d4',
    icon: 'fileText',
    title: 'Überweisung Marianna Jäger',
    sub: 'Fällig: Morgen, 16:00 Uhr'
  }, {
    tone: '#93c5fd',
    icon: 'sparkles',
    title: 'Tarkan Yetiskin',
    sub: 'Bitte den Termin morgen verschieben, ich kann leider nicht.',
    meta: 'Vor 52 Minuten'
  }];
  const docs = [{
    name: 'Dr. James Hetfield',
    tag: null,
    slots: [['closed', 8], ['booked', 8], ['booked', 8], ['closed', 8], ['booked', 14], ['marker', 6], ['booked', 22], ['closed', 12], ['closed', 14]],
    pct: '40%',
    num: 2,
    pctTone: 'warn'
  }, {
    name: 'Dr. John Michael Osboure',
    tag: null,
    slots: [['closed', 16], ['booked', 8], ['booked', 8], ['closed', 8], ['booked', 8], ['marker', 6], ['booked', 16], ['closed', 30]],
    pct: '40%',
    num: 2,
    pctTone: 'warn'
  }, {
    name: 'Dr. David Grohl',
    tag: 'URLAUB',
    slots: [['closed', 100]],
    pct: '00%',
    num: 8,
    pctTone: 'neutral'
  }, {
    name: 'Dr. Bruce Dickinson',
    tag: null,
    slots: [['closed', 24], ['booked', 24], ['marker', 6], ['booked', 30], ['closed', 16]],
    pct: '80%',
    num: 8,
    pctTone: 'success'
  }, {
    name: 'Dr. Kirk Hammet Hetfield',
    tag: null,
    slots: [['closed', 24], ['booked', 16], ['marker', 6], ['booked', 24], ['blocker', 16], ['closed', 14]],
    pct: '60%',
    num: 8,
    pctTone: 'warn'
  }];
  const reporting = [{
    name: 'Weight management',
    loc: 'Hamburg Altona',
    status: ['success', 'Geöffnet'],
    hrs: 8,
    util: ['warn', '10%'],
    ds: 3,
    ts: 10,
    ns: 4,
    ph: 4,
    occ: '85%'
  }, {
    name: 'Mental Health',
    loc: 'Hamburg Altona',
    status: ['success', 'Geöffnet'],
    hrs: 8,
    util: ['warn', '70%'],
    ds: 1,
    ts: 10,
    ns: 1,
    ph: 4,
    occ: '85%'
  }, {
    name: 'Urgent Care',
    loc: 'Hamburg Altona',
    status: ['success', 'Geöffnet'],
    hrs: 8,
    util: ['warn', '20%'],
    ds: 2,
    ts: 10,
    ns: 0,
    ph: 4,
    occ: '85%'
  }, {
    name: 'Summary',
    loc: '',
    status: null,
    hrs: 8,
    util: ['warn', '100%'],
    ds: 6,
    ts: 30,
    ns: 5,
    ph: 4,
    occ: '85%'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--card-gap)'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: "20px 28px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/user-placeholder.webp",
    alt: "",
    style: {
      width: 42,
      height: 42,
      borderRadius: 999,
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: -1,
      width: 12,
      height: 12,
      borderRadius: 999,
      background: '#22c55e',
      border: '2.5px solid #fff'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 400,
      color: 'var(--main)',
      lineHeight: 1.18,
      letterSpacing: '-0.01em'
    }
  }, "Willkommen zur\xFCck,", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 700
    }
  }, "Jonathan Davis.")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)'
    }
  }, "Mittwoch, 8. Juli 2027")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--gray-100)',
      margin: '18px 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1px 1.15fr 1px 1fr',
      columnGap: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: colLabel
  }, "Dein Tag: ", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(AnzeigenLink, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...statPill,
      background: 'var(--stat-alerts-bg)',
      color: 'var(--stat-alerts-fg)',
      border: '1px solid var(--stat-alerts-bd)'
    }
  }, "6 Alerts"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...statPill,
      background: 'var(--stat-tasks-bg)',
      color: 'var(--stat-tasks-fg)',
      border: '1px solid var(--stat-tasks-bd)'
    }
  }, "5 Tasks"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...statPill,
      background: 'var(--stat-appts-bg)',
      color: 'var(--stat-appts-fg)',
      border: '1px solid var(--stat-appts-bd)'
    }
  }, "8 App.")), /*#__PURE__*/React.createElement("div", {
    style: {
      ...colLabel,
      marginTop: 18
    }
  }, "Deine Termine: ", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(AnzeigenLink, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 14px',
      borderRadius: 10,
      background: 'var(--gray-50)',
      border: '1px solid var(--gray-100)',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, "7 Termine"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--gray-500)',
      marginTop: 2
    }
  }, "Next up: 1:1 + Vacation Approval \u2013 James")), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-400)',
      fontSize: 18,
      fontWeight: 300
    }
  }, "\u203A"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gray-100)'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: colLabel
  }, "Deine Praxen ", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(AnzeigenLink, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8
    }
  }, [['Cedar Heights', null], ['Valley Medical Center', 'home'], ['Diabetes Virtual Clinic', 'video'], ['Mental Healht Virtual Clinic', 'video'], ['Riverside Family Practice', 'home']].map(([name, icon], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '7px 12px',
      border: '1px solid var(--gray-200)',
      borderRadius: 8,
      fontSize: 13,
      color: 'var(--main)',
      background: '#fff'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-500)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: icon,
    size: 14
  })), name)))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gray-100)'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: colLabel
  }, "Dein Team heute: ", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(AnzeigenLink, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      marginBottom: 8
    }
  }, "Vor Ort:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 2
    }
  }, [{
    dot: '#22c55e'
  }, {
    dot: '#22c55e'
  }, {
    dot: '#22c55e'
  }, {
    dot: '#a855f7'
  }, {
    dot: '#22c55e'
  }, {
    dot: '#a855f7'
  }].map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: 'relative',
      width: 36,
      height: 36
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/user-placeholder.webp",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      borderRadius: 999,
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: 11,
      height: 11,
      borderRadius: 999,
      background: p.dot,
      border: '2px solid #fff'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      margin: '14px 0 8px'
    }
  }, "Virtuell:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 2,
      alignItems: 'center'
    }
  }, [{
    dot: '#22c55e'
  }, {
    dot: '#a855f7'
  }].map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: 'relative',
      width: 36,
      height: 36
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/user-placeholder.webp",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      borderRadius: 999,
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: 11,
      height: 11,
      borderRadius: 999,
      background: p.dot,
      border: '2px solid #fff'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 2,
      width: 36,
      height: 36,
      borderRadius: 999,
      background: '#11C098',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 18,
      fontWeight: 700,
      fontFamily: 'inherit',
      lineHeight: 1
    }
  }, "G"))))), /*#__PURE__*/React.createElement(Card, {
    title: "Practice Status",
    icon: "calendar",
    action: /*#__PURE__*/React.createElement(AnzeigenLink, null),
    padding: "28px 32px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2.4fr 1fr 0.8fr 1fr 0.6fr',
      columnGap: 24,
      fontSize: 12,
      color: 'var(--gray-500)',
      padding: '0 8px 16px'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Location"), /*#__PURE__*/React.createElement("span", null, "Status"), /*#__PURE__*/React.createElement("span", null, "Staff \u2304"), /*#__PURE__*/React.createElement("span", null, "Utilization \u2304"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'right'
    }
  }, "Alerts \u2304")), practices.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'grid',
      gridTemplateColumns: '2.4fr 1fr 0.8fr 1fr 0.6fr',
      columnGap: 24,
      alignItems: 'center',
      padding: '18px 8px',
      borderTop: '1px solid var(--gray-100)',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      marginTop: 2
    }
  }, p.loc)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StatusPill, {
    tone: p.status[0]
  }, p.status[1])), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, p.staff), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StatusPill, {
    tone: p.util[0]
  }, p.util[1])), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right',
      color: p.alerts === '-' ? 'var(--gray-400)' : 'var(--pill-danger-fg)',
      fontWeight: p.alerts === '-' ? 400 : 600,
      fontSize: p.alerts === '-' ? 14 : 13
    }
  }, p.alerts))), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 18
    }
  }, /*#__PURE__*/React.createElement(MoreLink, null))), /*#__PURE__*/React.createElement(Card, {
    title: "Meine Aufgaben",
    icon: "bell",
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("button", {
      style: {
        ...ghostBtn,
        color: 'var(--button)'
      }
    }, "Task Manager \u2197"), /*#__PURE__*/React.createElement("button", {
      style: {
        ...pbtn,
        padding: '8px 14px'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "plus",
      size: 14
    }), "\xA0Neuer Task"))
  }, /*#__PURE__*/React.createElement(Segmented, {
    options: ['Alle (6)', 'Tasks', 'Inbox'],
    active: 0
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--gray-100)',
      margin: '14px 0 14px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, tasks.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'stretch',
      background: t.urgent ? '#fff8ed' : '#fff',
      borderRadius: 10,
      overflow: 'hidden',
      boxShadow: '0 1px 0 rgba(16,24,40,.03)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      background: t.tone,
      opacity: 0.45,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: t.icon,
    size: 14,
    stroke: 1.7
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '14px 18px',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, t.title), t.linked && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--button)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "dot",
    size: 14,
    stroke: 2
  }))), t.sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      marginTop: 3
    }
  }, t.sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexShrink: 0
    }
  }, t.urgent && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '4px 12px',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 500,
      background: '#fed7aa',
      color: '#c2410c'
    }
  }, "Dringlich"), t.meta && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--gray-400)'
    }
  }, t.meta))))))), /*#__PURE__*/React.createElement(Card, {
    title: "Availability Management",
    icon: "bar",
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Segmented, {
      options: ['Tag', 'Woche', 'Monat'],
      active: 0,
      compact: true
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 12px',
        border: '1px solid var(--gray-200)',
        borderRadius: 10,
        fontSize: 13,
        color: 'var(--main)'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "chevronLeft",
      size: 14
    }), " ", /*#__PURE__*/React.createElement("span", null, "Heute \xB7 8 Juli"), " ", /*#__PURE__*/React.createElement(AppIcon, {
      name: "chevronRight",
      size: 14
    })))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '0 4px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      flexShrink: 0
    }
  }, "Ansicht"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Segmented, {
    options: ['Package', 'Service Type', 'Routing Layer'],
    active: 0,
    fullWidth: true,
    hideLabel: true
  }))), /*#__PURE__*/React.createElement(Card, {
    padding: "20px 24px"
  }, /*#__PURE__*/React.createElement(AvailGroup, {
    label: "Mental Health",
    expanded: true,
    pct: "90%",
    num: "24"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--gray-100)',
      margin: '12px 0 6px'
    }
  }), docs.map((d, i) => /*#__PURE__*/React.createElement(DocRow, _extends({
    key: i
  }, d)))), /*#__PURE__*/React.createElement(Card, {
    padding: "18px 24px"
  }, /*#__PURE__*/React.createElement(AvailGroup, {
    label: "Weight Management",
    pct: "90%",
    num: "24"
  })), /*#__PURE__*/React.createElement(Card, {
    padding: "18px 24px"
  }, /*#__PURE__*/React.createElement(AvailGroup, {
    label: "Urgent Care",
    pct: "90%",
    num: "24"
  })), /*#__PURE__*/React.createElement(Card, {
    padding: "18px 24px"
  }, /*#__PURE__*/React.createElement(AvailGroup, {
    label: "Primary Care",
    pct: "90%",
    num: "24"
  })), /*#__PURE__*/React.createElement(Card, {
    title: "Reporting",
    icon: "bar",
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        width: 300,
        padding: '8px 14px',
        border: '1px solid var(--gray-200)',
        borderRadius: 10,
        fontSize: 13,
        color: 'var(--gray-500)',
        background: '#fff'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "search",
      size: 14
    }), " ", /*#__PURE__*/React.createElement("span", null, "Suche"))
  }, /*#__PURE__*/React.createElement(Segmented, {
    options: ['Package', 'Service Type', 'Routing Layer'],
    active: 0
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--gray-100)',
      margin: '18px 0 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2.2fr 0.9fr 0.7fr 0.9fr 0.6fr 0.6fr 0.7fr 0.9fr 0.6fr 0.3fr',
      columnGap: 16,
      fontSize: 12,
      color: 'var(--gray-500)',
      padding: '18px 8px 14px'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Praxis"), /*#__PURE__*/React.createElement("span", null, "Status"), /*#__PURE__*/React.createElement("span", null, "Std. Heute \u2304"), /*#__PURE__*/React.createElement("span", null, "Auslastung \u2304"), /*#__PURE__*/React.createElement("span", null, "\xC4rzte \u2304"), /*#__PURE__*/React.createElement("span", null, "Termine \u2304"), /*#__PURE__*/React.createElement("span", null, "No shows \u2304"), /*#__PURE__*/React.createElement("span", null, "Patient / Hour \u2304"), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "settings",
    size: 14
  }))), reporting.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'grid',
      gridTemplateColumns: '2.2fr 0.9fr 0.7fr 0.9fr 0.6fr 0.6fr 0.7fr 0.9fr 0.6fr 0.3fr',
      columnGap: 16,
      alignItems: 'center',
      padding: '18px 8px',
      borderTop: '1px solid var(--gray-100)',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, r.name), r.loc && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      marginTop: 2
    }
  }, r.loc)), /*#__PURE__*/React.createElement("div", null, r.status && /*#__PURE__*/React.createElement(StatusPill, {
    tone: r.status[0]
  }, r.status[1])), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, r.hrs), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StatusPill, {
    tone: r.util[0]
  }, r.util[1])), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, r.ds), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, r.ts), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, r.ns), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, r.ph), /*#__PURE__*/React.createElement("div", null), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right',
      color: 'var(--main)'
    }
  }, r.occ))), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 18
    }
  }, /*#__PURE__*/React.createElement(MoreLink, null))));
}
const colLabel = {
  display: 'flex',
  alignItems: 'center',
  fontSize: 12,
  color: 'var(--gray-500)',
  margin: '0 0 10px'
};
const statPill = {
  padding: '4px 14px',
  borderRadius: 999,
  fontSize: 13,
  fontWeight: 500
};
const avPill = {
  width: 28,
  height: 28,
  borderRadius: 999,
  background: 'var(--gray-300)',
  border: '2px solid #fff',
  position: 'relative',
  overflow: 'hidden'
};
const onlineDot = {
  position: 'absolute',
  bottom: -1,
  right: -1,
  width: 8,
  height: 8,
  borderRadius: 999,
  background: '#22c55e',
  border: '2px solid #fff'
};
const ghostBtn = {
  background: 'transparent',
  border: 0,
  fontSize: 13,
  fontWeight: 500,
  cursor: 'pointer',
  padding: 0,
  fontFamily: 'inherit',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4
};
function Segmented({
  options,
  active = 0,
  compact = false,
  fullWidth = false,
  hideLabel = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      width: fullWidth ? '100%' : 'auto'
    }
  }, !compact && !hideLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--gray-500)',
      marginRight: 4
    }
  }, "Ansicht"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      background: 'var(--segmented-track)',
      borderRadius: 10,
      padding: 3,
      gap: 0,
      width: compact ? 'auto' : '100%'
    }
  }, options.map((o, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    style: {
      flex: compact ? '0 0 auto' : 1,
      padding: compact ? '6px 18px' : '8px 14px',
      background: i === active ? '#fff' : 'transparent',
      color: i === active ? 'var(--button)' : 'var(--gray-500)',
      fontWeight: i === active ? 600 : 500,
      fontSize: 13,
      border: 0,
      borderRadius: 8,
      cursor: 'pointer',
      boxShadow: i === active ? 'var(--segmented-pill-shadow)' : 'none',
      fontFamily: 'inherit'
    }
  }, o))));
}
function AvailGroup({
  label,
  expanded = false,
  pct,
  num
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '220px 1fr 70px',
      alignItems: 'center',
      columnGap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--main)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-500)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: expanded ? 'chevronDown' : 'chevronRight',
    size: 16,
    stroke: 2
  })), label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 14,
      fontSize: 10,
      color: 'var(--gray-400)'
    }
  }, [['06:00', '0%'], ['07:00 - 08:00', '8%'], ['09:00', '24%'], ['10:00 - 19:00', '32%'], ['20:00', '94%']].map(([t, l]) => /*#__PURE__*/React.createElement("span", {
    key: t,
    style: {
      position: 'absolute',
      left: l,
      transform: 'translateX(-50%)'
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 18,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '0%',
      top: 0,
      bottom: 0,
      width: '8%',
      borderRadius: 999,
      background: 'var(--avail-closed)',
      backgroundImage: 'var(--hatch)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '8%',
      top: 0,
      bottom: 0,
      width: '14%',
      borderRadius: 999,
      background: 'var(--avail-window)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '24%',
      top: 0,
      bottom: 0,
      width: '8%',
      background: 'transparent'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '32%',
      top: 0,
      bottom: 0,
      width: '62%',
      borderRadius: 999,
      background: 'var(--avail-window)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '94%',
      top: 0,
      bottom: 0,
      width: '6%',
      borderRadius: 999,
      background: 'var(--avail-closed)',
      backgroundImage: 'var(--hatch)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      fontSize: 11,
      lineHeight: 1.3,
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--green-600)',
      fontWeight: 600,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "calendar",
    size: 11
  }), " ", pct), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-500)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "users",
    size: 11
  }), " ", num)));
}
function GroupHeader(props) {
  return /*#__PURE__*/React.createElement(AvailGroup, props);
}
function DocRow({
  name,
  tag,
  slots,
  pct,
  num,
  pctTone = 'success'
}) {
  const colors = {
    booked: 'var(--avail-booked)'
  };
  let acc = 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '220px 1fr 70px',
      alignItems: 'center',
      columnGap: 24,
      padding: '10px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--main)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/user-placeholder.webp",
    alt: "",
    style: {
      width: 28,
      height: 28,
      borderRadius: 999,
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, name), tag && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '2px 8px',
      fontSize: 10,
      borderRadius: 999,
      background: '#fff7e0',
      color: '#9a7400',
      fontWeight: 600,
      letterSpacing: '0.04em'
    }
  }, tag), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-400)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "settings",
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 26
    }
  }, [0, 8, 24, 32, 94, 100].map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      position: 'absolute',
      left: `${p}%`,
      top: -2,
      bottom: -2,
      width: 1,
      background: 'var(--gray-100)'
    }
  })), slots.map((s, i) => {
    const [type, w] = s;
    const left = acc;
    acc += w;
    if (type === 'marker') {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: `${left + w / 2}%`,
          top: '50%',
          transform: 'translate(-50%,-50%)',
          height: 22,
          padding: '0 8px',
          borderRadius: 999,
          background: '#fff',
          border: '1.5px solid var(--green-600)',
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          color: 'var(--green-600)',
          fontSize: 11,
          fontWeight: 600
        }
      }, /*#__PURE__*/React.createElement(AppIcon, {
        name: "phoneIn",
        size: 11,
        stroke: 2
      }), " Video");
    }
    if (type === 'closed') {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: `${left}%`,
          top: 4,
          bottom: 4,
          width: `${w}%`,
          borderRadius: 999,
          background: 'var(--avail-closed)',
          backgroundImage: 'var(--hatch)'
        }
      });
    }
    if (type === 'blocker') {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: `${left}%`,
          top: 4,
          bottom: 4,
          width: `${w}%`,
          borderRadius: 999,
          background: 'var(--avail-blocker)',
          color: 'var(--avail-blocker-fg)',
          fontSize: 9,
          fontWeight: 700,
          letterSpacing: '0.06em',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }
      }, "BLOCKER");
    }
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        position: 'absolute',
        left: `${left}%`,
        top: 4,
        bottom: 4,
        width: `${w}%`,
        borderRadius: 999,
        background: colors[type] || 'var(--avail-booked)'
      }
    });
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      fontSize: 11,
      lineHeight: 1.3,
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: pctTone === 'success' ? 'var(--green-600)' : pctTone === 'warn' ? 'var(--pill-warn-fg)' : 'var(--gray-500)',
      fontWeight: 600,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "calendar",
    size: 11
  }), " ", pct), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-500)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "users",
    size: 11
  }), " ", num)));
}
function CalendarView() {
  const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
  const days = ['Mon 21', 'Tue 22', 'Wed 23', 'Thu 24', 'Fri 25'];
  const events = [{
    day: 0,
    start: 1,
    len: 1,
    label: 'L. Weber',
    type: 'confirmed'
  }, {
    day: 0,
    start: 3,
    len: 1,
    label: 'Team huddle',
    type: 'internal'
  }, {
    day: 1,
    start: 2,
    len: 2,
    label: 'M. Schmidt · Video',
    type: 'online'
  }, {
    day: 2,
    start: 0,
    len: 1,
    label: 'J. Fischer',
    type: 'confirmed'
  }, {
    day: 2,
    start: 4,
    len: 1,
    label: 'E. Richter · New',
    type: 'pending'
  }, {
    day: 3,
    start: 5,
    len: 2,
    label: 'Clinic block',
    type: 'internal'
  }, {
    day: 4,
    start: 1,
    len: 1,
    label: 'T. Braun',
    type: 'confirmed'
  }, {
    day: 4,
    start: 6,
    len: 2,
    label: 'M. Keller · Video',
    type: 'online'
  }];
  const typeCol = {
    confirmed: {
      bg: '#e0edfe',
      bd: 'var(--button)',
      fg: 'var(--button)'
    },
    online: {
      bg: '#dcfce7',
      bd: 'var(--green-600)',
      fg: '#166534'
    },
    pending: {
      bg: 'var(--hint)',
      bd: '#d4a017',
      fg: '#8a6a00'
    },
    internal: {
      bg: 'var(--gray-100)',
      bd: 'var(--gray-400)',
      fg: 'var(--gray-700)'
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24
    }
  }, /*#__PURE__*/React.createElement(Card, {
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        border: '1px solid var(--border)',
        borderRadius: 10,
        overflow: 'hidden'
      }
    }, ['Day', 'Week', 'Month'].map((v, i) => /*#__PURE__*/React.createElement("button", {
      key: v,
      style: {
        background: i === 1 ? 'var(--second)' : '#fff',
        color: i === 1 ? 'var(--button)' : 'var(--gray-700)',
        border: 0,
        padding: '6px 14px',
        fontSize: 12,
        cursor: 'pointer',
        fontWeight: i === 1 ? 600 : 500,
        fontFamily: 'inherit'
      }
    }, v))), /*#__PURE__*/React.createElement("button", {
      style: iconBtn
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "chevronLeft",
      size: 16
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 500,
        padding: '0 6px',
        minWidth: 130,
        textAlign: 'center'
      }
    }, "April 21 \u2013 25, 2026"), /*#__PURE__*/React.createElement("button", {
      style: iconBtn
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "chevronRight",
      size: 16
    })), /*#__PURE__*/React.createElement("button", {
      style: {
        ...pbtn,
        padding: '8px 14px'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "plus",
      size: 14
    }), "\xA0New")),
    title: "Calendar"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '60px repeat(5, 1fr)',
      borderTop: '1px solid var(--border)',
      borderLeft: '1px solid var(--border)',
      borderRadius: 8,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gray-50)',
      borderRight: '1px solid var(--border)'
    }
  }), days.map(d => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      background: 'var(--gray-50)',
      padding: '8px 10px',
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--gray-700)',
      borderRight: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)'
    }
  }, d)), hours.map((h, hi) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--gray-500)',
      padding: '4px 8px',
      textAlign: 'right',
      borderRight: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      background: 'var(--gray-50)'
    }
  }, h), days.map((d, di) => {
    const ev = events.find(e => e.day === di && e.start === hi);
    return /*#__PURE__*/React.createElement("div", {
      key: di,
      style: {
        borderRight: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        height: 44,
        position: 'relative'
      }
    }, ev && (() => {
      const c = typeCol[ev.type];
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: '2px 4px',
          height: ev.len * 44 - 4,
          background: c.bg,
          borderLeft: `3px solid ${c.bd}`,
          borderRadius: 6,
          padding: '4px 8px',
          fontSize: 11,
          color: c.fg,
          fontWeight: 500,
          overflow: 'hidden'
        }
      }, ev.label);
    })());
  }))))));
}
function AiChatView() {
  const [msgs, setMsgs] = useState([{
    role: 'assistant',
    text: 'Hi Dr. Krause. How can I help with today\'s patients?'
  }, {
    role: 'user',
    text: 'Summarize Lukas Weber\'s last three visits.'
  }, {
    role: 'assistant',
    text: 'Here\'s a brief summary of Lukas Weber\'s recent visits:\n\n• Mar 12 — follow-up on hypertension; BP 138/84; continued Ramipril 5mg.\n• Feb 2 — routine check; ECG within normal limits.\n• Jan 18 — sick note (3 days) for viral infection.\n\nWant me to draft a follow-up note?'
  }]);
  const [input, setInput] = useState('');
  const send = () => {
    if (!input.trim()) return;
    setMsgs([...msgs, {
      role: 'user',
      text: input
    }, {
      role: 'assistant',
      text: 'Drafting follow-up note… I\'ll pull his last vitals and medications and prepare it in the patient chart.'
    }]);
    setInput('');
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      height: 'calc(100% - 0px)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "AI Chat",
    action: /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: 'var(--gray-500)',
        whiteSpace: 'nowrap'
      }
    }, "Context: Dr. Krause")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      minHeight: 380,
      maxHeight: 420,
      overflowY: 'auto'
    }
  }, msgs.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 10,
      flexDirection: m.role === 'user' ? 'row-reverse' : 'row'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 999,
      background: m.role === 'user' ? 'var(--gray-100)' : 'var(--second)',
      color: 'var(--button)',
      display: 'grid',
      placeItems: 'center',
      flexShrink: 0,
      fontSize: 12,
      fontWeight: 600
    }
  }, m.role === 'user' ? 'AK' : /*#__PURE__*/React.createElement(AppIcon, {
    name: "sparkles",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '70%',
      background: m.role === 'user' ? 'var(--button)' : 'var(--gray-50)',
      color: m.role === 'user' ? '#fff' : 'var(--main)',
      padding: '10px 14px',
      borderRadius: 12,
      fontSize: 13,
      lineHeight: 1.55,
      whiteSpace: 'pre-wrap'
    }
  }, m.text)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 16,
      padding: 8,
      border: '1px solid var(--input)',
      borderRadius: 12,
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: input,
    onChange: e => setInput(e.target.value),
    onKeyDown: e => e.key === 'Enter' && send(),
    placeholder: "Ask about a patient, draft a note, search records\u2026",
    style: {
      flex: 1,
      border: 0,
      outline: 0,
      fontSize: 14,
      background: 'transparent',
      fontFamily: 'inherit',
      padding: '6px 8px'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: send,
    style: {
      ...pbtn,
      padding: '8px 16px'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "send",
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 10,
      flexWrap: 'wrap'
    }
  }, ['Summarize last visit', 'Draft sick note', 'Check lab results', 'Schedule follow-up'].map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    style: {
      background: '#fff',
      border: '1px solid var(--border)',
      borderRadius: 999,
      padding: '6px 12px',
      fontSize: 12,
      color: 'var(--gray-700)',
      cursor: 'pointer',
      fontFamily: 'inherit'
    },
    onClick: () => setInput(s)
  }, s)))));
}
function PatientsView() {
  const patients = [{
    n: 'Lukas Weber',
    id: 'P-00124',
    age: 58,
    last: 'Mar 12',
    gp: 'Dr. Krause',
    status: 'Prime'
  }, {
    n: 'Maria Schmidt',
    id: 'P-00218',
    age: 34,
    last: 'Apr 02',
    gp: 'Dr. Krause',
    status: 'Active'
  }, {
    n: 'Julian Fischer',
    id: 'P-00347',
    age: 41,
    last: 'Apr 10',
    gp: 'Dr. Hoffmann',
    status: 'Active'
  }, {
    n: 'Elena Richter',
    id: 'P-00411',
    age: 29,
    last: '—',
    gp: '—',
    status: 'New'
  }, {
    n: 'Tobias Braun',
    id: 'P-00089',
    age: 62,
    last: 'Feb 20',
    gp: 'Dr. Krause',
    status: 'Active'
  }, {
    n: 'Sarah Becker',
    id: 'P-00502',
    age: 46,
    last: 'Mar 28',
    gp: 'Dr. Krause',
    status: 'Prime'
  }];
  const badge = s => ({
    Prime: {
      bg: 'var(--prime)',
      fg: 'var(--main)'
    },
    Active: {
      bg: 'var(--gray-100)',
      fg: 'var(--gray-700)'
    },
    New: {
      bg: 'var(--second)',
      fg: 'var(--button)'
    }
  })[s];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Patients",
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 10,
        top: '50%',
        transform: 'translateY(-50%)',
        color: 'var(--gray-400)'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "search",
      size: 14
    })), /*#__PURE__*/React.createElement("input", {
      placeholder: "Search\u2026",
      style: {
        border: '1px solid var(--input)',
        borderRadius: 10,
        padding: '7px 10px 7px 32px',
        fontSize: 13,
        fontFamily: 'inherit',
        width: 220,
        outline: 0
      }
    })), /*#__PURE__*/React.createElement("button", {
      style: {
        ...pbtn,
        padding: '7px 14px'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "plus",
      size: 14
    }), "\xA0Add patient"))
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      textAlign: 'left',
      fontSize: 11,
      color: 'var(--gray-500)',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    }
  }, /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Patient"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "ID"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Age"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Last visit"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Primary GP"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Status"))), /*#__PURE__*/React.createElement("tbody", null, patients.map(p => {
    const b = badge(p.status);
    return /*#__PURE__*/React.createElement("tr", {
      key: p.id,
      style: {
        borderTop: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 30,
        height: 30,
        borderRadius: 999,
        background: 'var(--gray-100)',
        color: 'var(--button)',
        display: 'grid',
        placeItems: 'center',
        fontSize: 11,
        fontWeight: 600
      }
    }, p.n.split(' ').map(x => x[0]).join('')), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 500,
        color: 'var(--main)'
      }
    }, p.n))), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        fontFamily: 'ui-monospace, monospace',
        color: 'var(--gray-500)'
      }
    }, p.id), /*#__PURE__*/React.createElement("td", {
      style: td
    }, p.age), /*#__PURE__*/React.createElement("td", {
      style: td
    }, p.last), /*#__PURE__*/React.createElement("td", {
      style: td
    }, p.gp), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 500,
        color: b.fg,
        background: b.bg,
        padding: '2px 10px',
        borderRadius: 6
      }
    }, p.status)));
  })))));
}
const th = {
  padding: '10px 8px',
  fontWeight: 600
};
const td = {
  padding: '12px 8px',
  color: 'var(--gray-700)'
};
Object.assign(window, {
  AppIcon,
  Sidebar,
  Topbar,
  DashboardView,
  CalendarView,
  AiChatView,
  PatientsView,
  pbtn,
  Card,
  StatusPill,
  MoreLink,
  AnzeigenLink,
  Segmented,
  GroupHeader,
  DocRow
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/components.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/standalone-components.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
function AppIcon({
  name,
  size = 16,
  stroke = 2
}) {
  const p = {
    search: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "11",
      cy: "11",
      r: "7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M21 21l-4.35-4.35"
    })),
    menu: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M3 6h18M3 12h18M3 18h18"
    })),
    plus: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M12 5v14M5 12h14"
    })),
    chevronDown: /*#__PURE__*/React.createElement("path", {
      d: "M6 9l6 6 6-6"
    }),
    chevronRight: /*#__PURE__*/React.createElement("path", {
      d: "M9 18l6-6-6-6"
    }),
    chevronLeft: /*#__PURE__*/React.createElement("path", {
      d: "M15 18l-6-6 6-6"
    }),
    home: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M3 12l9-9 9 9M5 10v10h14V10"
    })),
    calendar: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "4",
      width: "18",
      height: "18",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 2v4M8 2v4M3 10h18"
    })),
    users: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "7",
      r: "4"
    })),
    stethoscope: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M6 3v7a6 6 0 0012 0V3"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "18",
      cy: "15",
      r: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M6 3h2M16 3h2"
    })),
    building: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "4",
      y: "2",
      width: "16",
      height: "20",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9 22v-4h6v4M8 6h.01M8 10h.01M8 14h.01M16 6h.01M16 10h.01M16 14h.01"
    })),
    bell: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M13.73 21a2 2 0 01-3.46 0"
    })),
    sparkles: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z"
    })),
    settings: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
    })),
    briefcase: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "2",
      y: "7",
      width: "20",
      height: "14",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"
    })),
    send: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "22",
      y1: "2",
      x2: "11",
      y2: "13"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "22 2 15 22 11 13 2 9 22 2"
    })),
    circle: /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9"
    }),
    check: /*#__PURE__*/React.createElement("path", {
      d: "M20 6L9 17l-5-5"
    }),
    dot: /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    }),
    fileText: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14 2v6h6M16 13H8M16 17H8M10 9H8"
    })),
    clock: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 6v6l4 2"
    })),
    bar: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "4",
      y1: "20",
      x2: "4",
      y2: "10"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "10",
      y1: "20",
      x2: "10",
      y2: "4"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "16",
      y1: "20",
      x2: "16",
      y2: "14"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "22",
      y1: "20",
      x2: "22",
      y2: "7"
    })),
    video: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
      points: "23 7 16 12 23 17 23 7"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "1",
      y: "5",
      width: "15",
      height: "14",
      rx: "2"
    })),
    phoneIn: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"
    }))
  };
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, p[name]);
}
function Sidebar({
  active,
  setActive
}) {
  const top = [{
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'home'
  }, {
    id: 'calendar',
    label: 'Calendar',
    icon: 'calendar'
  }, {
    id: 'patients',
    label: 'Patients',
    icon: 'users'
  }, {
    id: 'digital-desk',
    label: 'Digital Desk',
    icon: 'stethoscope'
  }, {
    id: 'ai-chat',
    label: 'AI Chat',
    icon: 'sparkles'
  }];
  const bottom = [{
    id: 'networks',
    label: 'Networks',
    icon: 'building'
  }, {
    id: 'services',
    label: 'Services',
    icon: 'briefcase'
  }, {
    id: 'settings',
    label: 'Settings',
    icon: 'settings'
  }];
  const Item = ({
    it
  }) => /*#__PURE__*/React.createElement("button", {
    onClick: () => setActive(it.id),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 10px',
      width: '100%',
      textAlign: 'left',
      background: active === it.id ? 'var(--second)' : 'transparent',
      color: active === it.id ? 'var(--button)' : 'var(--gray-700)',
      fontWeight: active === it.id ? 600 : 500,
      border: 0,
      borderRadius: 8,
      cursor: 'pointer',
      fontSize: 13,
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: it.icon,
    size: 16
  }), it.label);
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: '17rem',
      background: '#fff',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '14px 12px',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '6px 10px 14px',
      borderBottom: '1px solid var(--border)',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources.logo,
    style: {
      height: 22
    },
    alt: "GoMedicus"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      color: 'var(--gray-400)',
      padding: '8px 10px 4px',
      fontWeight: 600
    }
  }, "Workspace"), top.map(it => /*#__PURE__*/React.createElement(Item, {
    key: it.id,
    it: it
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      color: 'var(--gray-400)',
      padding: '14px 10px 4px',
      fontWeight: 600
    }
  }, "Manage"), bottom.map(it => /*#__PURE__*/React.createElement(Item, {
    key: it.id,
    it: it
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px',
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources.avatar,
    style: {
      width: 32,
      height: 32,
      borderRadius: 999,
      objectFit: 'cover',
      background: 'var(--gray-100)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, "Dr. Anna Krause"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--gray-500)'
    }
  }, "General Medicine")), /*#__PURE__*/React.createElement(AppIcon, {
    name: "chevronDown",
    size: 14
  })));
}
function Topbar({
  title,
  breadcrumbs = []
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '0 24px',
      height: 64,
      background: '#fff',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--gray-500)',
      marginBottom: 2,
      whiteSpace: 'nowrap'
    }
  }, breadcrumbs.join(' / ') || 'GoMedicus Suite'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 500,
      color: 'var(--main)',
      whiteSpace: 'nowrap'
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 360,
      padding: 1,
      borderRadius: 12,
      background: 'linear-gradient(to right, #bbf7d0, #86efac, #60a5fa)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: '#fff',
      borderRadius: 11,
      padding: '8px 12px'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "search",
    size: 16
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search patients, doctors, services\u2026",
    style: {
      flex: 1,
      border: 0,
      outline: 0,
      fontSize: 13,
      background: 'transparent',
      fontFamily: 'inherit',
      color: 'var(--main)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--gray-400)',
      background: 'var(--gray-50)',
      border: '1px solid var(--border)',
      borderRadius: 4,
      padding: '1px 5px',
      fontFamily: 'ui-monospace, monospace'
    }
  }, "\u2318K"))), /*#__PURE__*/React.createElement("button", {
    style: iconBtn
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "bell",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 6,
      right: 6,
      width: 6,
      height: 6,
      background: 'var(--red-500)',
      borderRadius: 999
    }
  })), /*#__PURE__*/React.createElement("button", {
    style: {
      ...pbtn,
      padding: '8px 14px'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "plus",
    size: 14
  }), "\xA0New"));
}
const iconBtn = {
  position: 'relative',
  width: 36,
  height: 36,
  borderRadius: 10,
  border: '1px solid var(--border)',
  background: '#fff',
  color: 'var(--gray-700)',
  display: 'grid',
  placeItems: 'center',
  cursor: 'pointer'
};
const pbtn = {
  background: 'var(--button)',
  color: '#fff',
  border: 0,
  borderRadius: 10,
  padding: '8px 14px',
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 500,
  display: 'inline-flex',
  alignItems: 'center',
  fontFamily: 'inherit'
};
function KpiCard({
  label,
  value,
  trend,
  trendColor = 'var(--green-600)'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--section-container-bg)',
      borderRadius: 16,
      padding: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 18,
      padding: '20px 22px',
      boxShadow: 'var(--shadow-card)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      color: 'var(--gray-500)',
      fontWeight: 600
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 30,
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, value), trend && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: trendColor,
      fontWeight: 600
    }
  }, trend))));
}
function Card({
  title,
  icon,
  children,
  action,
  padding = '28px 32px',
  headerInset = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--card-bg)',
      borderRadius: 'var(--card-radius)',
      padding,
      boxShadow: 'var(--card-shadow)'
    }
  }, (title || action) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: headerInset ? 0 : 22
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--main)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: icon,
    size: 22,
    stroke: 1.7
  })), title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      color: 'var(--main)',
      whiteSpace: 'nowrap',
      letterSpacing: '-0.005em'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), action), children);
}

// Soft-tint status pill (uses tokens from colors_and_type.css)
function StatusPill({
  tone = 'neutral',
  children,
  size = 'sm'
}) {
  const t = {
    success: ['var(--pill-success-bg)', 'var(--pill-success-fg)', 'var(--pill-success-bd)'],
    warn: ['var(--pill-warn-bg)', 'var(--pill-warn-fg)', 'var(--pill-warn-bd)'],
    danger: ['var(--pill-danger-bg)', 'var(--pill-danger-fg)', 'var(--pill-danger-bd)'],
    info: ['var(--pill-info-bg)', 'var(--pill-info-fg)', 'var(--pill-info-bd)'],
    neutral: ['var(--pill-neutral-bg)', 'var(--pill-neutral-fg)', 'var(--pill-neutral-bd)']
  }[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '3px 12px',
      borderRadius: 999,
      fontSize: size === 'lg' ? 13 : 12,
      fontWeight: size === 'lg' ? 600 : 500,
      background: t[0],
      color: t[1],
      border: `1px solid ${t[2]}`
    }
  }, children);
}

// Show-more inline link
function MoreLink({
  children = 'Mehr anzeigen'
}) {
  return /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'transparent',
      border: 0,
      color: 'var(--button)',
      fontSize: 13,
      fontWeight: 500,
      cursor: 'pointer',
      padding: 0,
      fontFamily: 'inherit'
    }
  }, children, " \u2304");
}
function AnzeigenLink({
  children = 'Alle anzeigen'
}) {
  return /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'transparent',
      border: 0,
      color: 'var(--button)',
      fontSize: 12,
      fontWeight: 500,
      cursor: 'pointer',
      padding: 0,
      fontFamily: 'inherit',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, children, " \u2197");
}
function DashboardView() {
  const practices = [{
    name: 'Riverside Family Practice',
    loc: 'Portland, OR',
    status: ['success', 'Geöffnet'],
    staff: 8,
    util: ['info', '85%'],
    alerts: 1
  }, {
    name: 'Valley Medical Center',
    loc: 'Salem, OR',
    status: ['success', 'Geöffnet'],
    staff: 8,
    util: ['warn', '70%'],
    alerts: 3
  }, {
    name: 'Diabetes Virtual Clinic',
    loc: 'Virtual',
    status: ['success', 'Geöffnet'],
    staff: 2,
    util: ['warn', '20%'],
    alerts: '-'
  }, {
    name: 'Mental Healht Virtual Clinic',
    loc: 'Virtual',
    status: ['success', 'Geöffnet'],
    staff: 2,
    util: ['warn', '20%'],
    alerts: '-'
  }, {
    name: 'Cedar Heights',
    loc: 'Eugene, OR',
    status: ['success', 'Geöffnet'],
    staff: 2,
    util: ['danger', '0%'],
    alerts: '-'
  }];
  const tasks = [{
    tone: '#c4b5fd',
    icon: 'fileText',
    title: 'Patienten Updates ( 32 )',
    sub: 'Fällig: Morgen, 16:00 Uhr',
    meta: ''
  }, {
    tone: '#93c5fd',
    icon: 'sparkles',
    title: 'Ana Garcia',
    sub: 'Frage zum Laborbefund: Lorem ipsum dolor sit amet…',
    meta: 'Vor 10 Minuten',
    linked: true
  }, {
    tone: '#f9a8d4',
    icon: 'fileText',
    title: 'Laborwerte Ana Garcia',
    sub: 'Fällig: Heute, 15:30 Uhr',
    urgent: true
  }, {
    tone: '#a5b4fc',
    icon: 'sparkles',
    title: 'Karl-Heinz Schnippe',
    sub: 'Keine Besserung in Sicht. Ich möchte eine alternative …',
    meta: 'Vor 11 Minuten'
  }, {
    tone: '#c4b5fd',
    icon: 'fileText',
    title: 'Rezept: Peter Klinger',
    sub: 'Fällig: Morgen, 16:00 Uhr'
  }, {
    tone: '#f9a8d4',
    icon: 'fileText',
    title: 'Überweisung Marianna Jäger',
    sub: 'Fällig: Morgen, 16:00 Uhr'
  }, {
    tone: '#93c5fd',
    icon: 'sparkles',
    title: 'Tarkan Yetiskin',
    sub: 'Bitte den Termin morgen verschieben, ich kann leider nicht.',
    meta: 'Vor 52 Minuten'
  }];
  const docs = [{
    name: 'Dr. James Hetfield',
    tag: null,
    slots: [['closed', 8], ['booked', 8], ['booked', 8], ['closed', 8], ['booked', 14], ['marker', 6], ['booked', 22], ['closed', 12], ['closed', 14]],
    pct: '40%',
    num: 2,
    pctTone: 'warn'
  }, {
    name: 'Dr. John Michael Osboure',
    tag: null,
    slots: [['closed', 16], ['booked', 8], ['booked', 8], ['closed', 8], ['booked', 8], ['marker', 6], ['booked', 16], ['closed', 30]],
    pct: '40%',
    num: 2,
    pctTone: 'warn'
  }, {
    name: 'Dr. David Grohl',
    tag: 'URLAUB',
    slots: [['closed', 100]],
    pct: '00%',
    num: 8,
    pctTone: 'neutral'
  }, {
    name: 'Dr. Bruce Dickinson',
    tag: null,
    slots: [['closed', 24], ['booked', 24], ['marker', 6], ['booked', 30], ['closed', 16]],
    pct: '80%',
    num: 8,
    pctTone: 'success'
  }, {
    name: 'Dr. Kirk Hammet Hetfield',
    tag: null,
    slots: [['closed', 24], ['booked', 16], ['marker', 6], ['booked', 24], ['blocker', 16], ['closed', 14]],
    pct: '60%',
    num: 8,
    pctTone: 'warn'
  }];
  const reporting = [{
    name: 'Weight management',
    loc: 'Hamburg Altona',
    status: ['success', 'Geöffnet'],
    hrs: 8,
    util: ['warn', '10%'],
    ds: 3,
    ts: 10,
    ns: 4,
    ph: 4,
    occ: '85%'
  }, {
    name: 'Mental Health',
    loc: 'Hamburg Altona',
    status: ['success', 'Geöffnet'],
    hrs: 8,
    util: ['warn', '70%'],
    ds: 1,
    ts: 10,
    ns: 1,
    ph: 4,
    occ: '85%'
  }, {
    name: 'Urgent Care',
    loc: 'Hamburg Altona',
    status: ['success', 'Geöffnet'],
    hrs: 8,
    util: ['warn', '20%'],
    ds: 2,
    ts: 10,
    ns: 0,
    ph: 4,
    occ: '85%'
  }, {
    name: 'Summary',
    loc: '',
    status: null,
    hrs: 8,
    util: ['warn', '100%'],
    ds: 6,
    ts: 30,
    ns: 5,
    ph: 4,
    occ: '85%'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--card-gap)'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: "20px 28px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources.avatar,
    alt: "",
    style: {
      width: 42,
      height: 42,
      borderRadius: 999,
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: -1,
      width: 12,
      height: 12,
      borderRadius: 999,
      background: '#22c55e',
      border: '2.5px solid #fff'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 400,
      color: 'var(--main)',
      lineHeight: 1.18,
      letterSpacing: '-0.01em'
    }
  }, "Willkommen zur\xFCck,", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 700
    }
  }, "Jonathan Davis.")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)'
    }
  }, "Mittwoch, 8. Juli 2027")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--gray-100)',
      margin: '18px 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1px 1.15fr 1px 1fr',
      columnGap: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: colLabel
  }, "Dein Tag: ", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(AnzeigenLink, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...statPill,
      background: 'var(--stat-alerts-bg)',
      color: 'var(--stat-alerts-fg)',
      border: '1px solid var(--stat-alerts-bd)'
    }
  }, "6 Alerts"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...statPill,
      background: 'var(--stat-tasks-bg)',
      color: 'var(--stat-tasks-fg)',
      border: '1px solid var(--stat-tasks-bd)'
    }
  }, "5 Tasks"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...statPill,
      background: 'var(--stat-appts-bg)',
      color: 'var(--stat-appts-fg)',
      border: '1px solid var(--stat-appts-bd)'
    }
  }, "8 App.")), /*#__PURE__*/React.createElement("div", {
    style: {
      ...colLabel,
      marginTop: 18
    }
  }, "Deine Termine: ", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(AnzeigenLink, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 14px',
      borderRadius: 10,
      background: 'var(--gray-50)',
      border: '1px solid var(--gray-100)',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, "7 Termine"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--gray-500)',
      marginTop: 2
    }
  }, "Next up: 1:1 + Vacation Approval \u2013 James")), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-400)',
      fontSize: 18,
      fontWeight: 300
    }
  }, "\u203A"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gray-100)'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: colLabel
  }, "Deine Praxen ", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(AnzeigenLink, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8
    }
  }, [['Cedar Heights', null], ['Valley Medical Center', 'home'], ['Diabetes Virtual Clinic', 'video'], ['Mental Healht Virtual Clinic', 'video'], ['Riverside Family Practice', 'home']].map(([name, icon], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '7px 12px',
      border: '1px solid var(--gray-200)',
      borderRadius: 8,
      fontSize: 13,
      color: 'var(--main)',
      background: '#fff'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-500)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: icon,
    size: 14
  })), name)))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gray-100)'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: colLabel
  }, "Dein Team heute: ", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(AnzeigenLink, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      marginBottom: 8
    }
  }, "Vor Ort:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 2
    }
  }, [{
    dot: '#22c55e'
  }, {
    dot: '#22c55e'
  }, {
    dot: '#22c55e'
  }, {
    dot: '#a855f7'
  }, {
    dot: '#22c55e'
  }, {
    dot: '#a855f7'
  }].map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: 'relative',
      width: 36,
      height: 36
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources.avatar,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      borderRadius: 999,
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: 11,
      height: 11,
      borderRadius: 999,
      background: p.dot,
      border: '2px solid #fff'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      margin: '14px 0 8px'
    }
  }, "Virtuell:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 2,
      alignItems: 'center'
    }
  }, [{
    dot: '#22c55e'
  }, {
    dot: '#a855f7'
  }].map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: 'relative',
      width: 36,
      height: 36
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources.avatar,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      borderRadius: 999,
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: 11,
      height: 11,
      borderRadius: 999,
      background: p.dot,
      border: '2px solid #fff'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 2,
      width: 36,
      height: 36,
      borderRadius: 999,
      background: '#11C098',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 18,
      fontWeight: 700,
      fontFamily: 'inherit',
      lineHeight: 1
    }
  }, "G"))))), /*#__PURE__*/React.createElement(Card, {
    title: "Practice Status",
    icon: "calendar",
    action: /*#__PURE__*/React.createElement(AnzeigenLink, null),
    padding: "28px 32px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2.4fr 1fr 0.8fr 1fr 0.6fr',
      columnGap: 24,
      fontSize: 12,
      color: 'var(--gray-500)',
      padding: '0 8px 16px'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Location"), /*#__PURE__*/React.createElement("span", null, "Status"), /*#__PURE__*/React.createElement("span", null, "Staff \u2304"), /*#__PURE__*/React.createElement("span", null, "Utilization \u2304"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'right'
    }
  }, "Alerts \u2304")), practices.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'grid',
      gridTemplateColumns: '2.4fr 1fr 0.8fr 1fr 0.6fr',
      columnGap: 24,
      alignItems: 'center',
      padding: '18px 8px',
      borderTop: '1px solid var(--gray-100)',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      marginTop: 2
    }
  }, p.loc)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StatusPill, {
    tone: p.status[0]
  }, p.status[1])), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, p.staff), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StatusPill, {
    tone: p.util[0]
  }, p.util[1])), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right',
      color: p.alerts === '-' ? 'var(--gray-400)' : 'var(--pill-danger-fg)',
      fontWeight: p.alerts === '-' ? 400 : 600,
      fontSize: p.alerts === '-' ? 14 : 13
    }
  }, p.alerts))), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 18
    }
  }, /*#__PURE__*/React.createElement(MoreLink, null))), /*#__PURE__*/React.createElement(Card, {
    title: "Meine Aufgaben",
    icon: "bell",
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("button", {
      style: {
        ...ghostBtn,
        color: 'var(--button)'
      }
    }, "Task Manager \u2197"), /*#__PURE__*/React.createElement("button", {
      style: {
        ...pbtn,
        padding: '8px 14px'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "plus",
      size: 14
    }), "\xA0Neuer Task"))
  }, /*#__PURE__*/React.createElement(Segmented, {
    options: ['Alle (6)', 'Tasks', 'Inbox'],
    active: 0
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--gray-100)',
      margin: '14px 0 14px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, tasks.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'stretch',
      background: t.urgent ? '#fff8ed' : '#fff',
      borderRadius: 10,
      overflow: 'hidden',
      boxShadow: '0 1px 0 rgba(16,24,40,.03)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      background: t.tone,
      opacity: 0.45,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: t.icon,
    size: 14,
    stroke: 1.7
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '14px 18px',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, t.title), t.linked && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--button)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "dot",
    size: 14,
    stroke: 2
  }))), t.sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      marginTop: 3
    }
  }, t.sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexShrink: 0
    }
  }, t.urgent && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '4px 12px',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 500,
      background: '#fed7aa',
      color: '#c2410c'
    }
  }, "Dringlich"), t.meta && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--gray-400)'
    }
  }, t.meta))))))), /*#__PURE__*/React.createElement(Card, {
    title: "Availability Management",
    icon: "bar",
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Segmented, {
      options: ['Tag', 'Woche', 'Monat'],
      active: 0,
      compact: true
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 12px',
        border: '1px solid var(--gray-200)',
        borderRadius: 10,
        fontSize: 13,
        color: 'var(--main)'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "chevronLeft",
      size: 14
    }), " ", /*#__PURE__*/React.createElement("span", null, "Heute \xB7 8 Juli"), " ", /*#__PURE__*/React.createElement(AppIcon, {
      name: "chevronRight",
      size: 14
    })))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '0 4px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      flexShrink: 0
    }
  }, "Ansicht"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Segmented, {
    options: ['Package', 'Service Type', 'Routing Layer'],
    active: 0,
    fullWidth: true,
    hideLabel: true
  }))), /*#__PURE__*/React.createElement(Card, {
    padding: "20px 24px"
  }, /*#__PURE__*/React.createElement(AvailGroup, {
    label: "Mental Health",
    expanded: true,
    pct: "90%",
    num: "24"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--gray-100)',
      margin: '12px 0 6px'
    }
  }), docs.map((d, i) => /*#__PURE__*/React.createElement(DocRow, _extends({
    key: i
  }, d)))), /*#__PURE__*/React.createElement(Card, {
    padding: "18px 24px"
  }, /*#__PURE__*/React.createElement(AvailGroup, {
    label: "Weight Management",
    pct: "90%",
    num: "24"
  })), /*#__PURE__*/React.createElement(Card, {
    padding: "18px 24px"
  }, /*#__PURE__*/React.createElement(AvailGroup, {
    label: "Urgent Care",
    pct: "90%",
    num: "24"
  })), /*#__PURE__*/React.createElement(Card, {
    padding: "18px 24px"
  }, /*#__PURE__*/React.createElement(AvailGroup, {
    label: "Primary Care",
    pct: "90%",
    num: "24"
  })), /*#__PURE__*/React.createElement(Card, {
    title: "Reporting",
    icon: "bar",
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        width: 300,
        padding: '8px 14px',
        border: '1px solid var(--gray-200)',
        borderRadius: 10,
        fontSize: 13,
        color: 'var(--gray-500)',
        background: '#fff'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "search",
      size: 14
    }), " ", /*#__PURE__*/React.createElement("span", null, "Suche"))
  }, /*#__PURE__*/React.createElement(Segmented, {
    options: ['Package', 'Service Type', 'Routing Layer'],
    active: 0
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--gray-100)',
      margin: '18px 0 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2.2fr 0.9fr 0.7fr 0.9fr 0.6fr 0.6fr 0.7fr 0.9fr 0.6fr 0.3fr',
      columnGap: 16,
      fontSize: 12,
      color: 'var(--gray-500)',
      padding: '18px 8px 14px'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Praxis"), /*#__PURE__*/React.createElement("span", null, "Status"), /*#__PURE__*/React.createElement("span", null, "Std. Heute \u2304"), /*#__PURE__*/React.createElement("span", null, "Auslastung \u2304"), /*#__PURE__*/React.createElement("span", null, "\xC4rzte \u2304"), /*#__PURE__*/React.createElement("span", null, "Termine \u2304"), /*#__PURE__*/React.createElement("span", null, "No shows \u2304"), /*#__PURE__*/React.createElement("span", null, "Patient / Hour \u2304"), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "settings",
    size: 14
  }))), reporting.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'grid',
      gridTemplateColumns: '2.2fr 0.9fr 0.7fr 0.9fr 0.6fr 0.6fr 0.7fr 0.9fr 0.6fr 0.3fr',
      columnGap: 16,
      alignItems: 'center',
      padding: '18px 8px',
      borderTop: '1px solid var(--gray-100)',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      color: 'var(--main)'
    }
  }, r.name), r.loc && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--gray-500)',
      marginTop: 2
    }
  }, r.loc)), /*#__PURE__*/React.createElement("div", null, r.status && /*#__PURE__*/React.createElement(StatusPill, {
    tone: r.status[0]
  }, r.status[1])), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, r.hrs), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StatusPill, {
    tone: r.util[0]
  }, r.util[1])), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, r.ds), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, r.ts), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, r.ns), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--main)'
    }
  }, r.ph), /*#__PURE__*/React.createElement("div", null), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right',
      color: 'var(--main)'
    }
  }, r.occ))), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 18
    }
  }, /*#__PURE__*/React.createElement(MoreLink, null))));
}
const colLabel = {
  display: 'flex',
  alignItems: 'center',
  fontSize: 12,
  color: 'var(--gray-500)',
  margin: '0 0 10px'
};
const statPill = {
  padding: '4px 14px',
  borderRadius: 999,
  fontSize: 13,
  fontWeight: 500
};
const avPill = {
  width: 28,
  height: 28,
  borderRadius: 999,
  background: 'var(--gray-300)',
  border: '2px solid #fff',
  position: 'relative',
  overflow: 'hidden'
};
const onlineDot = {
  position: 'absolute',
  bottom: -1,
  right: -1,
  width: 8,
  height: 8,
  borderRadius: 999,
  background: '#22c55e',
  border: '2px solid #fff'
};
const ghostBtn = {
  background: 'transparent',
  border: 0,
  fontSize: 13,
  fontWeight: 500,
  cursor: 'pointer',
  padding: 0,
  fontFamily: 'inherit',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4
};
function Segmented({
  options,
  active = 0,
  compact = false,
  fullWidth = false,
  hideLabel = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      width: fullWidth ? '100%' : 'auto'
    }
  }, !compact && !hideLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--gray-500)',
      marginRight: 4
    }
  }, "Ansicht"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      background: 'var(--segmented-track)',
      borderRadius: 10,
      padding: 3,
      gap: 0,
      width: compact ? 'auto' : '100%'
    }
  }, options.map((o, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    style: {
      flex: compact ? '0 0 auto' : 1,
      padding: compact ? '6px 18px' : '8px 14px',
      background: i === active ? '#fff' : 'transparent',
      color: i === active ? 'var(--button)' : 'var(--gray-500)',
      fontWeight: i === active ? 600 : 500,
      fontSize: 13,
      border: 0,
      borderRadius: 8,
      cursor: 'pointer',
      boxShadow: i === active ? 'var(--segmented-pill-shadow)' : 'none',
      fontFamily: 'inherit'
    }
  }, o))));
}
function AvailGroup({
  label,
  expanded = false,
  pct,
  num
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '220px 1fr 70px',
      alignItems: 'center',
      columnGap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--main)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-500)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: expanded ? 'chevronDown' : 'chevronRight',
    size: 16,
    stroke: 2
  })), label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 14,
      fontSize: 10,
      color: 'var(--gray-400)'
    }
  }, [['06:00', '0%'], ['07:00 - 08:00', '8%'], ['09:00', '24%'], ['10:00 - 19:00', '32%'], ['20:00', '94%']].map(([t, l]) => /*#__PURE__*/React.createElement("span", {
    key: t,
    style: {
      position: 'absolute',
      left: l,
      transform: 'translateX(-50%)'
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 18,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '0%',
      top: 0,
      bottom: 0,
      width: '8%',
      borderRadius: 999,
      background: 'var(--avail-closed)',
      backgroundImage: 'var(--hatch)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '8%',
      top: 0,
      bottom: 0,
      width: '14%',
      borderRadius: 999,
      background: 'var(--avail-window)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '24%',
      top: 0,
      bottom: 0,
      width: '8%',
      background: 'transparent'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '32%',
      top: 0,
      bottom: 0,
      width: '62%',
      borderRadius: 999,
      background: 'var(--avail-window)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '94%',
      top: 0,
      bottom: 0,
      width: '6%',
      borderRadius: 999,
      background: 'var(--avail-closed)',
      backgroundImage: 'var(--hatch)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      fontSize: 11,
      lineHeight: 1.3,
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--green-600)',
      fontWeight: 600,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "calendar",
    size: 11
  }), " ", pct), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-500)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "users",
    size: 11
  }), " ", num)));
}
function GroupHeader(props) {
  return /*#__PURE__*/React.createElement(AvailGroup, props);
}
function DocRow({
  name,
  tag,
  slots,
  pct,
  num,
  pctTone = 'success'
}) {
  const colors = {
    booked: 'var(--avail-booked)'
  };
  let acc = 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '220px 1fr 70px',
      alignItems: 'center',
      columnGap: 24,
      padding: '10px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--main)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources.avatar,
    alt: "",
    style: {
      width: 28,
      height: 28,
      borderRadius: 999,
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, name), tag && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '2px 8px',
      fontSize: 10,
      borderRadius: 999,
      background: '#fff7e0',
      color: '#9a7400',
      fontWeight: 600,
      letterSpacing: '0.04em'
    }
  }, tag), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-400)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "settings",
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 26
    }
  }, [0, 8, 24, 32, 94, 100].map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      position: 'absolute',
      left: `${p}%`,
      top: -2,
      bottom: -2,
      width: 1,
      background: 'var(--gray-100)'
    }
  })), slots.map((s, i) => {
    const [type, w] = s;
    const left = acc;
    acc += w;
    if (type === 'marker') {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: `${left + w / 2}%`,
          top: '50%',
          transform: 'translate(-50%,-50%)',
          height: 22,
          padding: '0 8px',
          borderRadius: 999,
          background: '#fff',
          border: '1.5px solid var(--green-600)',
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          color: 'var(--green-600)',
          fontSize: 11,
          fontWeight: 600
        }
      }, /*#__PURE__*/React.createElement(AppIcon, {
        name: "phoneIn",
        size: 11,
        stroke: 2
      }), " Video");
    }
    if (type === 'closed') {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: `${left}%`,
          top: 4,
          bottom: 4,
          width: `${w}%`,
          borderRadius: 999,
          background: 'var(--avail-closed)',
          backgroundImage: 'var(--hatch)'
        }
      });
    }
    if (type === 'blocker') {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: `${left}%`,
          top: 4,
          bottom: 4,
          width: `${w}%`,
          borderRadius: 999,
          background: 'var(--avail-blocker)',
          color: 'var(--avail-blocker-fg)',
          fontSize: 9,
          fontWeight: 700,
          letterSpacing: '0.06em',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }
      }, "BLOCKER");
    }
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        position: 'absolute',
        left: `${left}%`,
        top: 4,
        bottom: 4,
        width: `${w}%`,
        borderRadius: 999,
        background: colors[type] || 'var(--avail-booked)'
      }
    });
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      fontSize: 11,
      lineHeight: 1.3,
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: pctTone === 'success' ? 'var(--green-600)' : pctTone === 'warn' ? 'var(--pill-warn-fg)' : 'var(--gray-500)',
      fontWeight: 600,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "calendar",
    size: 11
  }), " ", pct), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gray-500)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "users",
    size: 11
  }), " ", num)));
}
function CalendarView() {
  const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
  const days = ['Mon 21', 'Tue 22', 'Wed 23', 'Thu 24', 'Fri 25'];
  const events = [{
    day: 0,
    start: 1,
    len: 1,
    label: 'L. Weber',
    type: 'confirmed'
  }, {
    day: 0,
    start: 3,
    len: 1,
    label: 'Team huddle',
    type: 'internal'
  }, {
    day: 1,
    start: 2,
    len: 2,
    label: 'M. Schmidt · Video',
    type: 'online'
  }, {
    day: 2,
    start: 0,
    len: 1,
    label: 'J. Fischer',
    type: 'confirmed'
  }, {
    day: 2,
    start: 4,
    len: 1,
    label: 'E. Richter · New',
    type: 'pending'
  }, {
    day: 3,
    start: 5,
    len: 2,
    label: 'Clinic block',
    type: 'internal'
  }, {
    day: 4,
    start: 1,
    len: 1,
    label: 'T. Braun',
    type: 'confirmed'
  }, {
    day: 4,
    start: 6,
    len: 2,
    label: 'M. Keller · Video',
    type: 'online'
  }];
  const typeCol = {
    confirmed: {
      bg: '#e0edfe',
      bd: 'var(--button)',
      fg: 'var(--button)'
    },
    online: {
      bg: '#dcfce7',
      bd: 'var(--green-600)',
      fg: '#166534'
    },
    pending: {
      bg: 'var(--hint)',
      bd: '#d4a017',
      fg: '#8a6a00'
    },
    internal: {
      bg: 'var(--gray-100)',
      bd: 'var(--gray-400)',
      fg: 'var(--gray-700)'
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24
    }
  }, /*#__PURE__*/React.createElement(Card, {
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        border: '1px solid var(--border)',
        borderRadius: 10,
        overflow: 'hidden'
      }
    }, ['Day', 'Week', 'Month'].map((v, i) => /*#__PURE__*/React.createElement("button", {
      key: v,
      style: {
        background: i === 1 ? 'var(--second)' : '#fff',
        color: i === 1 ? 'var(--button)' : 'var(--gray-700)',
        border: 0,
        padding: '6px 14px',
        fontSize: 12,
        cursor: 'pointer',
        fontWeight: i === 1 ? 600 : 500,
        fontFamily: 'inherit'
      }
    }, v))), /*#__PURE__*/React.createElement("button", {
      style: iconBtn
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "chevronLeft",
      size: 16
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 500,
        padding: '0 6px',
        minWidth: 130,
        textAlign: 'center'
      }
    }, "April 21 \u2013 25, 2026"), /*#__PURE__*/React.createElement("button", {
      style: iconBtn
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "chevronRight",
      size: 16
    })), /*#__PURE__*/React.createElement("button", {
      style: {
        ...pbtn,
        padding: '8px 14px'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "plus",
      size: 14
    }), "\xA0New")),
    title: "Calendar"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '60px repeat(5, 1fr)',
      borderTop: '1px solid var(--border)',
      borderLeft: '1px solid var(--border)',
      borderRadius: 8,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gray-50)',
      borderRight: '1px solid var(--border)'
    }
  }), days.map(d => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      background: 'var(--gray-50)',
      padding: '8px 10px',
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--gray-700)',
      borderRight: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)'
    }
  }, d)), hours.map((h, hi) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--gray-500)',
      padding: '4px 8px',
      textAlign: 'right',
      borderRight: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      background: 'var(--gray-50)'
    }
  }, h), days.map((d, di) => {
    const ev = events.find(e => e.day === di && e.start === hi);
    return /*#__PURE__*/React.createElement("div", {
      key: di,
      style: {
        borderRight: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        height: 44,
        position: 'relative'
      }
    }, ev && (() => {
      const c = typeCol[ev.type];
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: '2px 4px',
          height: ev.len * 44 - 4,
          background: c.bg,
          borderLeft: `3px solid ${c.bd}`,
          borderRadius: 6,
          padding: '4px 8px',
          fontSize: 11,
          color: c.fg,
          fontWeight: 500,
          overflow: 'hidden'
        }
      }, ev.label);
    })());
  }))))));
}
function AiChatView() {
  const [msgs, setMsgs] = useState([{
    role: 'assistant',
    text: 'Hi Dr. Krause. How can I help with today\'s patients?'
  }, {
    role: 'user',
    text: 'Summarize Lukas Weber\'s last three visits.'
  }, {
    role: 'assistant',
    text: 'Here\'s a brief summary of Lukas Weber\'s recent visits:\n\n• Mar 12 — follow-up on hypertension; BP 138/84; continued Ramipril 5mg.\n• Feb 2 — routine check; ECG within normal limits.\n• Jan 18 — sick note (3 days) for viral infection.\n\nWant me to draft a follow-up note?'
  }]);
  const [input, setInput] = useState('');
  const send = () => {
    if (!input.trim()) return;
    setMsgs([...msgs, {
      role: 'user',
      text: input
    }, {
      role: 'assistant',
      text: 'Drafting follow-up note… I\'ll pull his last vitals and medications and prepare it in the patient chart.'
    }]);
    setInput('');
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      height: 'calc(100% - 0px)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "AI Chat",
    action: /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: 'var(--gray-500)',
        whiteSpace: 'nowrap'
      }
    }, "Context: Dr. Krause")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      minHeight: 380,
      maxHeight: 420,
      overflowY: 'auto'
    }
  }, msgs.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 10,
      flexDirection: m.role === 'user' ? 'row-reverse' : 'row'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 999,
      background: m.role === 'user' ? 'var(--gray-100)' : 'var(--second)',
      color: 'var(--button)',
      display: 'grid',
      placeItems: 'center',
      flexShrink: 0,
      fontSize: 12,
      fontWeight: 600
    }
  }, m.role === 'user' ? 'AK' : /*#__PURE__*/React.createElement(AppIcon, {
    name: "sparkles",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '70%',
      background: m.role === 'user' ? 'var(--button)' : 'var(--gray-50)',
      color: m.role === 'user' ? '#fff' : 'var(--main)',
      padding: '10px 14px',
      borderRadius: 12,
      fontSize: 13,
      lineHeight: 1.55,
      whiteSpace: 'pre-wrap'
    }
  }, m.text)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 16,
      padding: 8,
      border: '1px solid var(--input)',
      borderRadius: 12,
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: input,
    onChange: e => setInput(e.target.value),
    onKeyDown: e => e.key === 'Enter' && send(),
    placeholder: "Ask about a patient, draft a note, search records\u2026",
    style: {
      flex: 1,
      border: 0,
      outline: 0,
      fontSize: 14,
      background: 'transparent',
      fontFamily: 'inherit',
      padding: '6px 8px'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: send,
    style: {
      ...pbtn,
      padding: '8px 16px'
    }
  }, /*#__PURE__*/React.createElement(AppIcon, {
    name: "send",
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 10,
      flexWrap: 'wrap'
    }
  }, ['Summarize last visit', 'Draft sick note', 'Check lab results', 'Schedule follow-up'].map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    style: {
      background: '#fff',
      border: '1px solid var(--border)',
      borderRadius: 999,
      padding: '6px 12px',
      fontSize: 12,
      color: 'var(--gray-700)',
      cursor: 'pointer',
      fontFamily: 'inherit'
    },
    onClick: () => setInput(s)
  }, s)))));
}
function PatientsView() {
  const patients = [{
    n: 'Lukas Weber',
    id: 'P-00124',
    age: 58,
    last: 'Mar 12',
    gp: 'Dr. Krause',
    status: 'Prime'
  }, {
    n: 'Maria Schmidt',
    id: 'P-00218',
    age: 34,
    last: 'Apr 02',
    gp: 'Dr. Krause',
    status: 'Active'
  }, {
    n: 'Julian Fischer',
    id: 'P-00347',
    age: 41,
    last: 'Apr 10',
    gp: 'Dr. Hoffmann',
    status: 'Active'
  }, {
    n: 'Elena Richter',
    id: 'P-00411',
    age: 29,
    last: '—',
    gp: '—',
    status: 'New'
  }, {
    n: 'Tobias Braun',
    id: 'P-00089',
    age: 62,
    last: 'Feb 20',
    gp: 'Dr. Krause',
    status: 'Active'
  }, {
    n: 'Sarah Becker',
    id: 'P-00502',
    age: 46,
    last: 'Mar 28',
    gp: 'Dr. Krause',
    status: 'Prime'
  }];
  const badge = s => ({
    Prime: {
      bg: 'var(--prime)',
      fg: 'var(--main)'
    },
    Active: {
      bg: 'var(--gray-100)',
      fg: 'var(--gray-700)'
    },
    New: {
      bg: 'var(--second)',
      fg: 'var(--button)'
    }
  })[s];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Patients",
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 10,
        top: '50%',
        transform: 'translateY(-50%)',
        color: 'var(--gray-400)'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "search",
      size: 14
    })), /*#__PURE__*/React.createElement("input", {
      placeholder: "Search\u2026",
      style: {
        border: '1px solid var(--input)',
        borderRadius: 10,
        padding: '7px 10px 7px 32px',
        fontSize: 13,
        fontFamily: 'inherit',
        width: 220,
        outline: 0
      }
    })), /*#__PURE__*/React.createElement("button", {
      style: {
        ...pbtn,
        padding: '7px 14px'
      }
    }, /*#__PURE__*/React.createElement(AppIcon, {
      name: "plus",
      size: 14
    }), "\xA0Add patient"))
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      textAlign: 'left',
      fontSize: 11,
      color: 'var(--gray-500)',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    }
  }, /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Patient"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "ID"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Age"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Last visit"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Primary GP"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Status"))), /*#__PURE__*/React.createElement("tbody", null, patients.map(p => {
    const b = badge(p.status);
    return /*#__PURE__*/React.createElement("tr", {
      key: p.id,
      style: {
        borderTop: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 30,
        height: 30,
        borderRadius: 999,
        background: 'var(--gray-100)',
        color: 'var(--button)',
        display: 'grid',
        placeItems: 'center',
        fontSize: 11,
        fontWeight: 600
      }
    }, p.n.split(' ').map(x => x[0]).join('')), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 500,
        color: 'var(--main)'
      }
    }, p.n))), /*#__PURE__*/React.createElement("td", {
      style: {
        ...td,
        fontFamily: 'ui-monospace, monospace',
        color: 'var(--gray-500)'
      }
    }, p.id), /*#__PURE__*/React.createElement("td", {
      style: td
    }, p.age), /*#__PURE__*/React.createElement("td", {
      style: td
    }, p.last), /*#__PURE__*/React.createElement("td", {
      style: td
    }, p.gp), /*#__PURE__*/React.createElement("td", {
      style: td
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 500,
        color: b.fg,
        background: b.bg,
        padding: '2px 10px',
        borderRadius: 6
      }
    }, p.status)));
  })))));
}
const th = {
  padding: '10px 8px',
  fontWeight: 600
};
const td = {
  padding: '12px 8px',
  color: 'var(--gray-700)'
};
Object.assign(window, {
  AppIcon,
  Sidebar,
  Topbar,
  DashboardView,
  CalendarView,
  AiChatView,
  PatientsView,
  pbtn,
  Card,
  StatusPill,
  MoreLink,
  AnzeigenLink,
  Segmented,
  GroupHeader,
  DocRow
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/standalone-components.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/components.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState,
  useEffect
} = React;

/* ============ tokens (mirror colors_and_type.css) ============ */
const INK = '#1f2937',
  INK2 = '#4b5563',
  INK9 = '#111827',
  NAVY = '#1c3660';
const BLUE = '#2563eb',
  BLUE7 = '#1d4ed8',
  BLUE50 = '#eff6ff',
  BLUE100 = '#dbeafe',
  BLUE200 = '#bfdbfe';
const SHADOW_LANDING = '0px 4px 3px rgba(0,0,0,0.09)';
const SHADOW_REST = '0 1px 2px rgba(16,24,40,.05), 0 4px 12px rgba(16,24,40,.05)';
const SHADOW_HERO = '0 1px 2px rgba(16,24,40,.05), 0 12px 28px rgba(16,24,40,.06)';
const WASH_HERO = 'linear-gradient(to bottom, #eff6ff, #ffffff)';
const WASH_MEDICAL = 'linear-gradient(135deg, #eef4ff 0%, #f0fdf4 100%)';
function Icon({
  name,
  size = 16,
  stroke = 1.5,
  style
}) {
  const paths = {
    arrowRight: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M5 12h14"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 5l7 7-7 7"
    })),
    arrowUpRight: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M7 17L17 7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M7 7h10v10"
    })),
    star: /*#__PURE__*/React.createElement("polygon", {
      points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
    }),
    plus: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M12 5v14"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M5 12h14"
    })),
    minus: /*#__PURE__*/React.createElement("path", {
      d: "M5 12h14"
    }),
    check: /*#__PURE__*/React.createElement("path", {
      d: "M20 6L9 17l-5-5"
    }),
    x: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M18 6L6 18"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M6 6l12 12"
    })),
    ban: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M4.9 4.9l14.2 14.2"
    })),
    chevronLeft: /*#__PURE__*/React.createElement("path", {
      d: "M15 18l-6-6 6-6"
    }),
    chevronRight: /*#__PURE__*/React.createElement("path", {
      d: "M9 18l6-6-6-6"
    }),
    chevronDown: /*#__PURE__*/React.createElement("path", {
      d: "M6 9l6 6 6-6"
    }),
    calendar: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "4",
      width: "18",
      height: "18",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 2v4M8 2v4M3 10h18"
    })),
    clock: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 6v6l4 2"
    })),
    mapPin: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "10",
      r: "3"
    })),
    video: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
      points: "23 7 16 12 23 17 23 7"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "1",
      y: "5",
      width: "15",
      height: "14",
      rx: "2"
    })),
    users: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "7",
      r: "4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
    })),
    fileText: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14 2v6h6M16 13H8M16 17H8M10 9H8"
    })),
    settings: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z"
    })),
    user: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "7",
      r: "4"
    })),
    globe: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M2 12h20M12 2a15 15 0 010 20 15 15 0 010-20"
    })),
    download: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M7 10l5 5 5-5M12 15V3"
    }))
  };
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      display: 'inline-block',
      verticalAlign: 'middle',
      flexShrink: 0,
      ...style
    }
  }, paths[name]);
}
function GomLogo({
  height = 26,
  white = false
}) {
  return /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-gomedicus.svg",
    alt: "GoMedicus",
    style: {
      height,
      width: 'auto',
      display: 'block',
      filter: white ? 'brightness(0) invert(1)' : 'none'
    }
  });
}

/* ============ shared type helpers ============ */
function Eyebrow({
  color = INK,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, color !== INK && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 999,
      background: color
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.6px',
      color
    }
  }, children));
}
function SectionHeading({
  children,
  em,
  white
}) {
  return /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(28px, 4vw, 36px)',
      fontWeight: 300,
      lineHeight: 1.1,
      color: white ? '#fff' : INK,
      margin: 0
    }
  }, children, em && /*#__PURE__*/React.createElement(React.Fragment, null, " ", /*#__PURE__*/React.createElement("em", {
    style: {
      fontWeight: 600
    }
  }, em)));
}
function ArrowLink({
  children,
  color = BLUE,
  size = 16
}) {
  const [hover, setHover] = useState(false);
  return /*#__PURE__*/React.createElement("button", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      background: 'transparent',
      border: 0,
      cursor: 'pointer',
      padding: 0,
      opacity: hover ? .8 : 1,
      transform: hover ? 'translateX(4px)' : 'none',
      transition: 'all .15s ease'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 10,
    style: {
      color
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: size,
      fontWeight: 500,
      color: INK,
      lineHeight: 1.4
    }
  }, children));
}

/* ============ HEADER (fixed, transparent → blur on scroll) ============ */
function WebHeader({
  loggedIn,
  onLogin,
  onBook,
  onLogo,
  scrollEl
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const el = scrollEl?.current || window;
    const read = () => setScrolled((scrollEl?.current ? scrollEl.current.scrollTop : window.scrollY) > 20);
    el.addEventListener('scroll', read);
    read();
    return () => el.removeEventListener('scroll', read);
  }, [scrollEl]);
  const outlineBtn = {
    padding: '6px 16px',
    fontSize: 14,
    fontWeight: 600,
    color: INK,
    border: `1px solid ${INK}`,
    borderRadius: 8,
    background: 'transparent',
    cursor: 'pointer',
    transition: 'background .15s ease'
  };
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      transition: 'all .3s ease',
      background: scrolled ? 'rgba(255,255,255,.9)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      boxShadow: scrolled ? '0 1px 2px rgba(0,0,0,.05)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      maxWidth: 1280,
      margin: '0 auto',
      padding: '24px 48px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onLogo,
    style: {
      background: 'transparent',
      border: 0,
      cursor: 'pointer',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(GomLogo, {
    height: 30
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, loggedIn ? /*#__PURE__*/React.createElement("button", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'linear-gradient(to bottom right, #fde68a, #fb923c)',
      color: '#7c2d12',
      fontSize: 14,
      fontWeight: 600
    }
  }, "JD") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    onClick: onLogin,
    style: {
      padding: '6px 16px',
      fontSize: 14,
      fontWeight: 600,
      color: INK,
      background: 'transparent',
      border: 0,
      cursor: 'pointer'
    }
  }, "Login"), /*#__PURE__*/React.createElement("button", {
    onClick: onBook,
    style: outlineBtn,
    onMouseEnter: e => e.currentTarget.style.background = '#f9fafb',
    onMouseLeave: e => e.currentTarget.style.background = 'transparent'
  }, "Termin buchen")))));
}

/* ============ WELCOME BANNER (logged-in patient, sits inside hero) ============ */
function WelcomeBanner({
  name = 'Jonathan',
  onDismiss
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 720,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      border: '1px solid rgba(219,234,254,.6)',
      borderRadius: 16,
      padding: '12px 16px',
      background: WASH_MEDICAL,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 999,
      background: 'linear-gradient(to bottom right, #fde68a, #fb923c)',
      color: '#7c2d12',
      display: 'grid',
      placeItems: 'center',
      fontSize: 12,
      fontWeight: 600,
      flexShrink: 0
    }
  }, "JD"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: '#374151',
      flex: 1
    }
  }, "Willkommen zur\xFCck, ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: INK9
    }
  }, name), ". Dein n\xE4chster Termin ist am ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: INK9
    }
  }, "Di, 14. Juli, 09:30"), ". ", /*#__PURE__*/React.createElement("a", {
    style: {
      fontWeight: 500,
      color: BLUE,
      cursor: 'pointer'
    }
  }, "Termine ansehen")), /*#__PURE__*/React.createElement("button", {
    onClick: onDismiss,
    style: {
      background: 'transparent',
      border: 0,
      cursor: 'pointer',
      color: '#9ca3af',
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 16
  })));
}

/* ============ HERO ============ */
function Hero({
  onCta,
  loggedIn
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      width: '100%',
      overflow: 'hidden',
      background: WASH_HERO
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 32,
      padding: '128px 48px 96px',
      maxWidth: 1280,
      margin: '0 auto',
      textAlign: 'center'
    }
  }, loggedIn && /*#__PURE__*/React.createElement(WelcomeBanner, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'center',
      maxWidth: 768
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'clamp(40px, 6vw, 72px)',
      fontWeight: 400,
      lineHeight: 1.1,
      letterSpacing: '-0.025em',
      color: INK,
      margin: 0,
      textWrap: 'balance'
    }
  }, "Dein moderner Arzt \u2014 digital und vor Ort."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(16px, 1.5vw, 18px)',
      fontWeight: 500,
      lineHeight: 1.6,
      color: INK2,
      margin: '8px 0 0'
    }
  }, "GoMedicus bietet erstklassige medizinische Versorgung in deiner Region \u2013 vor Ort und per Online-Sprechstunde.")), /*#__PURE__*/React.createElement("button", {
    onClick: onCta,
    className: "group",
    style: {
      background: BLUE,
      border: `1px solid ${BLUE7}`,
      borderRadius: 12,
      width: '100%',
      maxWidth: 320,
      height: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      boxShadow: '0 4px 6px -1px rgba(0,0,0,.1)',
      cursor: 'pointer',
      transition: 'background .15s ease'
    },
    onMouseEnter: e => {
      e.currentTarget.style.background = BLUE7;
      e.currentTarget.querySelector('svg').style.transform = 'translateX(4px)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.background = BLUE;
      e.currentTarget.querySelector('svg').style.transform = 'none';
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: '#fff',
      fontSize: 14
    }
  }, "Jetzt Termin buchen"), /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 13,
    style: {
      color: '#fff',
      transition: 'transform .15s ease'
    }
  }))));
}

/* ============ SERVICES GRID (image-left cards) ============ */
function ServicesGrid({
  onPick
}) {
  const services = [{
    title: 'Hausarzt',
    sub: 'Allgemeinmedizin & Vorsorge',
    img: '../../assets/doctors.webp'
  }, {
    title: 'Videosprechstunde',
    sub: 'Ärztliche Beratung von zu Hause',
    img: '../../assets/referral-doctor.webp'
  }, {
    title: 'Rezept & Überweisung',
    sub: 'Digital anfragen, schnell erhalten',
    img: '../../assets/referral-patient.webp'
  }, {
    title: 'Krankschreibung',
    sub: 'Digitale AU in Minuten',
    img: '../../assets/patient.png'
  }, {
    title: 'Chronische Versorgung',
    sub: 'Langfristig gut betreut',
    img: '../../assets/nursing-home.png'
  }, {
    title: 'Neuer Patient werden',
    sub: 'Praxis in deiner Nähe finden',
    img: '../../assets/placeholder-image.png'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '48px',
      maxWidth: 1280,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: 16
    }
  }, services.map(s => /*#__PURE__*/React.createElement("button", {
    key: s.title,
    onClick: onPick,
    style: {
      display: 'flex',
      alignItems: 'stretch',
      borderRadius: 12,
      boxShadow: SHADOW_LANDING,
      overflow: 'hidden',
      background: '#fff',
      border: 0,
      cursor: 'pointer',
      textAlign: 'left',
      padding: 0,
      transition: 'box-shadow .2s ease'
    },
    onMouseEnter: e => {
      e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)';
      e.currentTarget.querySelector('.gg-arrow').style.transform = 'translateX(4px)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.boxShadow = SHADOW_LANDING;
      e.currentTarget.querySelector('.gg-arrow').style.transform = 'none';
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 120,
      height: 120,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: s.img,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'top'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      height: 120,
      padding: '0 16px',
      justifyContent: 'space-between',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      lineHeight: 1.4,
      color: INK
    }
  }, s.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: INK2,
      lineHeight: 1.3
    }
  }, s.sub)), /*#__PURE__*/React.createElement("span", {
    className: "gg-arrow",
    style: {
      transition: 'transform .15s ease',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 14,
    stroke: 2,
    style: {
      color: BLUE
    }
  })))))));
}

/* ============ SERVICE TILE BAND (alternating rows, per-service accent color) ============ */
function ServiceTileBand({
  eyebrow,
  color,
  title,
  em,
  desc,
  links,
  img,
  reverse,
  onPick
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'linear-gradient(to bottom, #ffffff 54%, rgba(243,244,246,0.72))',
      padding: '96px 48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      display: 'flex',
      flexDirection: reverse ? 'row-reverse' : 'row',
      gap: 64,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 400,
      width: '50%',
      position: 'relative',
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: '0 1px 2px rgba(0,0,0,.05)',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: img,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'top'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      width: '50%',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: color
  }, eyebrow), /*#__PURE__*/React.createElement(SectionHeading, {
    em: em
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      fontWeight: 500,
      color: INK,
      lineHeight: 1.4,
      margin: 0,
      opacity: .9
    }
  }, desc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      padding: '8px 0'
    }
  }, links.map(l => /*#__PURE__*/React.createElement(ArrowLink, {
    key: l,
    color: color
  }, l))))));
}

/* ============ DOCTORS SECTION (gray band + cards) ============ */
function DoctorsSection() {
  const docs = [{
    name: 'Dr. med. Anna Krause',
    spec: 'Allgemeinmedizin',
    img: '../../assets/referral-doctor.webp'
  }, {
    name: 'Dr. med. Markus Hoffmann',
    spec: 'Kardiologie',
    img: '../../assets/user-placeholder.webp'
  }, {
    name: 'Dr. med. Sarah Becker',
    spec: 'Dermatologie',
    img: '../../assets/referral-patient.webp'
  }, {
    name: 'Dr. med. Leon Wagner',
    spec: 'Pädiatrie',
    img: '../../assets/user-placeholder.webp'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      width: '100%',
      background: '#f3f4f6',
      padding: '80px 48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 64,
      alignItems: 'flex-start',
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 300,
      width: '50%',
      borderRadius: 12,
      overflow: 'hidden',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/doctors.webp",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'top'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      paddingTop: 16
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Unser \xC4rzteteam"), /*#__PURE__*/React.createElement(SectionHeading, {
    em: "vertrauen"
  }, "Ein \xC4rzteteam, dem du"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      fontWeight: 500,
      color: NAVY,
      lineHeight: 1.6,
      margin: 0
    }
  }, "Erfahrene Fach\xE4rztinnen und Fach\xE4rzte, die dich digital und vor Ort begleiten \u2014 mit Zeit f\xFCr deine Anliegen."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16
    }
  }, docs.map(d => /*#__PURE__*/React.createElement("div", {
    key: d.name,
    style: {
      display: 'flex',
      flexDirection: 'column',
      borderRadius: 12,
      border: `1px solid ${BLUE100}`,
      overflow: 'hidden',
      background: '#fff',
      boxShadow: '0 1px 2px rgba(0,0,0,.05)',
      transition: 'box-shadow .2s ease'
    },
    onMouseEnter: e => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,.1)',
    onMouseLeave: e => e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,.05)'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '1/1',
      width: '100%',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: d.img,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'top'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: 96,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 500,
      color: NAVY,
      lineHeight: 1.2
    }
  }, d.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: '#4285f4',
      lineHeight: 1,
      marginTop: 8
    }
  }, d.spec)))))));
}

/* ============ BLUE CTA BAND ============ */
function BlueCta({
  onCta
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '24px 48px',
      maxWidth: 1280,
      margin: '0 auto',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: BLUE,
      border: '1px solid #60a5fa',
      borderRadius: 12,
      boxShadow: SHADOW_LANDING,
      padding: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 32,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.6px'
    }
  }, "Bereit?"), /*#__PURE__*/React.createElement(SectionHeading, {
    white: true,
    em: "Minuten."
  }, "Dein Termin in wenigen"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      fontWeight: 500,
      lineHeight: 1.4,
      opacity: .9,
      margin: 0
    }
  }, "Buche online \u2014 vor Ort oder per Video. Ohne Wartezeit am Telefon.")), /*#__PURE__*/React.createElement("button", {
    onClick: onCta,
    style: {
      border: '1px solid #fff',
      background: 'transparent',
      borderRadius: 12,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      padding: '12px 24px',
      cursor: 'pointer',
      flexShrink: 0,
      transition: 'background .15s ease'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'rgba(255,255,255,.1)',
    onMouseLeave: e => e.currentTarget.style.background = 'transparent'
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: '#fff',
      fontSize: 14,
      whiteSpace: 'nowrap'
    }
  }, "Jetzt Termin buchen"), /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 13,
    style: {
      color: '#fff'
    }
  }))));
}

/* ============ FAQ ============ */
function Faq() {
  const [open, setOpen] = useState(0);
  const items = [{
    q: 'Wie buche ich einen Termin?',
    a: 'Wähle einen Service, den passenden Zeitpunkt und bestätige deine Daten — alles online in unter zwei Minuten.'
  }, {
    q: 'Übernimmt meine Krankenkasse die Kosten?',
    a: 'GoMedicus rechnet direkt mit den gesetzlichen Krankenkassen ab. Privatversicherte erhalten eine Rechnung zur Einreichung.'
  }, {
    q: 'Wie funktioniert die Videosprechstunde?',
    a: 'Du erhältst vor dem Termin einen Link per E-Mail. Ein Klick genügt — keine App-Installation nötig.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: '#fff',
      padding: '96px 48px',
      maxWidth: 896,
      margin: '0 auto',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 32,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "FAQ"), /*#__PURE__*/React.createElement(SectionHeading, {
    em: "Fragen."
  }, "H\xE4ufige")), items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.q,
    style: {
      borderBottom: i < items.length - 1 ? '1px solid #E5E7EB' : 'none'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(open === i ? -1 : i),
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'flex-start',
      gap: 24,
      padding: '24px 0',
      textAlign: 'left',
      background: 'transparent',
      border: 0,
      cursor: 'pointer',
      transition: 'background .15s ease'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 2,
      color: INK
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: open === i ? 'minus' : 'plus',
    size: 15
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 500,
      lineHeight: 1.4,
      color: open === i ? NAVY : INK
    }
  }, it.q)), open === i && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      fontWeight: 400,
      lineHeight: 1.4,
      color: INK,
      margin: '0 0 24px 48px'
    }
  }, it.a))));
}

/* ============ FOOTER (charcoal) ============ */
function FooterDark() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: '#393939',
      color: '#fff',
      padding: '48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      display: 'flex',
      gap: 48,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 32,
      letterSpacing: '-0.64px',
      lineHeight: 1
    }
  }, "GoMedicus"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.5,
      color: 'rgba(255,255,255,.9)',
      margin: 0,
      maxWidth: 360
    }
  }, "Dein moderner Arzt \u2014 digital und vor Ort.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 32,
      fontSize: 14,
      color: 'rgba(255,255,255,.9)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    style: {
      cursor: 'pointer'
    }
  }, "Impressum"), /*#__PURE__*/React.createElement("a", {
    style: {
      cursor: 'pointer'
    }
  }, "Datenschutz"), /*#__PURE__*/React.createElement("a", {
    style: {
      cursor: 'pointer'
    }
  }, "AGB"), /*#__PURE__*/React.createElement("a", {
    style: {
      cursor: 'pointer'
    }
  }, "Kontakt"))));
}

/* ============ PATIENT PORTAL ============ */
function SubpageHead({
  title,
  sub,
  crumb,
  action
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 16,
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, crumb && /*#__PURE__*/React.createElement("nav", {
    style: {
      fontSize: 13,
      color: '#6b7280',
      marginBottom: 12
    }
  }, crumb), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'clamp(28px, 3vw, 38px)',
      fontWeight: 500,
      letterSpacing: '-0.025em',
      lineHeight: 1,
      color: INK9,
      margin: 0
    }
  }, title), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: '#6b7280',
      margin: '10px 0 0'
    }
  }, sub)), action);
}
function StatusPill({
  tone = 'info',
  icon,
  children
}) {
  const tones = {
    info: {
      bg: BLUE50,
      fg: BLUE,
      bd: BLUE200
    },
    neutral: {
      bg: '#f3f4f6',
      fg: INK2,
      bd: '#e5e7eb'
    },
    danger: {
      bg: '#fef2f2',
      fg: '#dc2626',
      bd: '#fecaca'
    },
    success: {
      bg: '#ecfdf5',
      fg: '#059669',
      bd: '#a7f3d0'
    },
    warn: {
      bg: '#fffbeb',
      fg: '#b45309',
      bd: '#fcd34d'
    }
  };
  const t = tones[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 11.5,
      fontWeight: 600,
      borderRadius: 999,
      padding: '3px 9px',
      background: t.bg,
      color: t.fg,
      border: `1px solid ${t.bd}`,
      whiteSpace: 'nowrap',
      lineHeight: 1.6
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 12
  }), children);
}
function PillButton({
  children,
  onClick,
  small
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      borderRadius: 999,
      background: BLUE,
      color: '#fff',
      fontSize: small ? 13 : 14,
      fontWeight: small ? 500 : 600,
      padding: small ? '8px 16px' : '10px 20px',
      border: 0,
      cursor: 'pointer',
      transition: 'background .15s ease'
    },
    onMouseEnter: e => e.currentTarget.style.background = '#1d4ed8',
    onMouseLeave: e => e.currentTarget.style.background = BLUE
  }, children);
}
function NextApptHero({
  cancelled
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20,
      border: '1px solid #f3f4f6',
      boxShadow: SHADOW_HERO,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 24px',
      borderBottom: '1px solid #f3f4f6',
      background: cancelled ? 'linear-gradient(135deg,#fef2f2 0%,#f9fafb 100%)' : 'linear-gradient(135deg,#eff6ff 0%,#f0fdf4 100%)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
      color: INK2
    }
  }, "N\xE4chster Termin"), cancelled ? /*#__PURE__*/React.createElement(StatusPill, {
    tone: "danger",
    icon: "ban"
  }, "Abgesagt") : /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: '#fff',
      color: '#374151',
      fontSize: 12,
      fontWeight: 500,
      padding: '5px 12px',
      borderRadius: 999,
      boxShadow: '0 1px 3px rgba(16,24,40,.08)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: 999,
      background: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(66,133,244,.22)'
    }
  }), "In 2 Tagen")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '28px 32px',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: 32,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 32,
      fontWeight: 500,
      letterSpacing: '-0.02em',
      lineHeight: 1.1,
      color: INK9,
      margin: '0 0 8px'
    }
  }, "Allgemeine Sprechstunde"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      fontSize: 14,
      color: INK2,
      marginBottom: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar",
    size: 14
  }), "Di, 14. Juli 2026"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 14
  }), "09:30 \u2013 10:00"), /*#__PURE__*/React.createElement(StatusPill, {
    tone: "info",
    icon: "video"
  }, "Videosprechstunde")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 999,
      background: 'linear-gradient(to bottom right, #dbeafe, #bfdbfe)',
      display: 'grid',
      placeItems: 'center',
      color: '#1d4ed8',
      fontSize: 12,
      fontWeight: 700
    }
  }, "AK"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: INK9
    }
  }, "Dr. med. Anna Krause"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#6b7280'
    }
  }, "Allgemeinmedizin"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(PillButton, null, /*#__PURE__*/React.createElement(Icon, {
    name: "video",
    size: 14
  }), "Teilnehmen"), /*#__PURE__*/React.createElement("a", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: BLUE,
      cursor: 'pointer'
    }
  }, "Verschieben"), /*#__PURE__*/React.createElement("a", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: '#ef4444',
      cursor: 'pointer'
    }
  }, "Absagen"))), /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid #e5e7eb',
      borderRadius: 14,
      padding: 20,
      minWidth: 240
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      color: '#9ca3af',
      marginBottom: 12
    }
  }, "Vor deinem Termin"), ['Versichertenkarte bereithalten', 'Medikamentenliste prüfen', 'Ruhigen Ort suchen'].map(x => /*#__PURE__*/React.createElement("label", {
    key: x,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 13,
      color: '#374151',
      padding: '6px 0',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      borderRadius: 4,
      border: '1px solid #d1d5db',
      flexShrink: 0
    }
  }), x)))));
}
function UpcomingRow({
  day,
  month,
  title,
  time,
  virtual
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 14,
      border: '1px solid #f3f4f6',
      padding: '16px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: BLUE50,
      borderRadius: 12,
      padding: '10px 0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: 56,
      minHeight: 64,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      color: INK9,
      letterSpacing: '-0.02em',
      lineHeight: 1
    }
  }, day), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10.5,
      fontWeight: 600,
      color: BLUE,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      marginTop: 5
    }
  }, month)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: INK9
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#6b7280',
      marginTop: 2
    }
  }, time, " \xB7 Dr. med. Anna Krause")), /*#__PURE__*/React.createElement(StatusPill, {
    tone: virtual ? 'info' : 'neutral',
    icon: virtual ? 'video' : 'mapPin'
  }, virtual ? 'Virtuell' : 'Vor Ort'), /*#__PURE__*/React.createElement(Icon, {
    name: "chevronRight",
    size: 16,
    style: {
      color: '#9ca3af'
    }
  }));
}
function SettingsCard() {
  const rows = [['Name', 'Jonathan Davis'], ['E-Mail', 'jonathan.davis@example.com'], ['Telefon', '+49 151 2345 6789'], ['Krankenkasse', 'TK — Techniker Krankenkasse']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20,
      boxShadow: SHADOW_REST,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '16px 24px',
      borderBottom: '1px solid #f3f4f6'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "user",
    size: 16,
    style: {
      color: '#9ca3af'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: INK9
    }
  }, "Pers\xF6nliche Daten"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: '#6b7280',
      marginTop: 2
    }
  }, "Deine Stammdaten f\xFCr Termine und Abrechnung"))), /*#__PURE__*/React.createElement("div", null, rows.map(([label, value], i) => /*#__PURE__*/React.createElement("div", {
    key: label,
    style: {
      display: 'flex',
      alignItems: 'center',
      padding: '16px 24px',
      borderTop: i ? '1px solid #f3f4f6' : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 176,
      flexShrink: 0,
      fontSize: 14,
      color: '#6b7280'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: '#334155'
    }
  }, value)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      padding: '12px 24px',
      background: '#f9fafb',
      borderTop: '1px solid #f3f4f6'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 14,
      color: '#6b7280',
      background: 'transparent',
      border: 0,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "settings",
    size: 14
  }), "Bearbeiten")));
}
function CareTeamCard({
  main
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 16,
      border: main ? `1px solid ${BLUE200}` : '1px solid #f3f4f6',
      boxShadow: main ? '0 0 0 2px rgba(59,130,246,.15)' : SHADOW_REST,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      width: 280
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: '4/3',
      background: '#f3f4f6',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/referral-doctor.webp",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'top'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 12,
      left: 12,
      background: 'rgba(255,255,255,.9)',
      backdropFilter: 'blur(4px)',
      borderRadius: 999,
      padding: '4px 12px',
      fontSize: 12,
      fontWeight: 500,
      color: '#1f2937'
    }
  }, "Allgemeinmedizin")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: INK9
    }
  }, "Dr. med. Anna Krause")), main && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      borderRadius: 999,
      background: BLUE50,
      padding: '2px 8px',
      fontSize: 10,
      fontWeight: 600,
      color: BLUE,
      border: `1px solid ${BLUE100}`,
      marginTop: 6
    }
  }, "Haus\xE4rztin")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid #f3f4f6',
      paddingTop: 12,
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, ['Vorsorge', 'Impfungen'].map(c => /*#__PURE__*/React.createElement("span", {
    key: c,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      borderRadius: 999,
      border: '1px solid #e5e7eb',
      background: '#f9fafb',
      padding: '4px 10px',
      fontSize: 12,
      color: '#374151'
    }
  }, c))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      width: '100%',
      borderRadius: 999,
      background: BLUE,
      color: '#fff',
      fontSize: 14,
      fontWeight: 500,
      padding: '10px 0',
      border: 0,
      cursor: 'pointer',
      transition: 'background .15s ease'
    },
    onMouseEnter: e => e.currentTarget.style.background = '#1d4ed8',
    onMouseLeave: e => e.currentTarget.style.background = BLUE
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar",
    size: 14
  }), "Termin buchen"))));
}
function Segmented({
  options,
  active,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      width: 'fit-content',
      alignItems: 'center',
      background: '#f3f4f6',
      borderRadius: 999,
      padding: 4,
      gap: 2
    }
  }, options.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.label,
    onClick: () => onChange?.(o.label),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      padding: '6px 16px',
      borderRadius: 999,
      fontSize: 14,
      fontWeight: 500,
      border: 0,
      cursor: 'pointer',
      background: active === o.label ? '#fff' : 'transparent',
      color: active === o.label ? INK9 : '#6b7280',
      boxShadow: active === o.label ? '0 1px 2px rgba(16,24,40,.08)' : 'none'
    }
  }, o.label, o.count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      borderRadius: 999,
      padding: '1px 7px',
      background: active === o.label ? BLUE50 : '#e5e7eb',
      color: active === o.label ? BLUE : '#374151'
    }
  }, o.count))));
}

/* ============ BOOKING FLOW ============ */
function BookingStepper({
  current = 2
}) {
  const steps = ['Termin', 'Persönliche Daten', 'Anliegen', 'Anamnese', 'Zusammenfassung', 'Bestätigung'];
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      width: 175,
      flexShrink: 0
    }
  }, steps.map((s, i) => {
    const done = i < current,
      active = i === current;
    return /*#__PURE__*/React.createElement("button", {
      key: s,
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'left',
        padding: '16px 0 16px 12px',
        background: 'transparent',
        cursor: done ? 'pointer' : 'default',
        border: 0,
        borderLeft: `3px solid ${active ? BLUE : done ? '#4b5563' : '#e5e7eb'}`,
        fontSize: 14,
        fontWeight: 600,
        lineHeight: 1.25,
        color: active ? BLUE : done ? '#4b5563' : '#d1d5db'
      }
    }, s, done && /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 14,
      stroke: 2.5,
      style: {
        marginLeft: 8
      }
    }));
  }));
}
function DateTab({
  label,
  sub,
  selected,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      height: 40,
      minWidth: 112,
      borderRadius: 12,
      fontSize: 14,
      fontWeight: 500,
      padding: '0 16px',
      cursor: 'pointer',
      transition: 'all .15s ease',
      whiteSpace: 'nowrap',
      background: selected ? BLUE50 : '#fff',
      color: selected ? BLUE : '#1f2937',
      border: `1px solid ${selected ? BLUE200 : '#9ca3af'}`
    }
  }, label, sub && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      opacity: .7
    }
  }, " ", sub));
}
function TimeSlot({
  time,
  selected,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      minWidth: 144,
      padding: '10px 0',
      borderRadius: 12,
      fontSize: 14,
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'all .15s ease',
      background: selected ? BLUE50 : '#fff',
      color: selected ? BLUE : '#1f2937',
      border: `1px solid ${selected ? BLUE200 : '#d1d5db'}`
    }
  }, time);
}
function BookingView() {
  const [date, setDate] = useState('Heute');
  const [slot, setSlot] = useState('09:30');
  const dates = [{
    label: 'Heute'
  }, {
    label: 'Mo',
    sub: '13.07.'
  }, {
    label: 'Di',
    sub: '14.07.'
  }, {
    label: 'Mi',
    sub: '15.07.'
  }];
  const slots = ['08:00', '08:30', '09:00', '09:30', '10:00', '11:30'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 32,
      alignItems: 'flex-start',
      maxWidth: 896,
      margin: '56px auto 0',
      padding: '0 48px'
    }
  }, /*#__PURE__*/React.createElement(BookingStepper, {
    current: 0
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(24px, 2.5vw, 30px)',
      fontWeight: 400,
      color: '#1f2937',
      lineHeight: 1.25,
      margin: '0 0 4px'
    }
  }, "Wann passt es dir?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: '#6b7280',
      margin: '0 0 24px'
    }
  }, "W\xE4hle Datum und Uhrzeit f\xFCr deine allgemeine Sprechstunde."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 20,
      flexWrap: 'wrap'
    }
  }, dates.map(d => /*#__PURE__*/React.createElement(DateTab, _extends({
    key: d.label
  }, d, {
    selected: date === d.label,
    onClick: () => setDate(d.label)
  }))), /*#__PURE__*/React.createElement("button", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 14,
      color: BLUE,
      background: 'transparent',
      border: 0,
      cursor: 'pointer',
      padding: '0 8px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar",
    size: 14
  }), "Datum w\xE4hlen")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 10,
      marginBottom: 24
    }
  }, slots.map(t => /*#__PURE__*/React.createElement(TimeSlot, {
    key: t,
    time: t,
    selected: slot === t,
    onClick: () => setSlot(t)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#f9fafb',
      border: '1px solid #e5e7eb',
      borderRadius: 12,
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      color: '#6b7280'
    }
  }, "Deine Auswahl"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      fontSize: 14,
      color: '#374151'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar",
    size: 14
  }), date === 'Heute' ? 'Heute, 9. Juli' : `${date}.`), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 14
  }), slot), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 12,
      fontWeight: 600,
      color: '#b45309',
      background: '#fffbeb',
      border: '1px solid #fcd34d',
      borderRadius: 999,
      padding: '3px 10px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 12
  }), "Reserviert f\xFCr 09:42"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      height: 50,
      padding: '0 40px',
      borderRadius: 12,
      background: BLUE,
      border: `1px solid ${BLUE7}`,
      color: '#fff',
      fontSize: 14,
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'background .15s ease'
    },
    onMouseEnter: e => e.currentTarget.style.background = '#1e40af',
    onMouseLeave: e => e.currentTarget.style.background = BLUE
  }, "Weiter"))));
}
function PortalView() {
  const [tab, setTab] = useState('Kommende');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '112px 48px 80px',
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(SubpageHead, {
    title: "Deine Termine",
    sub: "Verwalte kommende und vergangene Termine.",
    crumb: /*#__PURE__*/React.createElement("span", null, "Start ", /*#__PURE__*/React.createElement("span", {
      style: {
        margin: '0 6px'
      }
    }, "/"), " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: BLUE
      }
    }, "Termine")),
    action: /*#__PURE__*/React.createElement(PillButton, {
      small: true
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 14
    }), "Termin buchen")
  }), /*#__PURE__*/React.createElement(NextApptHero, null), /*#__PURE__*/React.createElement(Segmented, {
    options: [{
      label: 'Kommende',
      count: 2
    }, {
      label: 'Vergangene',
      count: 8
    }],
    active: tab,
    onChange: setTab
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(UpcomingRow, {
    day: "14",
    month: "Jul",
    title: "Allgemeine Sprechstunde",
    time: "09:30 \u2013 10:00",
    virtual: true
  }), /*#__PURE__*/React.createElement(UpcomingRow, {
    day: "28",
    month: "Jul",
    title: "Hautkrebs-Screening",
    time: "14:15 \u2013 14:45"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 24,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(SettingsCard, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(CareTeamCard, {
    main: true
  }))));
}
Object.assign(window, {
  Icon,
  GomLogo,
  Eyebrow,
  SectionHeading,
  ArrowLink,
  WebHeader,
  WelcomeBanner,
  Hero,
  ServicesGrid,
  ServiceTileBand,
  DoctorsSection,
  BlueCta,
  Faq,
  FooterDark,
  SubpageHead,
  StatusPill,
  PillButton,
  NextApptHero,
  UpcomingRow,
  SettingsCard,
  CareTeamCard,
  Segmented,
  BookingStepper,
  DateTab,
  TimeSlot,
  BookingView,
  PortalView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/components.jsx", error: String((e && e.message) || e) }); }

})();
