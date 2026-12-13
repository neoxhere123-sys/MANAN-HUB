# MANAN HUB

A personal, static photo and video gallery built with HTML, CSS, and vanilla JavaScript. It has no build step or backend.

## Features

- **Home:** featured photo cards with an image viewer.
- **Photos:** browse the photo collection and open images in a dialog.
- **Videos:** watch the collection with native browser video controls.
- **TV-remote navigation:** use the arrow keys to move focus between links, cards, and controls; press Enter to activate the focused item.
- **Keyboard and motion support:** photo dialogs can be dismissed with Escape, and animations respect the system's reduced-motion preference.

## Project files

- `index.html` — home page and featured gallery
- `pictures.html` — photo gallery
- `videos.html` — video gallery
- `remote.js` and `remote.css` — shared keyboard navigation and focus styles
- `database/` — image and video assets used by the pages
- `favicon.png` — site icon

## Run locally

From the project directory, start a local static web server:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. Stop the server with Ctrl+C.

## Publish with GitHub Pages

1. Push the project to the `main` branch of the GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/(root)`, then save.
5. After deployment, the site will be available at `https://neoxhere123-sys.github.io/MANAN-HUB/`.

The site and media in the public repository are publicly accessible. Only publish photos and videos you intend to share.
