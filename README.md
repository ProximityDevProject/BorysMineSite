# МяуCraft · Боря Edition

Сайт о моде для Minecraft Java 1.21.1. [Скачать релиз 2.1.0](https://github.com/ProximityDevProject/BoryaMine/releases/tag/v2.1.0) · [Мобильный вид](preview-mobile.png)

![Главная страница](preview.png)

## Разделы

- Главная — знакомство и быстрые переходы.
- Про Борю — восемь характеров, записи мяуканья и мурлыканья, факты о кошках.
- Дом в 3D — вращение мышью, пальцем и стрелками, просмотр интерьера, 296 блоков из [игрового чертежа](https://github.com/ProximityDevProject/BoryaMine/blob/main/house.csv) и список запасов. Отметки сохраняются в localStorage.
- Дневник — шесть глав, развязки и восемь личных заметок в браузере.
- Галерея — фильтры, просмотр крупным планом, стрелки и Escape.
- Справочник — поиск по игровым механикам и инструкции.
- Скачать — проверенные ссылки на JAR и ZIP, контрольные суммы и установка.

## GitHub Pages

В [Settings → Pages](https://github.com/ProximityDevProject/BorysMineSite/settings/pages) выберите Deploy from a branch, ветку main и каталог / (root). После сохранения и успешной сборки сайт доступен по адресу https://proximitydevproject.github.io/BorysMineSite/. Все пути к локальным файлам относительные, для публикации не нужна сборка на сервере.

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
