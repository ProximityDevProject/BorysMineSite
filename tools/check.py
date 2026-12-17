"""Validate generated documents, including fragment links, without external services."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

root = Path(__file__).resolve().parent.parent

class Page(HTMLParser):
    def __init__(self,path):
        super().__init__()
        self.ids = set()
        self.urls = []
        self.feed(path.read_text())
        self.close()

    def handle_starttag(self, tag, attribs):
        for key, value in attribs:
            if key == 'id':
                assert value not in self.ids, f'Duplicate ID {value}'
                self.ids.add(value)
            if key in ['href', 'src']:
                self.urls.append(value)

docs = {file:Page(file) for file in root.glob('*.html')}
assert len(docs) == 7
for file, page in docs.items():
    for link in page.urls:
        uri = urlsplit(link)
        if uri.scheme:
            assert uri.scheme == 'https'
            continue
        assert not uri.path.startswith('/')
        target = root/uri.path if uri.path else file
        assert target.is_file(), f'{file.name}: {link}'
        if uri.fragment:
            assert uri.fragment in docs[target].ids, f'{file.name}: {link}'
print(f'Validated {len(docs)} pages and {sum(len(p.urls) for p in docs.values())} references')
