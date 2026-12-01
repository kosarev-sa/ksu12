# КСЮША • 12 • Too Stranger Things

Мультимедийный сайт-подарок на 12-летие Ксюши (11 декабря). Полностью статический — без сервера, сборки и зависимостей. Готов к публикации на **GitHub Pages**.

## Что внутри

- **Письмо будущей Ксюше** — с колким семейным юмором
- **Досье № 012** — секретные факты (смешные карточки)
- **Хроника: 6 сезонов** — все 34 фотографии из семейного архива с подписями
- **«Слишком странные вещи-6»** — архивная кассета с видеороликом к 11-летию
- **Изнанка** — секция с пасхалкой «Перевернуть мир» (кнопка)
- **Пожелания** и финал с неоновой надписью

Палитра: нежно-розовый × чёрный × сиреневый, акценты — красный неон в стиле Stranger Things.

## Структура

```
ksyusha-site/
├── index.html          — вся разметка
├── css/style.css       — стили
├── js/main.js          — гирлянда, споры, лайтбокс, отсчёт, пасхалка
├── fonts/              — шрифты (Yeseva One, Caveat, Rubik), работают офлайн
├── media/photos/       — 34 фото (сжаты до 1600px)
├── media/videos/       — «Too Stranger Things 6» (mp4)
└── stickers/           — AI-стикеры: сердечко, свинка, лабубу, котик, торт-12,
                          подарок, Демогоргон, неоновое 011
```

## Публикация на GitHub Pages (бесплатно)

1. Создайте на github.com **публичный** репозиторий, например `ksyusha-12`.
2. В Git Bash:

```bash
cd /c/Users/super/Desktop/Проекты/Ksu12/ksyusha-site
git init
git add .
git commit -m "Ksyusha 12 — birthday site"
git branch -M main
git remote add origin https://github.com/kosarev-sa/ksyusha-12.git
git push -u origin main
```

3. На GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. Через 1–2 минуты сайт будет доступен: `https://kosarev-sa.github.io/ksyusha-12/`

### Лимиты GitHub Pages (с запасом)

- размер сайта: до 1 ГБ (наш сайт ≈ 18 МБ), файл до 100 МБ;
- трафик: 100 ГБ/мес;
- на бесплатном тарифе репозиторий публичный — код и фото видны всем, у кого есть ссылка.

## Как обновить

Изменили файл → `git add . && git commit -m "update" && git push` — Pages перезапустится автоматически.
