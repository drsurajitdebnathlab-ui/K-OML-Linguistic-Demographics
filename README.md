# K&OML Linguistic Demographics – Tripura

React + Vite dashboard for the SDN Analytics Lab, based on the dashboard source supplied by the project owner.

## GitHub Pages deployment

This project is configured for the repository:

`K-OML-Linguistic-Demographics`

Expected published URL:

https://drsurajitdebnathlab-ui.github.io/K-OML-Linguistic-Demographics/

### Deploy from a new GitHub repository

1. Create a **public** repository named exactly `K-OML-Linguistic-Demographics` under `drsurajitdebnathlab-ui`.
2. Extract this ZIP on your computer.
3. Open the extracted `K-OML-Linguistic-Demographics` folder.
4. Upload the **contents inside that folder** to the repository root. Do not upload the outer folder as an additional nested directory.
5. Commit the files to the `main` branch.
6. In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
7. Open **Actions** and wait for both the Build and Deploy jobs in **Build and deploy to GitHub Pages** to succeed.

The workflow at `.github/workflows/static.yml` installs dependencies, runs `npm run build`, and deploys the generated `dist` directory. Do not select “Deploy from a branch” for this project.

## Run locally (optional)

Install Node.js 20 or later, then run:

```bash
npm install
npm run dev
```

To create a production build locally:

```bash
npm run build
```

## Project structure

```text
.github/workflows/static.yml
src/App.jsx
src/main.jsx
src/index.css
index.html
package.json
vite.config.js
tailwind.config.js
postcss.config.js
.gitignore
.nojekyll
README.md
```

## Data note

The dashboard displays the data and explanatory text contained in the supplied source code. Please independently validate demographic figures and source references before using them for formal reporting or policy decisions.
