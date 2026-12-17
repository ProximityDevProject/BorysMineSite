"""Generate the plain HTML documents served by GitHub Pages."""
import json
from pathlib import Path
from jinja2 import Environment, FileSystemLoader, StrictUndefined

tools = Path(__file__).resolve().parent
env = Environment(loader=FileSystemLoader(tools / 'templates'), autoescape=True,
                  undefined=StrictUndefined, trim_blocks=True, lstrip_blocks=True)
pages = dict(index='Главная', friend='Про Борю', house='Дом в 3D', journal='Дневник',
             gallery='Галерея', guide='Справочник', download='Скачать')
shots = [
    ('hill', 'У дома на реке', 'Мир', 'Склон с цветами, Боря и его дом. Кадр снят с Complementary Unbound.'),
    ('menu', 'Главное меню', 'Интерфейс', 'Лапки на кнопках и фирменная надпись By GG_godd.'),
    ('home2', 'Дневник Бори', 'Интерфейс', 'Настроение, запасы сил и прогресс строительства по клавише J.'),
    ('story','Маяки тихой долины','Интерфейс','Первая улика и начало пути Искры.'),
    ('scarf','Алый шарф','Гардероб','Заверши первую главу у переправы.'),
    ('bow','Морской бант','Гардероб','Награда за вторую главу.'),
    ('star','Золотая звезда','Гардероб','Память о маяках долины.'),
    ('annex','Улучшения дома','Интерфейс','Три проекта и списки материалов.'),
    ('memo','Личный дневник','Интерфейс','Восемь листов для заметок в мире.'),
    ('home1', 'Работа над стенами', 'Стройка', 'Панель в левом верхнем углу показывает, сколько блоков уже на месте.'),
    ('home3', 'Готовый дом', 'Стройка', 'Крыльцо, чердачное окно и дымоход. Снимок без шейдеров.'),
    ('home4', 'Внутри дома', 'Стройка', 'Белая кровать, фонари, ковёр, рабочее место и две бочки.')
]
guide = json.loads((tools / 'guide.json').read_text())
for name, title in pages.items():
    doc = env.get_template(name+'.html').render(name=name, title=title, pages=pages,
              shots=shots, guide=guide, release='https://raw.githubusercontent.com/ProximityDevProject/BoryaMine/v2.1.0-r2/dist/Borya-Journey-2.1.0')
    (tools.parent / (name+'.html')).write_text(doc+'\n')
