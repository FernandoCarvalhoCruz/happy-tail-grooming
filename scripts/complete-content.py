"""Restore all client-supplied copy and derive catalogue values from its price lines."""
from pathlib import Path
import html
import json
import re

ROOT = Path(__file__).resolve().parents[1]
source = (ROOT / 'content-source.md').read_text(encoding='utf-8-sig')
parts = re.split(r'^## ', source, flags=re.M)
sections = {}
for part in parts[1:]:
    title, body = part.split('\n', 1)
    sections[title.strip()] = body.strip()

def inline(text):
    return re.sub(r'\*\*(.*?)\*\*', r'<strong>\1</strong>', html.escape(text))

def render(text):
    result = []
    for block in re.split(r'\n\s*\n', text.strip().replace('**Prices and Duration:**\n-', '**Prices and Duration:**\n\n-')):
        if block.startswith('- '):
            result.append('<ul>' + ''.join('<li>' + inline(line[2:]) + '</li>' for line in block.splitlines() if line.startswith('- ')) + '</ul>')
        else:
            result.append('<p>' + inline(block).replace('\n', '<br>') + '</p>')
    return ''.join(result)

service_parts = re.split(r'^### ', sections['Our Services'], flags=re.M)
catalogue = []
detail_html = []
for index, part in enumerate(service_parts[1:]):
    title, body = part.split('\n', 1)
    title, body = title.strip(), body.strip()
    descriptions = []
    rows = []
    notes = []
    for block in re.split(r'\n\s*\n', body.replace('**Prices and Duration:**\n-', '**Prices and Duration:**\n\n-')):
        if block.startswith('- '):
            for line in block.splitlines():
                clean = line[2:].replace('**', '')
                match = re.match(r'(.+?): (From )?\$(\d+) AUD(?: — ([^.]+))?(?:\. (.*))?$', clean)
                assert match, clean
                label, prefix, price, duration, note = match.groups()
                rows.append(dict(label=label, price=int(price), fromPrice=bool(prefix), duration=duration, note=note))
        elif block == '**Prices and Duration:**':
            continue
        elif block.startswith('De-shedding and de-matting'):
            notes.append(block)
        else:
            descriptions.append(block)
    catalogue.append(dict(title=title, description='\n\n'.join(descriptions), rows=rows, notes=notes))
    detail_html.append(f'<details id="service-details-{index}"><summary>{html.escape(title)}<span aria-hidden="true">＋</span></summary><div class="service-full-copy">{render(body)}</div></details>')

page_path = ROOT / 'dist/index.html'
page = (ROOT / 'content-template.html').read_text(encoding='utf-8')
welcome = re.sub(r'^# Happy Tail Grooming\s*', '', parts[0]).strip()
welcome_html = '<section class="welcome section wrap" id="our-story" aria-labelledby="welcome-heading"><p class="eyebrow">Welcome to Happy Tail Grooming</p><h2 id="welcome-heading">More than grooming. A place to feel at home.</h2><div class="welcome-copy">' + render(welcome) + '</div></section>\n'
page = page.replace('<section class="services wrap section"', welcome_html + '<section class="services wrap section"', 1)
intro = service_parts[0].strip()
page = page.replace('From a full groom to a quick refresh, we offer a range of grooming<br class="desktop"> services tailored to your pet’s needs.', html.escape(intro))
page = page.replace('<div class="extra-service-heading">', '<div class="service-details"><h3>What’s included in each service</h3><p>Explore our full service descriptions, prices and appointment times.</p>' + ''.join(detail_html) + '</div><div class="extra-service-heading">', 1)
page = page.replace('Choose the service and your pet’s size<br>to see the reference price.', 'Choose a service to see prices and appointment durations.')
page = page.replace('Indicative prices from the supplied design.<br>Final quote confirmed before your appointment.', 'All prices in AUD.<br>De-shedding and de-matting require a visual assessment to confirm the final price.')
page = page.replace('<div class="price-grid"></div>', '<div class="price-grid" id="price-results" role="tabpanel" aria-label="Service prices"></div>')
page = page.replace('A little care for every size. All prices in AUD.', 'Prices and appointment durations for Full Groom. All prices in AUD.')
page = page.replace('A look at some of our happy clients!', html.escape(sections['Gallery']))
about_key = next(key for key in sections if key.startswith('Meet Adiléia'))
about = '<section class="about section" id="about"><div class="wrap about-grid"><div class="about-photo"><img src="Img/About Us.avif" alt="Adiléia at Happy Tail Grooming" loading="lazy"><span>Made with love, always. ♡</span></div><div><p class="eyebrow">About me</p><h2>' + html.escape(about_key) + '</h2><div class="about-full-copy">' + render(sections[about_key]) + '</div></div></div></section>'
page = re.sub(r'<section class="about section".*?</section>', lambda _: about, page, count=1, flags=re.S)
contact = '<section class="booking-contact section wrap" id="contact"><div class="booking-copy"><p class="eyebrow">A fresh look. A happy tail.</p><h2>Book Online</h2>' + render(sections['Book Online']) + '<button class="button book">Plan an appointment →</button><p class="small">Online booking confirmation is not available on this website yet. The form prepares a request for you to download and share with the salon. Please call to confirm availability.</p></div><div class="contact-card"><p class="eyebrow">We’d love to meet you</p><h2>Contact Us</h2>' + render(sections['Contact Us']) + '<a class="button outline" href="tel:+61404121737">Call 0404 121 737</a><a class="maps-link" href="https://maps.app.goo.gl/u2i7U7gmw1y3dLdB6" target="_blank" rel="noopener noreferrer">Find us on Google Maps ↗</a></div></section>'
page = re.sub(r'<section class="contact wrap section".*?</section>', lambda _: contact, page, count=1, flags=re.S)
page = page.replace('<script src="app.js"></script>', '<script src="catalogue-data.js"></script><script src="app.js"></script>')
page = page.replace('<p class="eyebrow">Our services</p>', '<p class="eyebrow">Our Services</p>')
# Let the spa lead the page, while keeping complete supporting information accessible.
spa = re.search(r'<section class="spa section".*?</section>', page, flags=re.S).group(0)
page = page.replace(spa, '', 1)
spa = spa.replace('<p class="eyebrow">A little extra love & pampering</p>', '<span class="signature-badge">The Happy Tail difference</span><p class="eyebrow">A little extra love & pampering</p>', 1)
why = re.search(r'<section class="why section wrap".*?</section>', page, flags=re.S).group(0)
page = page.replace(why, '', 1)
page = page.replace('<section class="welcome section wrap"', why + '\n' + spa + '\n<section class="welcome section wrap"', 1)
page = page.replace('<a class="button outline" href="#services">▷ &nbsp; Our Services</a>', '<a class="button outline hero-spa-link" href="#spa">♡ &nbsp; Explore Our Spa</a>', 1)
page = page.replace('<p class="eyebrow">Professional pet grooming</p>', '<p class="eyebrow">Professional pet grooming & spa</p>', 1)
page = page.replace('<a href="#spa">Spa</a>', '<a class="nav-spa" href="#spa">Spa <span aria-hidden="true">♡</span></a>', 1)

def compact_welcome(match):
    paragraphs = re.findall(r'<p>.*?</p>', match.group(1), flags=re.S)
    assert len(paragraphs) == 4
    return '<div class="welcome-copy">' + paragraphs[1] + '<details class="copy-details"><summary>Our approach to loving care <span aria-hidden="true">＋</span></summary>' + paragraphs[2] + '</details><div class="welcome-signature">' + paragraphs[0] + paragraphs[3] + '</div></div>'
page = re.sub(r'<div class="welcome-copy">(.*?)</div>', compact_welcome, page, count=1, flags=re.S)

def compact_about(match):
    paragraphs = re.findall(r'<p>.*?</p>', match.group(1), flags=re.S)
    assert len(paragraphs) == 6
    return '<div class="about-full-copy">' + ''.join(paragraphs[:2]) + '<details class="copy-details"><summary>Read Adi’s full story <span aria-hidden="true">＋</span></summary>' + ''.join(paragraphs[2:5]) + '</details>' + paragraphs[5] + '</div>'
page = re.sub(r'<div class="about-full-copy">(.*?)</div>', compact_about, page, count=1, flags=re.S)
page_path.write_text(page, encoding='utf-8')
(ROOT / 'dist/catalogue-data.js').write_text('// Derived from the client-supplied content-source.md. Prices in AUD.\nwindow.groomingCatalogue = ' + json.dumps(catalogue, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')

# Compare every content line, including all original price lines, to public HTML.
plain_html = html.unescape(re.sub(r'<[^>]+>', ' ', page))
normalise = lambda text: ' '.join(text.split())
plain_html = normalise(plain_html)
missing = []
checked = 0
for line in source.splitlines():
    clean = re.sub(r'^#{1,3}\s+|^-\s+', '', line).replace('**', '').strip()
    if clean:
        checked += 1
        if normalise(clean) not in plain_html:
            missing.append(clean)
assert not missing, missing
assert [len(s['rows']) for s in catalogue] == [6, 6, 6, 2, 4]
report = f'''# Conferência de conteúdo — Happy Tail Grooming

Texto de referência: content-source.md (enviado pelo usuário).

Resultado: {checked}/{checked} linhas de conteúdo presentes no HTML público, incluindo textos completos e listas de preços. Valores e durações também alimentam a tabela interativa.

| Conteúdo | Local no site |
| --- | --- |
| Apresentação, missão, produtos hipoalergênicos e cuidado individual | Our Story |
| Full Groom: descrição e 6 valores/durações | Services e Price List |
| Wash and Tidy: descrição e 6 valores/durações | Services e Price List |
| Wash and Dry: descrição e 6 valores/durações | Services e Price List |
| Cat Grooming e alternativa sem água: 2 valores/durações | Services e Price List |
| 4 adicionais, valores iniciais e condições | Services e Price List |
| Biografia completa da Adi | About |
| Apresentação da galeria | Gallery |
| Texto de agendamento | Book Online |
| Endereço, telefone e horário de segunda a sábado, 8h–16h | Contact Us |

Limitação funcional: o formulário continua gerando uma solicitação local; não confirma reservas. Essa condição aparece junto do texto de agendamento.

As seções de spa, cuidados especiais e avaliações foram preservadas.
'''
(ROOT / 'CONTENT-AUDIT.md').write_text(report, encoding='utf-8')
print(f'PASS: {checked}/{checked} content lines preserved; 24 price entries derived from source.')
