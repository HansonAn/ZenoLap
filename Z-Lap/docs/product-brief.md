# 4T Kart Endurance Strategy App Product Brief

## Goal

Build a web-based race strategy console for 4T kart endurance teams. The first production target is a browser app suitable for laptop and iPad use, with a later path toward a packaged desktop/tablet app.

The app helps a team manager plan, monitor, adjust, and review endurance race strategy for one or two team entries under the same manager.

## Primary Users

- Team manager: creates pre-race strategy, monitors race execution, makes strategy calls.
- Drivers: view stint order, remaining driving obligations, and upcoming stint timing.
- Race analyst or assistant: records lap times, pit stops, flags, kart changes, fuel/oil state, and opponent moves.

## Core Jobs

- Pre-race planning:
  - Configure race format and rules.
  - Enter driver weights, expected pace, consistency, and stint limits.
  - Build stint plans by time or by lap count.
  - Plan one or two related team entries together.
  - Generate a stint table and compliance checklist.

- Live race control:
  - Show race countdown and estimated laps remaining.
  - Track current driver, stint elapsed time, total driver time, required remaining time, pit window, and next driver.
  - Compare planned strategy against actual progress.
  - Track lap times, running position, gaps, fuel/oil state, kart performance, pit time, and opponent pit stops.
  - Record yellow flag, red flag, incident, kart fault, and penalty events.
  - Recommend pit timing, next driver, and alternative strategy options.
  - Alert the manager when a rule limit, minimum drive time, pit window, or strategic opportunity is approaching.

- Multi-team strategy:
  - Support a manager controlling two team entries.
  - Avoid illegal or risky same-driver conflicts across entries when rules allow shared drivers.
  - Monitor both entries on one pit-wall dashboard.
  - Compare team A and team B strategy contribution to the overall team goal.

- Post-race review:
  - Import or enter full lap data and final results.
  - Review planned vs actual stint execution.
  - Analyze driver pace, kart pace, pit stop loss, flag impact, penalties, and opponent strategy.

## MVP Scope

The first working web version should include:

- Chinese/English language switch.
- Race setup wizard:
  - Race type: CRKC entertainment kart endurance, CRKC GP MAX endurance, or custom.
  - Race duration, extra finish lap, min stint count, mandatory pit duration.
  - Driver count and rule constraints.
- Driver management:
  - Name, number, equipped weight, target ballast group, expected lap time, consistency, fatigue notes.
- Team management:
  - One or two team entries under one manager.
  - Shared driver pool option.
- Strategy builder:
  - Plan by stint duration or target lap count.
  - Driver order, planned kart notes, planned pit time, planned fuel/oil actions.
  - Rule validation and warnings.
- Live dashboard:
  - Race countdown.
  - Current stint timer.
  - Planned vs actual timeline.
  - Driver drive-time compliance.
  - Pit countdown and next-driver recommendation.
  - Manual lap entry and pit event entry.
- Strategy recommendation:
  - Keep planned strategy by default.
  - Suggest alternatives when flags, kart pace, pit loss, driver pace, or opponent stops change the expected result.
  - Require manager confirmation before switching strategy.
- Review page:
  - Stint table, lap chart, pit stop chart, driver pace chart, and basic variance notes.

## Timing System Integration

The app should be designed with three ingestion modes:

- Manual mode: manager or assistant records lap time, position, pit in/out, flag state, and notes.
- File import mode: upload CSV/XLSX exported from the timing system after or during the race.
- Live integration mode: connect to a timing provider if the organizer exposes a local network feed, public timing page, API, websocket, or export endpoint.

Current uncertainty: the CRKC order book names a timing supervisor but does not specify a public timing API or timing provider. Live integration is likely possible only if the organizer or timing vendor provides one of:

- Official API credentials.
- Local timing feed on the circuit network.
- Public live timing URL with permission to poll.
- Race result export files at regular intervals.

Until confirmed, MVP should be built with manual entry and import first, while keeping the data model ready for live adapters.

## Proposed Product Shape

Main pages:

- Dashboard: race control view for active race.
- Strategy: pre-race stint planning and alternative plans.
- Drivers: driver pool and pace profiles.
- Teams: team entries, shared driver rules, ballast summary.
- Rules: race format and compliance settings.
- Data: lap import/export and live timing connection status.
- Review: post-race analysis.

## Decision Points Before Coding

1. Should the first implemented race preset target entertainment kart 6-hour endurance first, GP MAX 2-hour first, or both?
2. Should MVP use local browser storage only, or include a backend database from the start?
3. Should live timing integration be deferred until we know the timing provider, or should we add a generic polling adapter UI now?
4. Should the first deploy target be a simple static/Vercel-style frontend, or a full-stack app with login and team accounts?

