# МяуCraft · Боря Edition

[Открыть сайт](https://proximitydevproject.github.io/BorysMineSite/) · Сайт о моде для Minecraft Java 1.21.1. [Скачать релиз 2.1.0](https://github.com/ProximityDevProject/BoryaMine/releases/tag/v2.1.0-r2) · [Мобильный вид](preview-mobile.png)

![Главная страница](preview.png)

## Разделы

- Главная — знакомство и быстрые переходы.
- Про Борю — восемь характеров, записи мяуканья и мурлыканья, факты о кошках.
- Дом в 3D — вращение мышью, пальцем и стрелками, просмотр интерьера, 296 блоков из [игрового чертежа](https://github.com/ProximityDevProject/BoryaMine/blob/main/house.csv) и список запасов. Отметки сохраняются в localStorage.
- Дневник — шесть глав, развязки и восемь личных заметок в браузере с выгрузкой в TXT.
- Галерея — фильтры, просмотр крупным планом, листание пальцем, стрелки и Escape.
- Справочник — поиск по игровым механикам и инструкции.
- Скачать — проверенные ссылки на JAR и ZIP, локальная проверка SHA-256 и установка.

## GitHub Pages

Сайт публикуется из корня ветки main. Все страницы используют светлую и тёмную темы. Ручной выбор, записи и список материалов хранятся в браузере.

## Разработка

Готовые HTML-документы находятся в корне. Общий каркас и шаблоны страниц лежат в tools/templates, тексты справочника в tools/guide.json. После изменения шаблонов запустите команды из корня проекта и добавьте обновлённые документы в коммит.

```sh
python3 -m pip install -r tools/requirements.txt
python3 tools/build.py
python3 tools/check.py
python3 -m http.server 8080
```

Откройте http://localhost:8080/. Стили, изображения, скрипты, шрифты и аудио находятся в assets. Внешние библиотеки для просмотра не требуются.

Разработчик доработки — GG_godd. Автор оригинального мода — DoNila. [Источники звуков](assets/audio/credits.txt) · [Pixelify Sans](assets/fonts/Pixelify-OFL.txt) · [Rubik](assets/fonts/Rubik-OFL.txt)
