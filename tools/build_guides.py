#!/usr/bin/env python3
"""Build plain-HTML copies of the Orange English IELTS Writing and Speaking blog posts.

GoDaddy loads post text with JavaScript, which many AI crawlers do not run.
Each copy here is ordinary HTML and names the original post as its canonical URL.

The RSS feed only holds the newest 50 posts, so the blog sitemap supplies the rest.
A guide is removed only when its post has left the sitemap; if a post can't be
fetched or read, the existing guide is kept.
"""
import datetime, html, json, os, re, shutil, sys, time, urllib.error, urllib.parse, urllib.request
import xml.etree.ElementTree as ET

SITE = "https://orangeenglish.nl"
HOME = "https://learn.orangeenglish.nl/guides/"
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "guides")
# Heading on the guides page, and the post titles that belong under it (first match wins)
GROUPS = [
    ("IELTS Writing Task 1", re.compile(r"task 1|line graph|bar chart|pie chart", re.I)),
    ("IELTS Writing Task 2", re.compile(r"task 2|essay|develop ideas|ielts arguments|uncountable nouns|more academic in ielts|examiners wince", re.I)),
    ("IELTS Speaking", re.compile(r"ielts.*speaking|speaking.*(ielts|test|score)|topics could come up", re.I)),
    ("Other English exams", re.compile(r"oet vs toefl", re.I)),
]
EXCLUDE = re.compile(r"english gym", re.I)
UA = "Mozilla/5.0 (compatible; OrangeEnglishGuidesBuilder/1.0)"
E = html.escape


def group_of(title):
    """Heading for this title, or None if the post doesn't get a guide."""
    if EXCLUDE.search(title):
        return None
    return next((name for name, pattern in GROUPS if pattern.search(title)), None)


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for wait in (5, 15, 40, None):
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                return r.read().decode("utf-8", "replace")
        except urllib.error.HTTPError as exc:
            # GoDaddy answers 429 when pages are requested too quickly
            if wait is None or exc.code not in (429, 500, 502, 503, 504):
                raise
            time.sleep(wait)


def slug_of(link):
    return re.sub(r"[^a-z0-9-]+", "-", urllib.parse.unquote(link.rsplit("/", 1)[-1]).lower()).strip("-")


def clean(text):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", text or "")).strip()


def head(page):
    """Title and meta description of a post page."""
    title = re.search(r"<title[^>]*>(.*?)</title>", page, re.S | re.I)
    desc = ""
    for tag in re.findall(r"<meta\b[^>]*>", page, re.I):
        if re.search(r"""name=["']description["']""", tag, re.I):
            m = re.search(r"""content=(["'])(.*?)\1""", tag, re.S | re.I)
            desc = m.group(2) if m else ""
            break
    return html.unescape(title.group(1)).strip() if title else "", html.unescape(desc).strip()


def all_posts():
    """(link, title, description) for every post: feed first, then older ones from the sitemap."""
    posts, seen = [], set()
    for item in ET.fromstring(get(SITE + "/blog/f.rss")).iter("item"):
        link = (item.findtext("link") or "").strip()
        posts.append((link, (item.findtext("title") or "").strip(), clean(item.findtext("description"))))
        seen.add(slug_of(link))
    links = [(e.text or "").strip() for e in ET.fromstring(get(SITE + "/sitemap.blog.xml")).iter()
             if isinstance(e.tag, str) and e.tag.rsplit("}", 1)[-1] == "loc"]
    links = [link for link in links if "/blog/f/" in link]
    if not links:
        sys.exit("The blog sitemap lists no posts, keeping the existing pages")
    for link in links:
        if slug_of(link) not in seen:
            posts.append((link, None, None))
            seen.add(slug_of(link))
    return posts


def existing(slug):
    """Title and description of the guide already published for this post, or None."""
    path = os.path.join(OUT, slug, "index.html")
    if not os.path.exists(path):
        return None
    with open(path, encoding="utf-8") as f:
        return head(f.read())


def units(text, a, b):
    return text.encode("utf-16-le")[a * 2:b * 2].decode("utf-16-le", "ignore")


def inline(block, entities):
    text = block.get("text", "")
    length = len(text.encode("utf-16-le")) // 2
    cuts = {0, length}
    for r in block.get("inlineStyleRanges", []) + block.get("entityRanges", []):
        cuts.update((r["offset"], r["offset"] + r["length"]))
    cuts = sorted(c for c in cuts if 0 <= c <= length)
    out = []
    for a, b in zip(cuts, cuts[1:]):
        piece = E(units(text, a, b), quote=False)
        for r in block.get("inlineStyleRanges", []):
            if r["offset"] <= a and b <= r["offset"] + r["length"]:
                tag = {"BOLD": "strong", "ITALIC": "em"}.get(r.get("style"))
                if tag:
                    piece = f"<{tag}>{piece}</{tag}>"
        for r in block.get("entityRanges", []):
            if r["offset"] <= a and b <= r["offset"] + r["length"]:
                ent = entities.get(str(r["key"]), {})
                href = ent.get("data", {}).get("url") or ent.get("data", {}).get("href")
                if ent.get("type") == "LINK" and href:
                    piece = f'<a href="{E(href)}">{piece}</a>'
        out.append(piece)
    return "".join(out)


def body(content, title):
    blocks, entities = content.get("blocks", []), content.get("entityMap", {})
    out, open_list = [], None
    tags = {"unstyled": "p", "header-one": "h2", "header-two": "h2", "header-three": "h3",
            "header-four": "h3", "blockquote": "blockquote"}
    for b in blocks:
        kind = b.get("type")
        want = {"unordered-list-item": "ul", "ordered-list-item": "ol"}.get(kind)
        if want != open_list:
            if open_list:
                out.append(f"</{open_list}>")
            if want:
                out.append(f"<{want}>")
            open_list = want
        if kind == "atomic":
            for r in b.get("entityRanges", []):
                ent = entities.get(str(r["key"]), {})
                src = ent.get("data", {}).get("src")
                if ent.get("type") == "IMAGE" and src:
                    src = "https:" + src if src.startswith("//") else src
                    alt = ent["data"].get("alt") or f"Illustration for: {title}"
                    out.append(f'<img src="{E(src)}" alt="{E(alt)}" loading="lazy">')
            continue
        content_html = inline(b, entities)
        if not b.get("text", "").strip():
            continue
        if want:
            out.append(f"<li>{content_html}</li>")
        else:
            out.append(f"<{tags.get(kind, 'p')}>{content_html}</{tags.get(kind, 'p')}>")
    if open_list:
        out.append(f"</{open_list}>")
    return "\n".join(out)


def post_data(page):
    start = page.index("window._BLOG_DATA=") + len("window._BLOG_DATA=")
    data, _ = json.JSONDecoder().raw_decode(page[start:])
    found = {}
    def walk(node):
        if isinstance(node, dict):
            for k, v in node.items():
                if k in ("fullContent", "publishedDate") and isinstance(v, str):
                    found.setdefault(k, v)
                walk(v)
        elif isinstance(node, list):
            for v in node:
                walk(v)
    walk(data)
    return found


CSS = """*{box-sizing:border-box}body{margin:0;background:#FBF7F0;color:#292929;font:18px/1.65 Inter,Arial,sans-serif}
.w{max-width:720px;margin:0 auto;padding:22px 20px 48px}header img{height:56px;width:auto;display:block}
h1,h2,h3{font-family:Fraunces,Georgia,serif;line-height:1.15}h1{font-size:38px;margin:24px 0 12px}h2{font-size:27px;margin:36px 0 10px}h3{font-size:22px;margin:28px 0 8px}
a{color:#A3361A}main img{max-width:100%;height:auto;border-radius:14px;display:block;margin:20px 0}blockquote{margin:20px 0;padding:14px 18px;background:#fff;border-left:4px solid #C4521E;border-radius:0 12px 12px 0}
.m{font-size:15px;color:#5E564E}.c{margin:40px 0 0;background:#fff;border-radius:20px;padding:22px}.c h2{margin:0 0 6px}.c p{margin:0 0 12px}.r{display:flex;flex-wrap:wrap;gap:10px}
input[type=email]{flex:1 1 220px;min-width:0;padding:14px 18px;border-radius:999px;border:2px solid #E7DFD3;font:16px Inter,Arial,sans-serif}button{background:#C4521E;color:#fff;border:0;border-radius:999px;padding:14px 26px;font:700 16px Inter,Arial,sans-serif;cursor:pointer}
.h{position:absolute;left:-9999px;height:0;overflow:hidden}small{display:block;margin-top:10px;color:#5E564E;font-size:13px}.g{list-style:none;padding:0}.g li{background:#fff;border-radius:16px;padding:16px 18px;margin:12px 0}.g a{font-weight:700}
.d h2{color:#2F6A40}.d{outline:0}.b{display:inline-block;background:#C4521E;color:#fff;font-weight:700;text-decoration:none;padding:14px 26px;border-radius:999px}.er{color:#A3361A;font-size:14px;margin:8px 0 0}[hidden]{display:none!important}
@media(max-width:520px){h1{font-size:31px}h2{font-size:24px}}"""

SIGNUP = """<section class="c"><div id="sf"><h2>Get the free line graphs course</h2><p>Six short chapters with videos and practice, from a former IELTS examiner.</p>
<form id="f" action="https://app.kit.com/forms/10193083/subscriptions" method="post" target="_blank"><div class="r"><label class="h" for="e">Email address</label><input id="e" name="email_address" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" id="btn">Send me the free course</button></div>
<p class="er" id="er" role="alert" hidden></p><small>Free, no card needed. By joining you agree to my <a href="https://orangeenglish.nl/privacy-policy">privacy policy</a>. I never share your email, and you can unsubscribe any time.</small></form></div>
<div class="d" id="d" hidden tabindex="-1"><h2>You\u2019re in!</h2><p>The course is open, so you can start now. On the next page, sign up with Google (no new password) or your email. Your practice pack is in your inbox too.</p><a class="b" href="https://orangeenglishielts.thinkific.com/courses/mastering-line-graphs">Start the free course</a></div></section>
<script>(function(){var f=document.getElementById('f'),d=document.getElementById('d'),er=document.getElementById('er'),m=document.getElementById('e'),b=document.getElementById('btn'),label=b.textContent;f.noValidate=true;function say(t){er.textContent=t;er.hidden=false;b.disabled=false;b.textContent=label}
f.addEventListener('submit',function(x){x.preventDefault();var v=m.value.trim();if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v)){say('Check your email address, for example name@gmail.com.');m.focus();return}er.hidden=true;b.disabled=true;b.textContent='Sending\u2026';var fd=new FormData(),fin=false;fd.append('email_address',v);fd.append('referrer',location.href);function fb(){if(fin)return;fin=true;HTMLFormElement.prototype.submit.call(f);say('Opening the sign-up in a new tab\u2026')}var t=setTimeout(fb,12000);fetch(f.action,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){return r.json()}).then(function(r){if(fin)return;fin=true;clearTimeout(t);if(r&&r.status==='success'){document.getElementById('sf').hidden=true;d.hidden=false;d.focus()}else say('Something went wrong. Check your email address and try again.')}).catch(function(){clearTimeout(t);fb()})})})();</script>"""


def shell(title, desc, canonical, logo, main, schema):
    return f"""<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="{E(canonical)}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,800&family=Inter:wght@400;700&display=swap">
<style>{CSS}</style><script type="application/ld+json">{json.dumps(schema, ensure_ascii=False).replace("</", "<\\/")}</script></head>
<body><div class="w"><header><a href="{SITE}/"><img src="{logo}" alt="Orange English" width="56" height="56"></a></header><main>
{main}
{SIGNUP}</main></div></body></html>
"""


STOP = set("a an and the for in of to on with how what why your you i is it do at by or from which ielts task writing band free".split())


def words(title):
    return set(re.findall(r"[a-z0-9]+", title.lower())) - STOP


def related(slug, title, article, made, limit=5):
    """Other guides to link to: the posts this one mentions, then the closest titles in the same group."""
    titles = {s: t for t, s, _ in made if s != slug}
    picks = []
    for href in re.findall(r'href="([^"]+/blog/f/[^"]+)"', article):
        s = slug_of(re.split(r"[?#]", html.unescape(href))[0])
        if s in titles and s not in picks:
            picks.append(s)
    same = [s for s, t in titles.items() if group_of(t) == group_of(title) and s not in picks]
    same.sort(key=lambda s: -len(words(titles[s]) & words(title)))
    return [(s, titles[s]) for s in (picks + same)[:limit]]


def main():
    made, failed, pages = [], [], []
    tmp = OUT + ".new"
    shutil.rmtree(tmp, ignore_errors=True)
    os.makedirs(tmp)
    for link, title, desc in all_posts():
        if title is not None and not group_of(title):
            continue
        slug = slug_of(link)
        try:
            time.sleep(1)
            page = get(link)
            if title is None:
                title, desc = head(page)
                if not title:
                    raise ValueError("no title")
                if not group_of(title):
                    continue
            desc = desc[:155]
            info = post_data(page)
            article = body(json.loads(info["fullContent"]), title)
            if len(article) < 500:
                raise ValueError("text too short")
        except Exception as exc:
            failed.append(f"{title or link}: {exc}")
            old = existing(slug)
            if old:
                shutil.copytree(os.path.join(OUT, slug), os.path.join(tmp, slug))
                made.append((old[0], slug, old[1]))
            continue
        date = info.get("publishedDate", "")
        shown = date[:10]
        try:
            shown = datetime.date.fromisoformat(date[:10]).strftime("%-d %B %Y")
        except ValueError:
            pass
        schema = {"@context": "https://schema.org", "@type": "Article", "headline": title, "description": desc,
                  "url": link, "datePublished": date,
                  "author": {"@type": "Person", "name": "Lindsey", "jobTitle": "Former IELTS examiner", "url": SITE + "/about"},
                  "publisher": {"@type": "EducationalOrganization", "name": "Orange English", "url": SITE + "/"}}
        page = (f'<h1>{E(title)}</h1><p class="m">By Lindsey, former IELTS examiner. {E(shown)}. '
                f'<a href="{E(link)}">Read this post with its interactive exercises</a>.</p>\n{article}')
        pages.append((slug, title, desc, link, page, schema, article))
        made.append((title, slug, desc))
    for slug, title, desc, link, page, schema, article in pages:
        # Links inside the article go to GoDaddy, so these give crawlers a readable next step
        items = "\n".join(f'<li><a href="../{s}/">{E(t)}</a></li>' for s, t in related(slug, title, article, made))
        if items:
            page += f'\n<h2>Related guides</h2>\n<ul>\n{items}\n</ul>'
        os.makedirs(os.path.join(tmp, slug))
        with open(os.path.join(tmp, slug, "index.html"), "w", encoding="utf-8") as f:
            f.write(shell(title, desc, link, "../../waitlist/logo-no-ielts.png", page, schema))
    for f in failed:
        print("FAILED", f, file=sys.stderr)
    if len(made) < 5:
        shutil.rmtree(tmp, ignore_errors=True)
        sys.exit(f"Only {len(made)} guides built, keeping the existing pages")
    lists = []
    for name, _ in GROUPS:
        items = "\n".join(f'<li><a href="{s}/">{E(t)}</a><br><span class="m">{E(d)}</span></li>'
                          for t, s, d in made if group_of(t) == name)
        if items:
            lists.append(f'<h2>{E(name)}</h2>\n<ul class="g">\n{items}\n</ul>')
    title = "Free IELTS Writing and Speaking Guides | Orange English"
    desc = "Free IELTS guides to Academic Writing Task 1, Writing Task 2 and Speaking, written by a former IELTS examiner."
    schema = {"@context": "https://schema.org", "@type": "CollectionPage", "name": title, "description": desc, "url": HOME,
              "publisher": {"@type": "EducationalOrganization", "name": "Orange English", "url": SITE + "/"}}
    page = ('<h1>Free IELTS Writing and Speaking guides</h1><p>Free guides to IELTS Academic Writing Task 1, Writing Task 2 and Speaking, '
            'written by Lindsey, a former IELTS examiner and '
            f'founder of <a href="{SITE}/">Orange English</a>.</p>\n' + "\n".join(lists))
    with open(os.path.join(tmp, "index.html"), "w", encoding="utf-8") as f:
        f.write(shell(title, desc, HOME, "../waitlist/logo-no-ielts.png", page, schema))
    # Submitted to Bing Webmaster Tools so Bing can find the readable copies
    urls = "\n".join(f"<url><loc>{E(HOME + s + '/' if s else HOME)}</loc></url>" for s in [""] + [m[1] for m in made])
    with open(os.path.join(tmp, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                f"{urls}\n</urlset>\n")
    shutil.rmtree(OUT, ignore_errors=True)
    os.replace(tmp, OUT)
    print(f"Built {len(made)} guides, {len(failed)} failed")


if __name__ == "__main__":
    main()
