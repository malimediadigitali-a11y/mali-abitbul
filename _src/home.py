import json, os, re
OLD = open(os.path.join(os.path.dirname(__file__), "home_v1.html")).read()
def cut(name):
    return re.search(r"<!-- =+ " + name + r" =+ -->(.*?)(?=<!-- =+ |</main>)", OLD, re.S).group(1)
STEPS = [("paid-ads", "קידום ממומן", "קמפיינים בפייסבוק, באינסטגרם ובגוגל. לא כל מי שרואה מודעה יקנה, והתפקיד של המשפך הוא שמי שמתאים לכם לא ילך לאיבוד בדרך.", "איך זה עובד", "mag"),
 ("social-media", "ניהול סושיאל", "פרופיל, גאנט תוכן, גרפיקה, רילס וסטוריז. נוכחות שנראית כמוכם ומחזירה אנשים.", "מה כולל הניהול", "plum"),
 ("photo-day", "ימי צילום", "10 עד 16 סרטונים ביום אחד, אצלכם בעסק, אחרי פגישת אסטרטגיה שמוודאת שכל סרטון עובד בשבילכם.", "איך נראה יום צילום", "deep"),
 ("ai-implementation", "הטמעת AI", "סוכנים, אוטומציות וכלים שנבנים סביב המשימות האמיתיות של הצוות, עם הדרכה עד שזה הופך להרגל.", "שלבי ההטמעה", "plum"),
 ("lectures", "הרצאות וסדנאות", "לחברות, לרשויות, לקהילות ולכנסים. בינה מלאכותית, אינסטגרם ושיווק דיגיטלי בגובה העיניים.", "נושאי ההרצאות", "mag"),
 ("consulting", "ייעוץ 1:1", "סריקת נכסים, אסטרטגיה ותוכנית עבודה. צעד אחרי צעד, עד שאתם יודעים לעשות את זה לבד.", "על מה עובדים", "deep")]
LEARN = [("reels-workshop", "assets/work/reels-group-1.webp", "50% 40%"), ("instagram-workshop", "assets/work/ig-group.webp", "50% 30%"), ("video-course", "assets/home/coaching.webp", "50% 55%")]
CSS = '''<style>
.hm .in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;min-height:calc(100svh - 72px);max-height:980px}
.hm h1{font-size:clamp(50px,7.2vw,104px)}.hm .big{margin:26px 0 32px}
.hm .rt{position:relative;align-self:stretch;min-height:520px}
.hm .an{position:absolute;inset:4% -8% 6% -6%}
.hm .me3{position:absolute;bottom:0;left:50%;translate:-50% 0;height:min(88%,800px);width:auto;max-width:none}
.jr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);max-width:var(--max);margin-inline:auto;padding-inline:var(--pad);column-gap:40px}
.jr .an{position:sticky;top:72px;height:calc(100vh - 72px);grid-column:2;grid-row:1/9}
.jr article{grid-column:1;min-height:82vh;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
.jr .hh{min-height:60vh}
.jr h2{font-size:clamp(34px,4.6vw,62px)}.jr h3{font-size:clamp(38px,5.2vw,74px);letter-spacing:-.02em}
.jr p{font-size:21px;margin:18px 0 26px;max-width:28em}
.ln .g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin-top:44px;perspective:1500px}
.ln .g3 a{display:block;text-decoration:none;color:var(--ink);transform:rotateY(var(--a)) translateZ(var(--z));transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.ln .g3 a:nth-child(1){--a:-17deg;--z:0px}.ln .g3 a:nth-child(2){--a:0deg;--z:-60px}.ln .g3 a:nth-child(3){--a:17deg;--z:0px}.ln .g3 a:hover,.ln .g3 a:focus-visible{--a:0deg;--z:40px}
.ln .g3 img{width:100%;aspect-ratio:4/4.2;object-fit:cover;clip-path:polygon(100% 0,100% 100%,0 91%,0 9%)}
.ln .g3 a:nth-child(2) img{clip-path:polygon(100% 9%,100% 91%,0 91%,0 9%)}.ln .g3 a:nth-child(3) img{clip-path:polygon(100% 9%,100% 91%,0 100%,0 0)}
.ln .g3 b{display:block;font-size:27px;line-height:1.2;color:var(--plum);margin-top:14px}
.ln .mr{margin-top:30px}
@media(max-width:900px){
  .hm .in{grid-template-columns:minmax(0,1fr);min-height:0;max-height:none}.hm .c{padding-top:34px}.hm h1{font-size:clamp(50px,15.4vw,92px)}.hm .big{font-size:19px;margin:16px 0 22px}
  .hm .rt{height:480px;min-height:0}.hm .an{inset:2% -6% 8%}.hm .me3{height:92%}
  .jr{display:block}.jr .an{top:64px;height:46svh}
  .jr article{min-height:0;background:#fff;color:var(--ink);border-radius:16px;padding:26px 24px;margin-bottom:52svh;position:relative}.jr article:last-child{margin-bottom:60px}
  .jr .hh{background:none;color:#fff;padding:20px 0 0;margin-bottom:34svh;min-height:0}
  .jr article:not(.hh) h3{color:var(--plum);font-size:36px}.jr article:not(.hh) .btn{background:var(--mag);color:#fff}.jr p{font-size:18px;margin:10px 0 18px}
  .ln .g3{grid-template-columns:minmax(0,1fr);gap:34px}.ln .g3 a{--a:0deg!important;--z:0px!important}
}
</style>
'''
EXTRA = '''
  const an = document.getElementById("jan"), A = [...document.querySelectorAll(".jr article[data-s]")];
  const st = () => { let k = null, m = 1e9; for (const a of A) { const r = a.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight * .6); if (d < m) { m = d; k = a; } } if (k && an.dataset.f !== k.dataset.s) { an.dataset.f = k.dataset.s; an.dataset.tone = k.dataset.t; dispatchEvent(new Event("shape")); } };
  addEventListener("scroll", st, { passive: true }); st();
  const ch = document.getElementById("ch");
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) { ch.classList.add("play"); const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); [...ch.children].slice(1).forEach((m, i) => setTimeout(() => m.classList.add("s"), 250 + i * 850)); }, { threshold: .3 }); io.observe(ch); }'''

def home(head, foot, contact, by, BG, SITE):
    org = json.loads(re.search(r'ld\+json">(.*?)</script>', OLD, re.S).group(1))
    org["@id"] = SITE + "#org"; org["knowsAbout"] = [p["short"] for p in by.values()]
    ld = [org, {"@context": "https://schema.org", "@type": "WebSite", "name": "מלי אביטבול | MALI Media & Digital", "url": SITE, "inLanguage": "he"}]
    h = head("מלי אביטבול | שיווק דיגיטלי, קידום ממומן והטמעת AI לעסקים", "קידום ממומן, ניהול סושיאל, ימי צילום, סדנאות אינסטגרם ורילס והטמעת AI לעסקים ולארגונים. מלי אביטבול, MALI Media & Digital, בכל הארץ.", "", "", ld)
    h += CSS + f'''<section class="st hm" data-bg="{BG["plum"]}"><div class="in">
  <div class="c"><h1>כל השיווק של העסק, במקום אחד.</h1><p class="big">אסטרטגיה, קמפיינים, סושיאל, צילום ו-AI שעובדים יחד. מפסיקים לרדוף אחרי חמישה ספקים ומתחילים לראות פניות.</p>
  <div class="go"><a class="btn p" href="#contact">קובעים שיחת היכרות</a><a class="btn l" href="#do">מה אני עושה</a></div></div>
  <div class="rt"><div class="an" data-f="logo" data-tone="plum" data-back="1" data-k="1" data-pin="1" aria-hidden="true"></div><img class="me3" src="assets/home/mali-cut.webp" alt="מלי אביטבול מחייכת ומחזיקה טלפון" width="819" height="1200" fetchpriority="high"></div>
</div></section>
<section class="st jr" id="do"><div class="an" id="jan" data-f="funnel" data-tone="mag" data-k=".8" data-pin="1" aria-hidden="true"></div>
<article class="hh" data-bg="{BG["mag"]}"><h2>עושים בשבילכם, או מלמדים אתכם לעשות לבד</h2></article>
'''
    h += "".join(f'<article data-s="{by[s]["f"]}" data-t="{tn}" data-bg="{BG[tn]}"><h3>{t}</h3><p>{d}</p><a class="btn w1" href="{s}/">{b}</a></article>\n' for s, t, d, b, tn in STEPS)
    cards = "".join(f'<a href="{s}/"><img src="{i}" alt="" loading="lazy" style="object-position:{o}"><b>{by[s]["short"]}</b>{by[s]["card"]}</a>' for s, i, o in LEARN)
    h += f'</section>\n<section class="w sec ln" id="learn"><div class="in"><h2>לומדים פעם אחת, משתמשים כל יום</h2><div class="g3">{cards}</div><p class="mr"><a class="btn o" href="services/#learn">לכל הסדנאות והקורסים</a></p></div></section>\n'
    h += cut("AI") + '<div class="w">' + cut("ממליצים") + "</div>" + cut("מי אני") + '<div class="w">' + cut("מדריכים") + "</div>" + contact("")
    return h.replace('data-topic="הטמעת AI"', 'data-topic="הטמעת AI בארגון"') + foot("", EXTRA)
