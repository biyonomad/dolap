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

- The interface language is currently Turkish.
- The app was written for the Claude artifact runtime. There, cloud storage, AI tagging and suggestions, and macOS desktop features (Apple background removal, product import from links, price tracking) are enabled. Outside that environment the AI and macOS features are disabled, while the wardrobe and the outfit board keep working locally.

## License

MIT, see `LICENSE`.
