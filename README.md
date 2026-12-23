# COVID-19 India Dashboard

A React and TypeScript dashboard for browsing COVID-19 statistics across Indian states and union territories.

## Features

- View confirmed, active, recovered, and deceased case totals.
- Search and sort states and union territories.
- Open state pages with district statistics and timeline charts.
- Browse COVID-19 FAQs and factoids.
- Share application data and selections through React Context.

## Tech stack

- React and TypeScript
- Vite
- React Router
- styled-components
- Recharts

## Getting started

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

## Available scripts

```powershell
npm run build
npm run lint
npm run preview
```

## Routes

- `/` — Dashboard
- `/about` — FAQs and factoids
- `/state/:stateCode` — State statistics, district data, and charts

## Data source

The dashboard fetches data from the CCBP public APIs:

- `https://apis.ccbp.in/covid19-state-wise-data`
- `https://apis.ccbp.in/covid19-faqs`
- `https://apis.ccbp.in/covid19-timelines-data`

Internet access is required for live data.

## Deploy to GitHub Pages

The GitHub Actions workflow builds and deploys the site when changes are pushed to `main` or `master`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The project site will be available at:

`https://mdshakee1k.github.io/Covid-Dashboard/`

Routes use hash URLs, such as `https://mdshakee1k.github.io/Covid-Dashboard/#/about`, so refreshing a route works on GitHub Pages.
