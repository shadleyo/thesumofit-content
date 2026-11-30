// Sport, by the numbers: "Tucked in?" Arsenal 2-2 Manchester City, Emirates, Sun 29 Nov 2026 (Premier League, matchday 12).
// Cross-verified: stoppage-time Gvardiol header struck Gyökeres on the arm/hands; no penalty (Reuters via Dawn, AFP via
// Al Jazeera and theScore, EFE via La Patilla, Independent via AOL, Mirror via AOL, Futbol Chronicle via Yahoo, Sky).
// Referee John Brooks (Al Jazeera, Dawn, theScore, La Patilla, Mirror); VAR Darren England (Sky, Independent, Mirror, Yahoo).
// Premier League Match Centre: REF "It may hit a hand - I don't think it's deliberate"; VAR "It's the left hand, left hand,
// tucked in" (Mirror, Yahoo; Independent paraphrase). Neville "It's a shocker of a decision" (Independent, Yahoo, Sky).
// Maresca waiting for an apology, citing the Man Utd game (Independent, Mirror, Yahoo, Sky). City writing to Pro Ref for a
// "full explanation" (Independent, Mirror). 2-2; Arsenal six points clear at the top (Al Jazeera, Dawn, Independent, Yahoo).
// Law 12 (FA 2026/27 Laws of the Game, as logged for GyokeresHandball): "Not every touch of a player's hand/arm with the
// ball is an offence"; offence when the hand/arm "has made their body unnaturally bigger".
// DISPUTED, shown: minute (96' Mirror vs 97' Sky); which hand (VAR: left hand tucked in vs Independent: right hand first,
// then left — ONE REPORT label on the right-then-left account).
// NOT used: points totals (one summary only); Doku hair-pull and Donnarumma/Gabriel foul (separate incidents, sources differ
// on the hair-pull); "bracing for contact" (relayed by one journalist); Alfie Haaland post. Positions illustrative. No view taken.
import type {BoardRecipe} from '../board';
import t from './GyokeresTuckedIn.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];
const CROSS = c(1, 1);          // City push: ball worked wide
const HEAD = c(1, 2) + 10;      // Gvardiol heads towards goal
const CONTACT = c(1, 3) + 6;    // ball strikes Gyökeres
const GONE = S[6];              // board clears for Maresca and the numbers
const HOLD = S[6] - 6;

export const gyokeresTuckedIn: BoardRecipe = {
  id: 'GyokeresTuckedIn', audio: 'audio/GyokeresTuckedIn.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: GONE,
  match: 'Arsenal 2–2 Man City · Emirates · 29 Nov 2026',
  note: 'Rebuilt from match reports, the Premier League Match Centre and Law 12. Positions illustrative, not to scale. Right-then-left hand account is one report. No view taken.',
  teams: {a: 'Arsenal', b: 'Man City', aColor: '#D2343A', bColor: '#6CABDD'},
  dots: [
    // Arsenal, defending the goal at the top (y = 0)
    {id: 'gk', team: 'a', until: GONE, kf: [[S[1], 16.9, 1.0], [HEAD, 16.0, 1.2], [CONTACT, 15.6, 1.2], [HOLD, 15.6, 1.2]]},
    {id: 'vg', team: 'a', label: 'VG', until: GONE, kf: [[S[1], 19.5, 6.5], [HEAD, 18.6, 4.0], [CONTACT, 18.4, 3.6], [HOLD, 18.4, 3.6]], ring: [c(1, 3), c(2, 0) + 40]},
    {id: 'a3', team: 'a', until: GONE, kf: [[S[1], 13, 6], [CONTACT, 13.6, 4.6], [HOLD, 13.6, 4.6]]},
    {id: 'a4', team: 'a', until: GONE, kf: [[S[1], 22, 9], [CONTACT, 21.8, 7.6], [HOLD, 21.8, 7.6]]},
    {id: 'a5', team: 'a', until: GONE, kf: [[S[1], 10, 10], [CONTACT, 11, 8.6], [HOLD, 11, 8.6]]},
    {id: 'a6', team: 'a', until: GONE, kf: [[S[1], 16.5, 12.5], [CONTACT, 17.2, 10.4], [HOLD, 17.2, 10.4]]},
    // Man City, pushing for a winner
    {id: 'jg', team: 'b', label: 'JG', until: GONE, kf: [[S[1], 21, 14], [HEAD, 20.6, 8.6], [CONTACT, 20.6, 8.4], [HOLD, 20.6, 8.4]]},
    {id: 'b2', team: 'b', until: GONE, kf: [[S[1], 15, 14], [CONTACT, 15.2, 7.4], [HOLD, 15.2, 7.4]]},
    {id: 'b3', team: 'b', until: GONE, kf: [[S[1], 11.5, 15], [CONTACT, 12.2, 10.6], [HOLD, 12.2, 10.6]]},
    {id: 'b4', team: 'b', until: GONE, kf: [[S[1], 30, 9], [CROSS, 30, 9], [HOLD, 29, 10]]},
  ],
  ball: [[S[1], 30.4, 9.4], [CROSS, 30.4, 9.4], [HEAD, 20.8, 8.2], [CONTACT, 18.5, 3.7], [CONTACT + 24, 22.5, 6.0], [GONE, 22.5, 6.0]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Arsenal v Man City · Premier League', lines: [{at: c(0, 1), text: 'Deep in stoppage time'}, {at: c(0, 2), text: 'A header hits Gyökeres'}]},
    {from: S[1], to: S[2], kicker: "96' or 97' · reports differ", lines: [{at: c(1, 0), text: '2–2 at the Emirates'}, {at: c(1, 2), text: 'Gvardiol heads for goal'}, {at: c(1, 3), text: 'Gyökeres, arms up'}]},
    {from: S[2], to: S[3], kicker: 'Referee John Brooks · VAR Darren England', lines: [{at: c(2, 0), text: 'No penalty'}, {at: c(2, 2), text: 'VAR backs him'}]},
    {from: S[3], to: S[4], kicker: 'Premier League Match Centre', lines: [{at: c(3, 0), text: 'The explanation'}]},
    {from: S[4], to: S[5], kicker: 'Law 12 · Handling the ball', lines: [{at: c(4, 0), text: 'The test'}]},
    {from: S[5], to: S[6], kicker: 'Which hand?', lines: [{at: c(5, 0), text: 'Reports differ'}]},
    {from: S[6], to: S[7], kicker: 'After the whistle', lines: [{at: c(6, 0), text: 'Man City react'}]},
    {from: S[7], to: END + 30, kicker: 'Arsenal 2–2 Man City', lines: [{at: c(7, 0), text: 'No penalty'}]},
  ],
  overlays: [
    {type: 'path', from: HEAD, to: S[3], pts: [[20.8, 8.2], [19.6, 6.0], [18.5, 3.7]], color: '#F3EDE2'},
    {type: 'burst', from: CONTACT, to: CONTACT + 40, x: 18.4, y: 3.7},
    {type: 'label', from: HEAD, to: c(1, 3), x: 26, y: 22.5, text: 'Gvardiol header', tone: 'cream', size: 30},
    {type: 'label', from: c(1, 3) + 10, to: S[2], x: 26, y: 22.5, text: 'ball hits arm', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 0), to: S[3], x: 8.4, y: 22.5, text: 'NO PENALTY', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 1), to: S[3], x: 25.5, y: 22.5, text: 'VAR: CHECK COMPLETE', tone: 'navy', size: 28},
  ],
  bigs: [
    {from: c(0, 2), to: S[1], y: 1000, lines: [{at: c(0, 2), text: 'Handball?', tone: 'gold', size: 130}, {at: c(0, 3), text: 'City: penalty · VAR: no', tone: 'cream', size: 52}]},
    {from: c(3, 1), to: S[4], y: 1060, lines: [
      {at: c(3, 1), text: 'REF: "It may hit a hand –', tone: 'cream', size: 46},
      {at: c(3, 2), text: 'I don\'t think it\'s deliberate"', tone: 'cream', size: 46},
      {at: c(3, 3), text: 'VAR: "It\'s the left hand,', tone: 'gold', size: 54},
      {at: c(3, 4), text: 'tucked in"', tone: 'gold', size: 72}]},
    {from: c(4, 1), to: S[5], y: 1100, lines: [
      {at: c(4, 1), text: 'Not every touch is an offence', tone: 'cream', size: 46},
      {at: c(4, 2), text: 'Offence: arm made the body', tone: 'cream', size: 46},
      {at: c(4, 3), text: '"unnaturally bigger"', tone: 'gold', size: 62}]},
    {from: c(5, 0), to: HOLD, y: 985, lines: [
      {at: c(5, 0), text: 'VAR: left hand, tucked in', tone: 'cream', size: 44},
      {at: c(5, 1), text: 'Right hand first, then left', tone: 'cream', size: 44},
      {at: c(5, 1) + 15, text: 'ONE REPORT · The Independent', tone: 'navy', size: 28},
      {at: c(5, 2), text: 'DISPUTED · reports differ', tone: 'navy', size: 30},
      {at: c(5, 3), text: 'Neville: "a shocker', tone: 'gold', size: 50},
      {at: c(5, 4), text: 'of a decision"', tone: 'gold', size: 50}]},
    {from: c(6, 0), to: S[7], y: 760, lines: [
      {at: c(6, 0), text: 'Maresca:', tone: 'cream', size: 52},
      {at: c(6, 1), text: 'waiting for an apology', tone: 'gold', size: 64},
      {at: c(6, 2), text: 'City writing to Pro Ref', tone: 'cream', size: 48},
      {at: c(6, 3), text: 'for "a full explanation"', tone: 'cream', size: 48}]},
    {from: c(7, 0), to: END + 30, y: 610, lines: [
      {at: c(7, 0), text: '2–2', tone: 'gold', size: 150},
      {at: c(7, 1), text: 'Arsenal top · 6 pts clear', tone: 'cream', size: 50},
      {at: c(7, 2), text: '1 header · 2 hands', tone: 'cream', size: 58},
      {at: c(7, 2) + 30, text: '0 penalties', tone: 'gold', size: 100},
      {at: c(7, 3), text: 'Tucked in, or blocking a goal?', tone: 'cream', size: 46},
      {at: c(7, 4), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
