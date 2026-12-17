"""Generate the plain HTML documents served by GitHub Pages."""
import json
from pathlib import Path
from jinja2 import Environment, FileSystemLoader, StrictUndefined

tools = Path(__file__).resolve().parent
env = Environment(loader=FileSystemLoader(tools / 'templates'), autoescape=True,
                  undefined=StrictUndefined, trim_blocks=True, lstrip_blocks=True)
pages = dict(index='Главная', friend='Про Борю', house='Дом в 3D',
             gallery='Галерея', guide='Справочник', download='Скачать')
shots = [
    ('hill', 'У дома на реке', 'Мир', 'Склон с цветами, Боря и его дом. Кадр снят с Complementary Unbound.'),
    ('menu', 'Главное меню', 'Интерфейс', 'Лапки на кнопках и фирменная надпись By GG_godd.'),
    ('home2', 'Дневник Бори', 'Интерфейс', 'Настроение, запасы сил и прогресс строительства по клавише J.'),
    ('home1', 'Работа над стенами', 'Стройка', 'Панель в левом верхнем углу показывает, сколько блоков уже на месте.'),
    ('home3', 'Готовый дом', 'Стройка', 'Крыльцо, чердачное окно и дымоход. Снимок без шейдеров.'),
    ('home4', 'Внутри дома', 'Стройка', 'Белая кровать, фонари, ковёр, рабочее место и две бочки.')
]
guide = json.loads((tools / 'guide.json').read_text())
for name, title in pages.items():
    doc = env.get_template(name+'.html').render(name=name, title=title, pages=pages,
              shots=shots, guide=guide, release='https://raw.githubusercontent.com/ProximityDevProject/BoryaMine/v2.0.0/dist/Borya-Journey-2.0.0')
    (tools.parent / (name+'.html')).write_text(doc+'\n')
