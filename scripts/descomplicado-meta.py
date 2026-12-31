"""Give the hidden PDF page its own title, description and social card.

The site is a single page app, so /descomplicado/ is a copy of index.html.
This rewrites the head of that copy after the build, before Pages picks it
up. Run it as: python3 scripts/descomplicado-meta.py <path to index.html>
"""

import re
import sys

URL = "https://gio.lusonihongo.com/descomplicado/"
TITLE = "Japonês Descomplicado · PDF gratuito"
DESCRIPTION = (
    "O essencial do japonês para quem fala português, num PDF gratuito. "
    "Deixa o email e recebe o ficheiro. Depois, o curso completo na Luso Nihongo."
)
SOCIAL = (
    "O essencial do japonês para lusófonos, num PDF que se lê numa tarde. "
    "Gratuito, por email."
)
IMAGE = "https://gio.lusonihongo.com/media/descomplicado-og.jpg"
IMAGE_ALT = "Japonês Descomplicado, PDF gratuito da Luso Nihongo"


def set_meta(html: str, attr: str, key: str, value: str) -> str:
    pattern = re.compile(
        r'(<meta\s+' + attr + r'="' + re.escape(key) + r'"\s+content=")[^"]*(")',
        re.S,
    )
    html, count = pattern.subn(lambda m: m.group(1) + value + m.group(2), html)
    if count == 0:
        raise SystemExit(f'no meta tag for {attr}="{key}"')
    return html


def main() -> None:
    path = sys.argv[1]
    with open(path, encoding="utf-8") as handle:
        html = handle.read()

    html = re.sub(
        r"<title>.*?</title>", f"<title>{TITLE}</title>", html, count=1, flags=re.S
    )
    html = re.sub(
        r'(<link rel="canonical" href=")[^"]*(")',
        lambda m: m.group(1) + URL + m.group(2),
        html,
        count=1,
    )
    html = set_meta(html, "name", "description", DESCRIPTION)
    html = set_meta(html, "name", "robots", "noindex, nofollow")
    html = set_meta(html, "property", "og:title", TITLE)
    html = set_meta(html, "property", "og:description", SOCIAL)
    html = set_meta(html, "property", "og:url", URL)
    html = set_meta(html, "property", "og:image", IMAGE)
    html = set_meta(html, "property", "og:image:alt", IMAGE_ALT)
    html = set_meta(html, "name", "twitter:title", TITLE)
    html = set_meta(html, "name", "twitter:description", SOCIAL)
    html = set_meta(html, "name", "twitter:image", IMAGE)
    html = set_meta(html, "name", "twitter:image:alt", IMAGE_ALT)

    with open(path, "w", encoding="utf-8") as handle:
        handle.write(html)
    print(f"descomplicado-meta: rewrote {path}")


if __name__ == "__main__":
    main()
