# CRKC Endurance Rules Extract

Source: `2025CRKC卡丁车超级联赛-武汉站秩序册.pdf`

This document extracts the rules that affect strategy, data modeling, alerts, and validation. It is not a replacement for the official order book.

## Entertainment Kart Endurance

- Team size: 2 to 6 drivers.
- Race format: 6 hours plus 1 lap.
- Official practice: 30 minutes.
- Qualifying: 10 minutes.
- Race start: standing start.
- Ballast target: all drivers average 75 kg with equipment.
- Kart ballast cap: 25 kg. Weight above target does not require ballast.
- Every registered driver must drive.
- Drivers under 55 kg with equipment may not drive more than twice the minimum required time.
- At least 8 stints are required in the 6-hour race.
- This means at least 7 driver changes.
- Each driver change requires a mandatory 2-minute pit stop.
- Pit stop time starts when the kart crosses pit-in line and ends when it crosses pit-out line.
- Late timing board time counts toward the first driver's drive time.
- Incidents, kart faults, blocked track, and red flag stoppages are counted inside total race time.
- If kart speed differs by more than 2 seconds per lap in official practice, a team may request a spare kart check/change. False claims can result in a 2-lap penalty.
- Kart mechanical fault during race may allow a spare kart change. If other teams are queued for driver changes, only the original driver may continue after the kart change in some situations.
- If all required driver changes are complete and a kart fault occurs, a kart change may not require another 2-minute wait.

## Entertainment Kart Driver Time Limits

For a 6-hour race:

| Drivers | Max total drive time per driver | Min total drive time per driver | Max single stint |
|---:|---:|---:|---:|
| 2 | 270 min | 110 min | 70 min |
| 3 | 240 min | 80 min | 70 min |
| 4 | 180 min | 65 min | 70 min |
| 5 | 144 min | 56 min | 70 min |
| 6 | 120 min | 50 min | 70 min |

The order book notes a 5-minute tolerance for 2-driver teams.

## GP MAX Endurance

- Team size: 2 to 4 drivers.
- Race format: 2 hours plus 1 lap.
- Official practice: 15 minutes.
- Qualifying: 10 minutes.
- Race start: rolling start.
- Ballast target: all drivers average 75 kg with equipment.
- Kart ballast cap: 20 kg.
- Fueling is performed by the team.
- Every registered driver must drive.
- 2-hour race requires 4 stints.
- At least 4 stints are required, meaning at least 3 driver changes.
- Driver total drive time: minimum 20 minutes, maximum 60 minutes per driver.
- Each pit stop for driver change or refueling requires stopping at the designated area, stopped engine, and a mandatory 2-minute stop.

## Flags And Race State

- Yellow flag:
  - Static yellow means incident ahead; drivers must slow and must not overtake.
  - Waved yellow means danger ahead; leave room and do not overtake.
  - Full course yellow can be shown when rescue starts moving an incident kart. No overtaking until cleared.
- Green flag:
  - Session start or incident cleared.
- Red flag:
  - Race is stopped.
  - Drivers must slow, no overtaking, return to start area, stop and switch off engine.
  - Restart order is based on the lap before the red flag.
  - Lead gaps may be reset.
  - If 70% of the race has been completed, organizers may finish the race using the lap before the red flag.
  - In endurance, a kart already inside pit lane and preparing a driver change counts as having completed that mandatory stop. A teammate only holding a pit board while the kart is not yet in pit lane does not count.
- Blue flag:
  - In endurance final phase, shown to lapped traffic that cannot unlap itself and is blocking leaders.

## Pit Lane And Penalty-Relevant Rules

- Pit entry/exit requires hand signal before entering.
- Kart must stop at designated pit service position before entering pit lane.
- Pit entry/exit white lines must not be crossed.
- Pit lane overtaking is forbidden.
- Failure to stop, line crossing, or pit lane overtaking can each cost 1 lap.
- Driver change without sign-in costs 1 lap.
- Queue jumping in driver-change queue costs 3 laps.
- Entering pit lane without completing driver change can cost 1 lap.
- Pit-in to pit-out registration time above 5 minutes can cost 1 lap.
- A team member must hold the team board and queue before the kart enters for driver change.
- The same driver may not replace themselves.
- A slow kart alone is not considered unable to continue; direct pit entry for driver change without queue/board can be penalized.

## Pit Stop Under-Time Penalties

For both entertainment kart and GP MAX endurance, if mandatory 2-minute pit stop time is short:

| Missing time | Penalty |
|---:|---:|
| up to 10 sec | 1 lap |
| up to 20 sec | 2 laps |
| up to 30 sec | 3 laps |
| up to 40 sec | 4 laps |

Penalty continues in the same pattern.

## Entertainment Kart Stint Over-Time Penalties

If max single-stint time is exceeded:

| Single stint time | Penalty |
|---:|---:|
| under 75 min | 1 lap |
| under 80 min | 2 laps |
| under 85 min | 3 laps |
| under 90 min | 4 laps |

Penalty continues in the same pattern.

## Driver Time Penalties

- GP MAX endurance: if a driver's total time is above or below the required range, each affected driver costs 3 laps.
- Entertainment kart endurance: if a driver's minimum total time is short, penalty is 1 lap per 10 minutes short, continuing upward.

## Strategy Implications

- The live dashboard must treat rule compliance as a hard constraint, especially:
  - Minimum total drive time for every registered driver.
  - Maximum total drive time for every driver.
  - Maximum single-stint time.
  - Minimum stint count.
  - Mandatory 2-minute pit duration.
  - No same-driver replacement.
  - Red flag pit-count edge case.
- Strategy recommendations should calculate remaining legal combinations first, then optimize for pace.
- For entertainment kart races, kart performance matters because the race uses shared/rotating karts and kart changes can be rule-sensitive.
- The app should track kart ID, kart pace estimate, and whether the current kart is in the fast, neutral, or slow kart pool.
- Yellow/red flags affect overtaking, pace, pit timing, and whether gaps are meaningful.
- Since stoppages count toward race time, countdown remains active during incidents unless the organizer explicitly changes timing.

