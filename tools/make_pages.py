"""Writes every HTML page of the site from data/sessions.js.
Run it after adding a session:  python3 tools/make_pages.py
(Or just copy sessions/_template.html by hand, see the README.)"""
import json, os, re, subprocess, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = subprocess.run(["node", "-e", "global.window={};require('./data/sessions.js');console.log(JSON.stringify({site:window.SITE,sessions:window.SESSIONS}))"],
                      cwd=ROOT, capture_output=True, text=True, check=True).stdout
D = json.loads(data)
SITE = D["site"]
FONT = '<link rel="preconnect" href="https://fonts.googleapis.com" />\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />'
ICON = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path d='M16 2c1 8 6 13 14 14-8 1-13 6-14 14-1-8-6-13-14-14 8-1 13-6 14-14z' fill='%2323253A'/></svg>"

def page(path, kind, root, title, desc, sid=None):
    attrs = f'data-page="{kind}" data-root="{root}"' + (f' data-id="{sid}"' if sid else "")
    out = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>{html.escape(title)}</title>
  <meta name="description" content="{html.escape(desc)}" />
  <meta name="author" content="{html.escape(SITE['student'])}" />
  <meta property="og:title" content="{html.escape(title)}" />
  <meta property="og:description" content="{html.escape(desc)}" />
  <meta name="theme-color" content="#EEF0F2" />
  <link rel="icon" href="{ICON}" />
  {FONT}
  <link rel="stylesheet" href="{root}css/styles.css" />
</head>
<body {attrs}>
  <a class="skip" href="#app">Skip to content</a>
  <header class="topbar" id="topbar"></header>
  <main id="app" tabindex="-1"></main>
  <footer class="footer" id="footer"></footer>
  <nav class="tabbar" id="tabbar" aria-label="Main"></nav>
  <script src="{root}data/sessions.js"></script>
  <script src="{root}js/app.js"></script>
</body>
</html>
'''
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, "w").write(out)

C = SITE["course"]
page("index.html", "home", "./", f"{C} | Session revision hub by {SITE['student']}", SITE["tagline"])
page("sessions/index.html", "sessions", "../", f"All sessions | {C}", "Every session of the semester, newest first, with topics and your progress.")
page("practice/index.html", "practice", "../", f"Practice | {C}", "Random questions from every session and a checklist of every game.")
page("about/index.html", "about", "../", f"About | {C}", "Who made this revision hub, where its content comes from and how it is built.")
for s in D["sessions"]:
    page(f"sessions/{s['id']}.html", "session", "../", f"{s.get('tabLabel') or s['title']}: {s['title']} | {C}", s["summary"][:155], s["id"])
page("sessions/_template.html", "session", "../", f"NEW SESSION TITLE | {C}", "Short description of the session.", "PUT-THE-SESSION-ID-HERE")
print("pages written:", 5 + len(D["sessions"]))
