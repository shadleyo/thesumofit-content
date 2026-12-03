// Sport, by the numbers: "Three votes to two — and this time the panel backed the red." Brentford 4-0 Everton, Gtech
// Community Stadium, Mon 23 Nov 2026 (Premier League, Match Round 11).
// Cross-verified: 4-0, Mon 23 Nov (Sky, ReadEverton, Reuters/Cyprus Mail, PA/Irish News); Lewis-Potter 23', 26' so 2-0 at
// the time (Sky, ReadEverton, Reuters); Tarkowski's follow-through onto Yarmolyuk's shin (Sky "follow-through", Reuters "high
// on the shin with his studs", PA "studs-up challenge on the shin", Sports Mole); referee Craig Pawson showed yellow, upgraded
// to red after a VAR review at the monitor (Reuters, Sky, Sports Mole, BBC); three-match ban (BBC, Sports Mole); Moyes doubted
// the red, to the BBC (Reuters: "I didn't think it was"; Sports Mole: "Not sure about that" — wording differs, so paraphrased).
// KMI Panel, Match Round 11 report (premierleague.com PDF, 1 Dec) + BBC (Dale Johnson): on-field yellow wrong 3:2, VAR
// intervention correct 3:2. Majority: "played the ball but followed through with speed and intensity", "a high, full point of
// contact endangering the safety of the opponent". Minority: "wasn't a clear and obvious on field error to overturn".
// Same report: 23 incidents, this the only 3:2 / 2:3 vote (read off the panel's own report; not restated by another outlet).
// Law 12 (IFAB 2026-27 via thefa.com, as logged for BogleTel): a challenge that endangers an opponent's safety is serious foul play.
// Minute: KMI log 37:16 vs reports 40' (Sky, ReadEverton, Sports Mole; Reuters "shortly after the 40th") — both shown.
// NOT used: VAR's name (BBC only); "edge of the box" (Reuters only); no appeal (BBC only); Tarkowski's Brentford history (PA
// only); Moyes's 593rd game (true, off-topic); Carragher quote (Sports Mole only). Positions illustrative. No view taken.
import type {BoardRecipe, KF} from '../board';
import t from './TarkowskiRed.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];
const PLAY = c(1, 3) + 20;      // Tarkowski reaches the ball
const CONTACT = c(1, 4) + 10;   // follow-through onto Yarmolyuk
const GONE = S[4];              // board clears for the panel and the numbers
const HOLD = GONE - 6;
const still = (x: number, y: number): KF[] => [[S[1], x, y], [HOLD, x, y]];

export const tarkowskiRed: BoardRecipe = {
  id: 'TarkowskiRed', audio: 'audio/TarkowskiRed.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: GONE,
  match: 'Brentford 4–0 Everton · Gtech Community Stadium · 23 Nov 2026',
  note: 'Rebuilt from match reports and the KMI Panel Round 11 report. Positions illustrative, not to scale. No view taken.',
  teams: {a: 'Brentford', b: 'Everton', bColor: '#1F4FA8'},
  dots: [
    // Everton, defending the goal at the top (y = 0)
    {id: 'gk', team: 'b', label: 'GK', until: GONE, kf: still(16.9, 1.0)},
    {id: 'e2', team: 'b', until: GONE, kf: still(11.0, 8.5)},
    {id: 'e3', team: 'b', until: GONE, kf: still(23.0, 9.0)},
    {id: 'jt', team: 'b', label: 'JT', until: GONE, kf: [[S[1], 15.2, 11.5], [PLAY, 17.0, 15.4], [CONTACT, 17.5, 16.2], [HOLD, 17.4, 16.0]], ring: [c(1, 3), c(2, 3) + 30]},
    // Brentford, pressing
    {id: 'yy', team: 'a', label: 'YY', until: GONE, kf: [[S[1], 21.5, 22.5], [PLAY, 18.8, 17.6], [CONTACT, 18.3, 17.1], [CONTACT + 30, 18.6, 17.8], [HOLD, 18.6, 17.8]]},
    {id: 'a2', team: 'a', until: GONE, kf: still(9.0, 19.0)},
    {id: 'a3', team: 'a', until: GONE, kf: still(26.0, 14.0)},
  ],
  ball: [[S[1], 19.5, 19.5], [PLAY, 17.8, 16.2], [PLAY + 26, 9.5, 23.5], [GONE, 9.5, 23.5]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Premier League · KMI Panel', lines: [{at: c(0, 0), text: 'Three votes to two'}, {at: c(0, 2), text: 'Red card, or not?'}]},
    {from: S[1], to: S[2], kicker: "Panel log 37:16 · reports say 40'", lines: [{at: c(1, 0), text: 'Brentford v Everton'}, {at: c(1, 2), text: 'Brentford lead 2–0'}, {at: c(1, 3), text: 'Tarkowski on Yarmolyuk'}]},
    {from: S[2], to: S[3], kicker: 'On the field · referee Craig Pawson', lines: [{at: c(2, 1), text: 'Yellow card'}, {at: c(2, 2), text: 'VAR: go to the screen'}, {at: c(2, 3), text: 'Upgraded to red'}]},
    {from: S[3], to: S[4], kicker: 'Mon 23 Nov · full time', lines: [{at: c(3, 0), text: 'Brentford win 4–0'}]},
    {from: S[4], to: S[5], kicker: 'Key Match Incidents Panel', lines: [{at: c(4, 0), text: 'Five members vote'}]},
    {from: S[5], to: S[6], kicker: 'IFAB Law 12', lines: [{at: c(5, 0), text: 'Serious foul play'}]},
    {from: S[6], to: S[7], kicker: "The panel's Round 11 report", lines: [{at: c(6, 0), text: 'Every incident, one vote'}]},
    {from: S[7], to: END + 30, kicker: 'Brentford 4–0 Everton', lines: [{at: c(7, 0), text: 'The panel split 3–2'}]},
  ],
  overlays: [
    {type: 'path', from: c(1, 3), to: S[3], pts: [[15.2, 11.5], [17.0, 15.4], [17.5, 16.2]], color: '#E9B93B'},
    {type: 'path', from: c(1, 1), to: S[2], pts: [[21.5, 22.5], [18.3, 17.1]], color: '#F3EDE2'},
    {type: 'burst', from: CONTACT, to: CONTACT + 40, x: 17.9, y: 16.7},
    {type: 'label', from: PLAY + 4, to: S[2], x: 6.5, y: 21.0, text: 'plays the ball', tone: 'cream', size: 30},
    {type: 'label', from: CONTACT + 4, to: S[2], x: 21.5, y: 21.5, text: 'follow-through: shin', tone: 'cream', size: 28},
    {type: 'card', from: c(2, 1), to: c(2, 3), x: 28.0, y: 9.0, color: 'yellow'},
    {type: 'card', from: c(2, 3), to: S[4], x: 28.0, y: 9.0, color: 'red'},
    {type: 'label', from: c(2, 2), to: S[3], x: 8.0, y: 22.5, text: 'VAR REVIEW', tone: 'navy', size: 28},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 880, lines: [{at: c(0, 0), text: '3–2', tone: 'gold', size: 170}, {at: c(0, 1), text: 'Premier League panel', tone: 'navy', size: 52}, {at: c(0, 2), text: 'backed the red', tone: 'red', size: 60}]},
    {from: c(3, 1), to: S[4], y: 1160, lines: [
      {at: c(3, 1), text: 'Moyes: not sure it was a red', tone: 'cream', size: 46},
      {at: c(3, 1) + 18, text: 'TO THE BBC · WORDING VARIES BY REPORT', tone: 'navy', size: 24},
      {at: c(3, 2), text: 'Ban: 3 matches', tone: 'gold', size: 72}]},
    {from: c(4, 1), to: S[5], y: 820, lines: [
      {at: c(4, 1), text: '3 · red', tone: 'red', size: 92},
      {at: c(4, 2), text: '"followed through with', tone: 'cream', size: 42},
      {at: c(4, 2) + 10, text: 'speed and intensity"', tone: 'cream', size: 42},
      {at: c(4, 3), text: '2 · yellow', tone: 'gold', size: 92},
      {at: c(4, 3) + 15, text: '"not a clear and obvious', tone: 'cream', size: 42},
      {at: c(4, 3) + 25, text: 'on field error to overturn"', tone: 'cream', size: 42}]},
    {from: c(5, 0), to: S[6], y: 980, lines: [
      {at: c(5, 0), text: 'Endangers the safety', tone: 'cream', size: 60},
      {at: c(5, 0) + 12, text: 'of an opponent', tone: 'cream', size: 60},
      {at: c(5, 1), text: '= serious foul play', tone: 'gold', size: 56},
      {at: c(5, 2), text: 'RED CARD', tone: 'red', size: 100}]},
    {from: c(6, 1), to: S[7], y: 960, lines: [
      {at: c(6, 1), text: '23', tone: 'gold', size: 170},
      {at: c(6, 1) + 12, text: 'incidents ruled on', tone: 'cream', size: 52},
      {at: c(6, 2), text: 'Split 3–2: just 1', tone: 'red', size: 68},
      {at: c(6, 2) + 20, text: "SOURCE · THE PANEL'S OWN REPORT", tone: 'navy', size: 24}]},
    {from: c(7, 0), to: END + 30, y: 1010, lines: [{at: c(7, 0), text: '3–2', tone: 'gold', size: 124}, {at: c(7, 1), text: 'Right call, or one vote', tone: 'cream', size: 50}, {at: c(7, 1) + 20, text: 'from a yellow?', tone: 'cream', size: 50}, {at: c(7, 2), text: 'You be the panel', tone: 'gold', size: 52}]},
  ],
};
