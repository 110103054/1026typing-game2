# Typing Game for Kids

A simple browser-based English typing game designed for children under 12. Includes 10 levels of increasing difficulty and adjustable speed control.

## Features

- 10 levels with curated word lists
- Adjustable speed slider (0.5× to 2×)
- Score tracking and end-game summary
- Kid-friendly interface

## Getting Started Locally

1. Clone the repository (after pushing):

```bash
git clone https://github.com/110103054/1023typing-game.git
cd 1023typing-game
```

2. Open `index.html` in your browser, or serve locally:

```bash
# Using Python 3
python -m http.server 8080
# Then visit http://localhost:8080
```

## Deploying to GitHub Pages

GitHub Pages can host this static site for free.

1. Push the project to GitHub (see below).
2. In your repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose:
   - **Source**: Branch `main`
   - **Folder**: `/` (root)
4. Click **Save**. GitHub will build and publish the site at:

```
https://<your-username>.github.io/1023typing-game/
```

## Push Local Project to GitHub

```bash
# Inside project root
cd /path/to/typing-game

git init                   # if not already a git repo
git remote add origin https://github.com/110103054/1023typing-game.git

git add .                  # stage all files
git commit -m "Initial commit: add typing game"

git branch -M main         # ensure branch is 'main'
git push -u origin main    # push to GitHub (enter credentials/token if prompted)
```

## License

MIT
