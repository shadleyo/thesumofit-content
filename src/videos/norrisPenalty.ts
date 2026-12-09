// Sport, by the numbers: "Two points. One place." Norris's post-race penalty, Abu Dhabi GP, Sun 6 Dec 2026.
// CROSS-VERIFIED (see research/2026-12-09-sources.md):
//   Lap 57 of 58 (Sky; "penultimate lap" TSN, ESPN), Turn 6, Russell v Norris for P4. Stewards: Russell's front axle ahead of
//   Norris's mirror at the apex, a legitimate overtake (Racer, RacingNews365, crash.net). Norris left the track to avoid a
//   collision (stewards "accept this evidence as fact": F1.com, crash.net), rejoined 1.1s ahead, eased off over the next
//   seven corners to 0.3s, Russell repassed (F1.com, RN365, Racer, Sky). Team told him to stay ahead / hold station (Racer, RN365).
//   "a driver who leaves the track whilst defending, should generally concede the position"; penalty mitigated to 5s
//   (F1.com, RN365, crash.net, GPFans). P4 -> P5, Russell P4 (F1.com, Sky, ESPN, crash.net).
//   McLaren and Red Bull level before the race (TSN, GPFans); McLaren one ahead on the road, one behind after (Racer, Sky, ESPN).
//   Final 485 v 484 (GPFans, GPblog). Right of review lodged Tue 8 Dec under ISC Article 14 (F1.com, Sky, ESPN): pending.
// DIFFERS, shown as such: P3-v-P4 prize money — ~$9m (ESPN, TSN), ~$10m (Sky), ~$11m (GPFans).
// NOT used: Stella "no car is predominantly to blame" and Mekies quote (Sky only); "$95m" headline (PlanetF1, unexplained).
// Positions illustrative, not to scale. No view taken on the stewards' decision.
import type {BoardRecipe} from '../board';
import t from './NorrisPenalty.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const APEX = c(2, 1);       // front axle ahead of mirror
const OFF = c(3, 0);        // Norris off track
const REJOIN = c(3, 1);     // rejoins 1.1s ahead
const CLOSE = c(4, 1);      // gap falls to 0.3s
const PASS = c(4, 2);       // Russell passes
const GONE = S[6];          // cars leave for the numbers

export const norrisPenalty: BoardRecipe = {
  id: 'NorrisPenalty', audio: 'audio/NorrisPenalty.mp3', dur: END, series: 'Sport, by the numbers',
  pitch: 'track', trackLabel: 'Turn 6',
  match: 'Abu Dhabi Grand Prix · Sun 6 Dec 2026 · lap 57 of 58',
  note: "From the stewards' decision as reported by F1.com, Sky Sports, ESPN, RacingNews365 and others. Prize money: reports differ. Review pending at time of making. Positions illustrative, not to scale.",
  teams: {a: 'Norris · McLaren', b: 'Russell · Mercedes', aColor: '#FF8000'},
  dots: [
    {id: 'nor', team: 'a', label: 'NOR', until: GONE, ring: [OFF, REJOIN + 30],
      kf: [[S[0], 20, 16], [S[1], 20, 16], [S[2] - 10, 21, 10], [APEX, 22.5, 3.5], [OFF, 23, 3], [OFF + 30, 32.3, 1.5], [REJOIN - 10, 32.3, 0], [REJOIN + 20, 24, -1.5],
        [c(4, 0), 24, -1.5], [CLOSE, 23.5, -1], [PASS, 22, 1.5], [PASS + 40, 22.5, 3]]},
    {id: 'rus', team: 'b', label: 'RUS', until: GONE, ring: [APEX - 10, APEX + 50],
      kf: [[S[0], 13, 19], [S[1], 13, 19], [S[2] - 10, 12.5, 12], [APEX, 15, 3], [OFF, 15, 3], [REJOIN + 20, 15, 7.5],
        [c(4, 0), 15, 7.5], [CLOSE, 16, 2.5], [PASS, 15.5, -1], [PASS + 40, 15, -1.5]]},
  ],
  ball: [[0, 16, 10]],  // unused: no ball is drawn for pitch: 'track'
  captions: [
    {from: S[0], to: S[1], kicker: 'Abu Dhabi Grand Prix', lines: [{at: c(0, 0), text: 'One penalty'}, {at: c(0, 3), text: "Here's how it added up"}]},
    {from: S[1], to: S[2], kicker: 'The final race · lap 57 of 58', lines: [{at: c(1, 2), text: 'Russell attacks Norris'}, {at: c(1, 3), text: 'For P4 · into Turn 6'}]},
    {from: S[2], to: S[3], kicker: 'The stewards', lines: [{at: c(2, 1), text: 'Front axle ahead of mirror'}, {at: c(2, 2), text: 'A legitimate move'}]},
    {from: S[3], to: S[4], kicker: 'Norris', lines: [{at: c(3, 0), text: 'Off track, to avoid contact'}, {at: c(3, 1), text: 'Rejoins 1.1s ahead'}, {at: c(3, 2), text: 'Team: stay in front'}]},
    {from: S[4], to: S[5], kicker: 'Next seven corners', lines: [{at: c(4, 0), text: 'Norris backs off'}, {at: c(4, 1), text: 'Gap: 1.1s → 0.3s'}, {at: c(4, 2), text: 'Russell passes · last lap'}]},
    {from: S[5], to: S[6], kicker: "The stewards' ruling", lines: [{at: c(5, 0), text: 'Left the track defending'}, {at: c(5, 1), text: '"Should generally concede"'}]},
    {from: S[6], to: S[7], kicker: "Constructors' · P3", lines: [{at: c(6, 0), text: 'Level before the race'}, {at: c(6, 1), text: 'On the road: McLaren +1'}, {at: c(6, 2), text: 'Penalty: −2 points'}]},
    {from: S[7], to: S[8], kicker: 'Prize money · reports differ', lines: [{at: c(7, 0), text: 'P3 pays more than P4'}, {at: c(7, 1), text: 'How much? Three figures'}]},
    {from: S[8], to: S[9], kicker: 'Right of review · Article 14', lines: [{at: c(8, 0), text: 'Lodged by McLaren, 8 Dec'}, {at: c(8, 1), text: 'Pending at time of making'}]},
    {from: S[9], to: END + 30, kicker: 'The sum', lines: [{at: c(9, 0), text: 'One corner'}, {at: c(9, 1), text: 'Two points · one place'}]},
  ],
  overlays: [
    // the move at the apex
    {type: 'path', from: S[2], to: APEX + 20, pts: [[12.5, 12], [14, 7], [15, 3]], color: '#00D2BE'},
    {type: 'label', from: APEX, to: S[3], x: 18.8, y: -2.2, text: 'axle ahead of mirror', tone: 'navy', size: 28},
    // off track and back
    {type: 'zone', from: OFF, to: S[4], x: 31, y: -3, w: 2.7, h: 7.5},
    {type: 'path', from: OFF, to: S[4], pts: [[23, 3], [32.3, 1.5], [32.3, 0], [24, -1.5]], color: '#E10600'},
    {type: 'label', from: OFF + 20, to: REJOIN, x: 26.5, y: 7.5, text: 'OFF TRACK', tone: 'red', size: 30},
    {type: 'label', from: REJOIN + 20, to: c(4, 0), x: 19.5, y: 3, text: '+1.1s', tone: 'gold', size: 40},
    {type: 'label', from: CLOSE, to: PASS, x: 19.8, y: 0.7, text: '0.3s', tone: 'gold', size: 40},
    {type: 'burst', from: PASS, to: PASS + 40, x: 15.5, y: -1},
    // ruling
    {type: 'label', from: c(5, 2), to: S[6], x: 22.5, y: 6.5, text: '+5s', tone: 'red', size: 40},
  ],
  bigs: [
    {from: c(0, 0), to: S[1] - 6, y: 960, lines: [{at: c(0, 0), text: '2 points', tone: 'cream', size: 96}, {at: c(0, 1), text: '1 place', tone: 'cream', size: 96}, {at: c(0, 2), text: '$ millions', tone: 'gold', size: 96}]},
    {from: c(5, 2), to: S[6] - 6, y: 1000, lines: [{at: c(5, 2), text: '5 seconds', tone: 'red', size: 100}, {at: c(5, 3), text: 'P4 → P5', tone: 'cream', size: 84}]},
    {from: c(6, 3), to: S[7] - 6, y: 1000, lines: [{at: c(6, 3), text: 'Red Bull · 485', tone: 'gold', size: 84}, {at: c(6, 4), text: 'McLaren · 484', tone: 'cream', size: 84}]},
    {from: c(7, 1), to: S[8] - 6, y: 1000, lines: [{at: c(7, 2), text: '$9m · $10m · $11m', tone: 'gold', size: 76}, {at: c(7, 2) + 20, text: 'ESPN, TSN · SKY SPORTS · GPFANS', tone: 'navy', size: 30}]},
    {from: c(8, 1), to: S[9] - 6, y: 1040, lines: [{at: c(8, 1), text: 'PENDING', tone: 'navy', size: 96}]},
    {from: c(9, 2), to: END + 30, y: 1000, lines: [{at: c(9, 2), text: 'Right call?', tone: 'cream', size: 80}, {at: c(9, 3), text: 'You be the steward', tone: 'gold', size: 60}]},
  ],
};
