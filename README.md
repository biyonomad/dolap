# Dolap

English | [Türkçe](README.tr.md)

A personal digital wardrobe and outfit planner. A static web app (`index.html`, `styles.css`, `app.js`) with no build step and no dependencies to install.

![Dolap screenshot](docs/screenshot.png)

## Features

- **Wardrobe:** add pieces from photos, automatic background removal, manual touch-up brush, bulk import
- **Fabric:** read fiber composition and care instructions from a label photo
- **Outfit board:** drag, scale and rotate pieces, try them on over your own full-length photo
- **Saved outfits:** keep outfits and a wear history
- **Stylist:** outfit suggestions from your own wardrobe based on occasion and weather
- **Style analysis:** statistics and an AI style profile
- **Shopping:** wishlist, price tracking, sale radar

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Data is stored on your device in the browser (IndexedDB).

## Notes

- The interface is available in English and Turkish. It picks the language from your browser and you can switch with the TR/EN button in the header (or `?lang=en` / `?lang=tr` in the URL). Saved data is language independent. Translations live in `i18n.js`, so adding another language means adding one table.
- AI-generated text (item tags, style profile, outfit suggestions) is still written in Turkish for now.
- The app was written for the Claude artifact runtime. There, cloud storage, AI tagging and suggestions, and macOS desktop features (Apple background removal, product import from links, price tracking) are enabled. Outside that environment the AI and macOS features are disabled, while the wardrobe and the outfit board keep working locally.

## License

MIT, see `LICENSE`.
