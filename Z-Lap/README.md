# Z-Lap Strategy Console

4T kart endurance strategy console for team managers.

Current milestone: demo/internal-test static web MVP for configurable 4T kart endurance strategy.

## Demo Notice

- This demo stores data only in the current browser via `localStorage`.
- It is not connected to a live timing system.
- Forecasts and recommendations are strategy references only, not official race control or timing data.
- Export a JSON backup before changing devices, clearing browser data, or sharing test runs.

## Run Locally

From this folder:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

The app currently stores data in browser `localStorage`.

## Static Deployment

This prototype is a zero-build static site.

- Deploy the repository root as the static site directory.
- Entry file: `index.html`.
- Build command: none.
- Suitable hosts: Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static web server.
- For local preview after deployment changes, run `python3 -m http.server 4173`.

### Domain

Target demo domain: `zenolap.cn`.

- Vercel/Netlify/Cloudflare Pages: add `zenolap.cn` as a custom domain in the hosting dashboard, then set DNS records as requested by that platform.
- GitHub Pages: this repo includes `CNAME` with `zenolap.cn`; point DNS to GitHub Pages according to GitHub's Pages instructions.

## Included In This MVP

- Chinese/English language switch.
- Fully editable race rules, with file import as a pre-fill step and a CRKC 6-hour template available as one preset.
- Two-team manager dashboard.
- Race countdown and current stint timing.
- Driver management with weight, pace, consistency, and notes.
- Driver and team add/delete controls.
- Stint strategy table with duration/lap targets.
- Strategy timeline with pit markers, team comparison, and driver time compliance.
- Joint strategy conflict detection for shared-driver stint overlap and clustered pit windows.
- Conflict repair suggestions for replacement drivers and pit-window spacing.
- Clickable candidate strategy preview that does not overwrite the current stint plan.
- Candidate preview comparison for conflict count, rule-risk count, and driver time deltas.
- Rule validation for stint count, driver time, max stint length, and same-driver replacement.
- Rule-file upload workflow with auto summary, editable parsed parameters, manual notes, and manager confirmation.
- Green/yellow/red flag buttons with live race state.
- Manual lap and pit event recording.
- Structured live lap and pit entry by team/driver, with actual pace feeding projections and alerts.
- Recent event stream with undo for the latest manual lap/pit record.
- Live warnings for short pit stops and recent pace drop over the last three laps.
- Pit wall side rail for data-source labels, kart condition, next pit windows, and flag response notes.
- Kart condition assessment panel with suggested fast/neutral/slow state, confidence, sample count, and manager confirmation.
- Timing Adapter layer that normalizes manual input, CSV, and future API/WebSocket feeds into one internal record format.
- Opponent watch module for coarse position/pace/gap/pit observations with interval-based finish lap forecasting.
- Settings module with quick-start tutorial, demo limitations, deployment notes, and JSON backup/restore.
- CSV lap import placeholder.
- Basic post-race review summary.

## Next Engineering Step

When a package manager is available, migrate this static prototype to:

```text
React + TypeScript + Vite
```

The current state shape in `src/app.js` is intentionally structured so it can become typed domain models later.
