#!/usr/bin/env python3
"""בונה את כל עמודי האתר מתוך content.py. הרצה מתיקיית האתר: python3 _src/build.py"""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from content import PAGES, THANKS, OPT
SITE = "https://mali-abitbul.com/"
BG = dict(plum="#49144F", mag="#C31F69", deep="#2E0B33")
by = {p["slug"]: p for p in PAGES}
e = html.escape
WA = "https://wa.me/972532320777"
OUT = 'target="_blank" rel="noopener"'

def head(title, desc, path, r, ld=None, noindex=False, tone="plum", attrs=""):
    j = "".join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>\n' for x in (ld or []))
    rb = '<meta name="robots" content="noindex">' if noindex else f'<link rel="canonical" href="{SITE}{path}">'
    return f'''<!DOCTYPE html>
<html lang="he" dir="rtl" data-root="{r}" style="--stage:{BG[tone]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{rb}
<meta name="theme-color" content="#49144F">
<meta property="og:type" content="website"><meta property="og:locale" content="he_IL"><meta property="og:url" content="{SITE}{path}">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{SITE}assets/home/og.jpg">
<link rel="icon" href="{r}assets/mali-symbol.png">
<link rel="preload" href="{r}assets/fonts/assistant-hebrew-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{r}assets/brand.css?v=6">
{j}</head>
<body{attrs}>
<a class="skip" href="#main">דילוג לתוכן</a>
<canvas id="gl" aria-hidden="true"></canvas>
<header class="hd"><div class="in">
  <a class="lg" href="{r or './'}" aria-label="MALI Media &amp; Digital, דף הבית"><img src="{r}assets/mali-logo.png" alt="" width="520" height="292"></a>
  <nav id="nav" aria-label="ראשי"><a href="{r}services/">שירותים</a><a href="{r}services/#learn">סדנאות וקורסים</a><a href="{r}ai-implementation/">הטמעת AI</a><a href="{r}guides/">מדריכים בחינם</a></nav>
  <a class="btn p" href="#contact">בואו נדבר</a>
  <button class="mn" type="button" aria-label="תפריט" aria-expanded="false" aria-controls="nav"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
</div></header>
<main id="main">
'''

def contact(r, topic="", thanks="contact", h="ספרו לי על העסק", tone="plum"):
    o = "".join(f'<option{" selected" if x == topic else ""}>{e(x)}</option>' for x in OPT)
    return f'''<section class="st ct2" id="contact" data-bg="{BG[tone]}"><div class="in">
  <div class="t"><h2>{h}</h2><p>השאירו שם וטלפון ואחזור אליכם לשיחת היכרות קצרה, בלי התחייבות.</p>
  <ol><li><span><b>שיחת היכרות</b>מבינים את העסק, הקהל והיעד.</span></li><li><span><b>סריקת נכסים</b>בודקים מה עובד ומה מבזבז לכם כסף.</span></li><li><span><b>תוכנית</b>משפך, תוכן וקמפיינים שמתחברים.</span></li><li><span><b>ביצוע ושיפור</b>מעלים, מודדים ומחדדים.</span></li></ol>
  <div class="go"><a class="btn l" href="{WA}" {OUT}>וואטסאפ</a><a class="btn l" href="tel:+972532320777"><span dir="ltr">053-232-0777</span></a></div></div>
  <div class="fw"><div class="an" data-f="logo" data-tone="{tone}" data-back="1" data-k="1.05" aria-hidden="true"></div>
  <form class="lf" id="lead" data-thanks="{thanks}" novalidate>
    <label for="f-name">שם<input id="f-name" name="name" autocomplete="name" required></label>
    <label for="f-phone">טלפון<input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" style="text-align:right" required></label>
    <label for="f-email"><span>מייל <small>לא חובה</small></span><input id="f-email" name="email" type="email" autocomplete="email" dir="ltr" style="text-align:right"></label>
    <label for="f-topic">מה מעניין אתכם<select id="f-topic" name="topic">{o}</select></label>
    <label class="ck" for="f-mail"><input id="f-mail" name="mailing" type="checkbox"><span>אשמח לקבל גם טיפים, עדכונים והצעות במייל וב-SMS. אפשר להסיר בכל רגע.</span></label>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="er" role="alert" hidden></p>
    <button class="btn p" type="submit">חזרו אליי</button>
    <p class="fine">הפרטים משמשים אותי כדי לחזור אליכם. <a href="{r}privacy/">מדיניות פרטיות</a></p>
  </form></div>
</div></section>
'''

def foot(r, extra="", cta=None):
    li = lambda k: "".join(f'<li><a href="{r}{p["slug"]}/">{e(p["short"])}</a></li>' for p in PAGES if p["kind"] == k)
    return f'''</main>
<footer class="ft"><div class="in">
  <div><img src="{r}assets/mali-logo-on-dark.png" alt="MALI Media &amp; Digital" width="520" height="292"><p>מלי אביטבול, מומחית לשיווק דיגיטלי והטמעת AI. לעסקים ולארגונים בכל הארץ.</p>
  <p><a href="{WA}" {OUT}>וואטסאפ</a> או טלפון <span dir="ltr">053-232-0777</span><span data-email hidden></span></p>
  <p><a href="https://www.instagram.com/mali.mediadigitali/" {OUT}>אינסטגרם</a> &nbsp; <a href="https://www.facebook.com/malimediadigitali/" {OUT}>פייסבוק</a> &nbsp; <a href="https://www.linkedin.com/in/mali-glam-abitbul-44aba51b7/" {OUT}>לינקדאין</a> &nbsp; <a href="https://www.youtube.com/channel/UCOvwsfFee5Zha_094xqyVyg" {OUT}>יוטיוב</a></p></div>
  <ul>{li("s")}</ul><ul>{li("l")}<li><a href="{r}guides/">כל המדריכים</a></li></ul>
  <div class="cr">© מלי אביטבול. צילום: אמיר ארליך, ענת פנחס, עמית גלבר. <a href="{r}privacy/">מדיניות פרטיות</a> &nbsp; <a href="{r}accessibility/">נגישות</a></div>
</div></footer>
<div class="bar"><a class="btn o" href="{WA}" {OUT}>וואטסאפ</a>{cta or '<a class="btn p" href="#contact">חזרו אליי</a>'}</div>
<script src="{r}assets/config.js?v=2"></script>
<script src="{r}assets/site.js?v=2"></script>
<script>
{{
  const S = [...document.querySelectorAll("[data-bg]")], R = document.documentElement; let b = "";
  const go = () => {{ let k = null, m = 1e9; for (const s of S) {{ const r = s.getBoundingClientRect(), d = Math.max(r.top - innerHeight * .5, innerHeight * .5 - r.bottom, 0); if (d < m) {{ m = d; k = s; }} }} if (k && k.dataset.bg !== b) R.style.setProperty("--stage", b = k.dataset.bg); }};
  addEventListener("scroll", go, {{ passive: true }}); go();{extra}
  const load = () => import("{r or './'}assets/js/scene.js?v=2").catch(() => {{}});
  document.readyState === "complete" ? setTimeout(load, 60) : addEventListener("load", () => setTimeout(load, 60));
}}
</script>
</body>
</html>
'''

TABS = '''<script>
{ const d = document.querySelector(".dep"), B = [...d.querySelectorAll("[role=tab]")], P = [...d.querySelectorAll("[role=tabpanel]")]; d.classList.add("on");
  const go = (i, f) => { B.forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; P[j].hidden = j !== i; }); if (f) B[i].focus(); };
  B.forEach((b, i) => { b.addEventListener("click", () => go(i)); b.addEventListener("keydown", e => { const s = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (s) { e.preventDefault(); go((i + s + B.length) % B.length, true); } }); }); go(0); }
</script>
'''
ORG = {"@type": "ProfessionalService", "@id": SITE + "#org", "name": "MALI Media & Digital", "url": SITE, "telephone": "+972-53-232-0777"}
def crumbs(name, path):
    it = [("דף הבית", SITE), ("שירותים", SITE + "services/"), (name, SITE + path)]
    return {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": u} for i, (n, u) in enumerate(it)]}

def photo(x, alt):
    """כל תמונה מוצגת ביחס המקורי שלה, כדי שאף פנים לא ייחתכו"""
    from PIL import Image
    w, h = Image.open(x.replace("../", "", 1)).size
    return f'<img src="{x}" alt="{e(alt)}" width="{w}" height="{h}" style="--r:{w / h:.3f}" loading="lazy">'

# סוכן שמפעיל כמה כלי AI. לוגו: שמים קובץ בשם הכלי (png / svg / webp) בתיקייה assets/logos ומריצים בנייה
TOOLS = [("gemini", "Gemini", "research", "חוקר את הנושא"), ("chatgpt", "ChatGPT", "ideas", "מציע רעיונות"), ("claude", "Claude", "build", "כותב ובונה"), ("muse", "Muse", "visuals", "יוצר תמונות"), ("copilot", "Copilot", "report", "מסכם לדוח")]
def agents(r):
    t = ""
    for k, n, fn, he in TOOLS:
        f = next((f"assets/logos/{k}.{x}" for x in ("svg", "png", "webp") if os.path.exists(f"assets/logos/{k}.{x}")), None)
        face = f'<img src="{r}{f}" alt="">' if f else f"<b>{n}</b>"
        t += f'<div class="tl3{" lg" if f else ""}" data-n="{n}" data-he="{he}"><div class="bx"><i class="s"></i><i class="u"></i><span>{face}{f"<em>{n}</em>" if f else ""}</span></div></div>'
    code = "".join(f'<li><u>await</u> <b>{k}</b>.{fn}()</li>' for k, n, fn, he in TOOLS)
    return f'''<div class="ag" id="ag" role="img" aria-label="המחשה: סוכן AI מפעיל בזה אחר זה את Gemini, ChatGPT, Claude, Muse ו-Copilot, ומעביר את התוצאה מכלי לכלי">
  <svg aria-hidden="true"></svg><div class="tm" aria-hidden="true"><div class="tb3"><p>agent.js</p><ol dir="ltr"><li><u>agent</u>.start()</li>{code}<li class="dn">done</li></ol><p class="now" dir="rtl"></p></div></div>{t}<p class="tmk">הלוגואים שייכים לבעליהם ומוצגים להמחשת הכלים הנלמדים</p></div>'''

def rows(r, ps):
    return '<div class="rel">' + "".join(f'<a href="{r}{p["slug"]}/"><b>{e(p["short"])}</b><span>{e(p["card"])}</span><i class="tri"></i></a>' for p in ps) + "</div>"

def page(p):
    r, path, g = "../", p["slug"] + "/", p.get
    course = p["kind"] == "l" and p["slug"] != "events"
    item = {"@context": "https://schema.org", "@type": "Course" if course else "Service", "name": p["short"], "description": p["desc"], "url": SITE + path, "provider": ORG}
    item.update({"inLanguage": "he"} if course else {"areaServed": "IL", "serviceType": p["short"]})
    faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]}
    cta = g("cta", "בואו נדבר על זה")
    dl = f' data-link="{p["buy"]}"' + (f' data-when="{p["next"]}"' if g("next") else "") if g("buy") else ""
    nx = f'<p class="nx" data-next="{p["next"]}" hidden></p>' if g("next") else ""
    facts = "".join(f"<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>" for a, b in p["facts"])
    h = head(p["title"] + " | מלי אביטבול", p["desc"], path, r, [item, faq, crumbs(p["short"], path)], tone=p["tone"])
    h += f'''<section class="st top3" data-bg="{BG[p["tone"]]}"><div class="in">
  <div><p class="bc"><a href="../">דף הבית</a> / <a href="../services/">שירותים</a></p><h1>{e(p["h1"])}</h1><p class="big">{e(p["lead"])}</p>
  <div class="go"><a class="btn w1" href="#contact"{dl}>{e(cta)}</a><a class="btn l" href="{WA}" {OUT}>שאלה בוואטסאפ</a></div>{nx}</div>
  {agents(r) if g("hero") else f'<div class="an" data-f="{p["f"]}" data-tone="{p["tone"]}" aria-hidden="true"></div>'}
</div></section>
<div class="fc"><dl class="in" style="margin-block:0">{facts}</dl></div>
<section class="w sec"><div class="in"><div class="two"><h2>{e(p["h2"])}</h2><div class="pr">{"".join(f"<p>{e(x)}</p>" for x in p["body"])}</div></div>'''
    ph = g("photos") or ([p["img"]] if g("img") else [])
    if ph: h += '<div class="fan">' + "".join(photo(x, f'{p["short"]} עם מלי אביטבול') for x in ph) + "</div>"
    inc = "".join(f"<li><b>{e(a)}</b>{e(b)}</li>" for a, b in p["inc"])
    h += f'</div></section>\n<section class="fg sec"><div class="in two"><h2>{e(p["inc_h"])}</h2><ul class="ls">{inc}</ul></div></section>\n'
    if g("levels"):
        t, d, L = p["levels"]
        h += f'<section class="w sec"><div class="in"><div class="two"><h2>{e(t)}</h2><p class="pr">{e(d)}</p></div><div class="lv3">{"".join(f"<div><h3>{e(a)}</h3><p>{e(b)}</p><p class=ex>{e(c)}</p></div>" for a, b, c in L)}</div></div></section>\n'
    if g("depts"):
        t, D = p["depts"]
        tabs = "".join(f'<button type="button" role="tab" id="dt{i}" aria-controls="dp{i}" aria-selected="{"true" if i == 0 else "false"}"{"" if i == 0 else " tabindex=-1"}>{e(n)}</button>' for i, (n, _) in enumerate(D))
        pans = "".join(f'<div role="tabpanel" id="dp{i}" aria-labelledby="dt{i}"><h3>{e(n)}</h3><ul class="ls">{"".join(f"<li><b>{e(a)}</b><span>{e(k)}</span></li>" for a, k in L)}</ul></div>' for i, (n, L) in enumerate(D))
        h += f'<section class="st sec dep" data-bg="{BG["mag"]}"><div class="in"><h2>{e(t)}</h2><div class="tb" role="tablist" aria-label="מחלקות">{tabs}</div>{pans}</div></section>\n' + TABS
    if g("formats"):
        t, F = p["formats"]
        h += f'<section class="w sec"><div class="in two"><h2>{e(t)}</h2><ul class="ls">{"".join(f"<li><b>{e(a)}</b>{e(b)}</li>" for a, b in F)}</ul></div></section>\n'
    if g("steps"):
        t, F = p["steps"]
        h += f'<section class="fg sec"><div class="in"><h2>{e(t)}</h2><ol class="sp">{"".join(f"<li><b>{e(a)}</b>{e(b)}</li>" for a, b in F)}</ol></div></section>\n'
    if g("who"):
        who = "".join(f'<li><i class="tri"></i>{e(x)}</li>' for x in p["who"])
        bonus = f'<p class="pr" style="margin-top:28px">{e(p["bonus"])}</p>' if g("bonus") else ""
        h += f'<section class="g sec"><div class="in two"><h2>למי זה מתאים</h2><div><ul class="tl">{who}</ul>{bonus}</div></div></section>\n'
    if g("quotes"):
        q = "".join(f"<figure><blockquote>{e(q)}</blockquote><figcaption>{e(a)}</figcaption></figure>" for q, a in p["quotes"])
        h += f'<section class="w sec"><div class="in"><h2>מה כותבים לי</h2><div class="qt">{q}</div></div></section>\n'
    h += contact(r, p["topic"], p["slug"] if g("thanks") in ("lead", "training", "event") else "contact", "רוצים לדבר על זה קודם?" if g("buy") else e(cta) if g("cta") else "ספרו לי על העסק", tone=p["tone"])
    fq = "".join(f'<details{" open" if i == 0 else ""}><summary>{e(q)}<i class="tri"></i></summary><p>{e(a)}</p></details>' for i, (q, a) in enumerate(p["faq"]))
    tm = f'<div class="fine2" style="margin-top:28px">{p["terms"]}</div>' if g("terms") else ""
    h += f'<section class="w sec"><div class="in two"><h2>שאלות שחוזרות</h2><div class="fq">{fq}{tm}</div></div></section>\n<section class="fg sec"><div class="in"><h2>ממשיכים מכאן</h2>{rows(r, [by[s] for s in p["rel"]])}</div></section>\n'
    s = foot(r)
    if g("hero"): s = s.replace("</body>", f'<script src="{r}assets/js/agents.js?v=4"></script>\n</body>')
    return h + s

def services():
    r = "../"
    ld = [{"@context": "https://schema.org", "@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": p["short"], "url": SITE + p["slug"] + "/"} for i, p in enumerate(PAGES)]}]
    return head("שירותי שיווק דיגיטלי, AI, סדנאות וקורסים | מלי אביטבול", "כל השירותים של מלי אביטבול: קידום ממומן, ניהול סושיאל, ימי צילום, הטמעת AI, הרצאות, ייעוץ, סדנת רילס, סדנת אינסטגרם וקורסים לבעלי עסקים.", "services/", r, ld) + f'''<section class="st top3" data-bg="{BG["plum"]}"><div class="in"><div><h1>כל השירותים, הסדנאות והקורסים</h1><p class="big">עושים בשבילכם, או מלמדים אתכם לעשות לבד. בוחרים את מה שהעסק צריך עכשיו.</p><div class="go"><a class="btn w1" href="#contact">לא בטוחים? בואו נדבר</a></div></div><div class="an" data-f="logo" data-tone="plum" aria-hidden="true"></div></div></section>
<section class="w sec"><div class="in"><h2>עושים בשבילכם</h2>{rows(r, [p for p in PAGES if p["kind"] == "s"])}</div></section>
<section class="g sec" id="learn"><div class="in"><h2>לומדים לעשות לבד</h2>{rows(r, [p for p in PAGES if p["kind"] == "l"])}</div></section>
''' + contact(r) + foot(r)

def thanks(t):
    slug, h1, p, steps, link, bt, ev, f, nx = t; r = "../../"
    buy = f' data-buy="{ev.partition(":")[2]}"' if ev else ""
    nxt = [by[s] for s in ("ai-workshop", "photo-day", "instagram-workshop", "video-course", "consulting") if s != slug][:3]
    lk = f'<a class="btn w1" data-link="{link}" href="#" hidden>{e(bt)}</a>' if link else ""
    dt = f'<p class="nx" data-next="{nx}" style="margin:0 0 24px" hidden></p>' if nx else ""
    return head(h1.rstrip("!") + " | מלי אביטבול", p, f"thanks/{slug}/", r, noindex=True, attrs=buy) + f'''<section class="st top3" data-bg="{BG["plum"]}"><div class="in"><div><h1>{e(h1)}</h1><p class="big">{e(p)}</p>{dt}
<div class="go">{lk}<a class="btn {"l" if link else "w1"}" href="{WA}" {OUT}>כתבו לי בוואטסאפ</a><a class="btn l" href="https://www.instagram.com/mali.mediadigitali/" {OUT}>עקבו באינסטגרם</a></div></div>
<div class="an" data-f="{f}" data-tone="plum" aria-hidden="true"></div></div></section>
<section class="w sec"><div class="in two"><h2>מה עכשיו</h2><ul class="ls">{"".join(f"<li>{e(s)}</li>" for s in steps)}</ul></div></section>
<section class="fg sec"><div class="in"><h2>אולי יעניין אתכם גם</h2>{rows(r, nxt)}</div></section>
''' + foot(r, cta=f'<a class="btn p" href="{r}guides/">למדריכים</a>')

def write(path, s):
    s = re.sub(r"(<h[123][^>]*>)(.*?)(</h[123]>)", lambda m: m[1] + re.sub("(?<=[א-ת])-(?=[A-Z])", "\u2060-\u2060", m[2]) + m[3], s)
    if 'id="contact"' not in s: s = s.replace('<a class="btn p" href="#contact">בואו נדבר</a>', f'<a class="btn p" href="{WA}" {OUT}>וואטסאפ</a>')
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True); open(path, "w").write(s)

if __name__ == "__main__":
    from home import home
    write("index.html", home(head, foot, contact, by, BG, SITE))
    for p in PAGES: write(p["slug"] + "/index.html", page(p))
    write("services/index.html", services())
    for t in THANKS: write(f"thanks/{t[0]}/index.html", thanks(t))
    write("paid-ads-training/index.html", f'<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><title>סדנת קידום ממומן</title><meta name="robots" content="noindex"><link rel="canonical" href="{SITE}paid-ads-workshop/"><meta http-equiv="refresh" content="0;url=../paid-ads-workshop/"></head><body><a href="../paid-ads-workshop/">לסדנת קידום ממומן 1:1</a></body></html>')
    guides = [d for d in ("guides", "plan2027", "ai-visibility", "business-prompts", "gemini-for-business", "instagram-bio", "instagram-carousel", "free-fonts") if os.path.exists(d)]
    urls = ["", "services/"] + [p["slug"] + "/" for p in PAGES] + [g + "/" for g in guides] + ["privacy/", "accessibility/"]
    open("sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"<url><loc>{SITE}{u}</loc></url>\n" for u in urls) + "</urlset>\n")
    open("robots.txt", "w").write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n")
    print(len(PAGES), "service pages,", len(THANKS), "thank-you pages")
