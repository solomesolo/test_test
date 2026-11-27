# GoMedicus Health Marketplace (local)

Click-through prototype turned into a small working app. No install needed: Python 3 standard library only.

## Run

    python3 server.py        # → http://localhost:3001

Demo account: `lena.hoffmann@example.de` / `demo-password` (or register a new one in the order flow).

## What works

- Browse, search and filter partners
- Partner storefront per company (`#/partner/<id>`): product grid with badges, product count and price sort
- Product pages (`#/partner/<id>/product/<svc>`) with reviews, then "More from…", "Similar products" and "Similar companies" rows (ranking: `RELATED` in data/partners.json)
- 4-step order flow: service → sign in / register → data-sharing consent → pay (mock payment)
- Accounts with hashed passwords and cookie sessions
- After payment you land on the connected service in your account (`#/account/service/<id>`): order details, status timeline, and every data item that will sync (with its own on/off switch). "Simulate first sync (demo)" fills in sample results
- Orders and connections are saved; "My health services" lets you change sharing toggles or revoke/reconnect
- "What your GP sees" view built from what you share
- URLs per page (`#/partner/glucopath`, `#/account`, ...), so reload and back button work

## AI assistant

The "Ask AI" button (bottom right, in the header, and in the search bar) opens a shopping assistant. It suggests products from the catalogue, explains data sharing, and answers possible emergencies with a 112 notice instead of product suggestions.

- **Built-in mode (default):** matches your words against the catalogue. Works offline, no setup.
- **Claude mode:** used automatically when the `anthropic` Python package is installed and an API key is available. The SDK 1.x needs Python 3.10+.

      pip install anthropic
      export ANTHROPIC_API_KEY=...   # or: ant auth login
      python3 server.py

  The model is `claude-opus-5-5` (override with `GM_ASSISTANT_MODEL`). If a Claude call fails, the built-in mode answers instead. The chat footer shows which mode replied.

## Layout

- `server.py` – static file server + JSON API (`/api/me`, `/api/auth/*`, `/api/orders`, `/api/connections/:id`)
- `data/db.json` – the database (created on first run; delete it to reset to the demo seed)
- `public/index.html` – the page (template + component logic)
- `data/partners.json` – partner catalogue (products, badges, similar-company ranking); the server serves it to the page as `/js/partners.js`
- `assistant.py` – AI assistant (Claude + built-in fallback)
- `public/js/assistant.js`, `public/css/theme.css` – chat widget and the visual layer (fonts, motion, polish)
- `public/js/api.js` – front-end API client
- `public/vendor/` – React, design-system runtime and icons, served locally
