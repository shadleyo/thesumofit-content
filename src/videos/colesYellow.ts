// Sport, by the numbers: "How Alex Coles' card added up." England 8-26 New Zealand, Twickenham,
// Nations Championship 3rd-place play-off, Sat 28 Nov 2026. Black theme (All Blacks video).
// CROSS-VERIFIED: Coles (Eng) sin-binned for a high/head-contact tackle on opposite number Fabian Holland in the first
// half (Sky Sports "head-on-head tackle", "six minutes from half-time"; Telegraph via Yahoo, 33'; ESPN/PA "dangerous
// tackle"). Score at the time 7-3 NZ (Telegraph running score after Sititi try + Mo'unga con; Sky narrative order).
// Half-time 10-3 (Sky, ESPN, Telegraph). Final 8-26 (all). Referee Angus Gardner (ESPN, Telegraph). Pollock yellow for
// offside (Sky, ESPN, Telegraph). Scott Barrett yellow late on (Sky, Telegraph). England conceded 12 penalties
// (Telegraph; ESPN "an overall penalty count of 12"). England 37-12 NZ a week earlier (see LakaiSteal).
// DISPUTED, shown on screen: how heavy the contact was. Sky "head-on-head"; Telegraph report "clash of heads";
// Telegraph live blog "glancing blow". ESPN: "dangerous tackle".
// SINGLE-SOURCED, labelled "ONE REPORT · The Telegraph": bunker review kept the yellow ("Coles' yellow card will remain
// so"); "The mitigation was a late change of direction." Whose change of direction is not stated; the board shows the
// carrier's path kinking only as an illustration of the law's wording.
// Law: World Rugby head contact process (2021 law application guideline, passport.world.rugby): four steps — head
// contact? foul play? degree of danger? mitigation? Mitigation list includes "Sudden / significant drop in height or
// change in direction from ball carrier". The 2021 page notes later updates (Mar 2023, 1 Nov 2026) not read this run.
// Borthwick to ITV: "There was a large swing of penalties against us" (Sky).
// NOT used: 16th/17th England sin-bins this year (Telegraph only); NZ penalty count (ESPN only); bunker official (not
// named); blog author's "no consistency" line (journalist opinion). Positions illustrative. No view taken on officials.
import type {BoardRecipe, KF} from '../board';
import t from './ColesYellow.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];
const CONTACT = c(1, 3) + 10;   // Coles meets Holland
const STEP = CONTACT - 12;      // late change of direction
const GONE = S[4] + 10;         // board clears for the law and the numbers
const still = (x: number, y: number): KF[] => [[S[1], x, y]];

export const colesYellow: BoardRecipe = {
  id: 'ColesYellow', audio: 'audio/ColesYellow.mp3', dur: END, series: 'Sport, by the numbers', theme: 'black', ballUntil: GONE,
  match: 'England 8–26 New Zealand · 28 Nov 2026',
  note: 'Rebuilt from match reports. Positions illustrative, not to scale. The bunker check and the mitigation are in one report (The Telegraph) only; how heavy the contact was is described differently by different outlets. No view taken on the officials.',
  teams: {a: 'New Zealand', b: 'England', aColor: '#0A0A0B', bColor: '#F4F5F7'},
  dots: [
    // New Zealand attacking towards England's line (y small)
    {id: 'nz1', team: 'a', until: GONE, kf: [[S[1], 10.5, 20], [CONTACT, 11.5, 16.5]]},
    {id: 'nz2', team: 'a', until: GONE, kf: [[S[1], 21, 20.5], [CONTACT, 19.5, 17]]},
    {id: 'nz3', team: 'a', until: GONE, kf: [[S[1], 25.5, 22], [CONTACT, 24, 19]]},
    // Holland, carrying
    {id: 'holland', team: 'a', label: 'FH', until: GONE, kf: [[S[1], 17.5, 20], [STEP, 15.8, 13.6], [CONTACT, 14.9, 12.5], [CONTACT + 20, 14.7, 12.1]], ring: [c(1, 2), S[3]]},
    // England defending
    {id: 'en1', team: 'b', until: GONE, kf: [[S[1], 8, 10], [CONTACT, 9.5, 10.5]]},
    {id: 'en2', team: 'b', until: GONE, kf: [[S[1], 20.5, 9.5], [CONTACT, 18.5, 11]]},
    {id: 'en3', team: 'b', until: GONE, kf: still(25, 8.5)},
    // Coles, tackling
    {id: 'coles', team: 'b', label: 'AC', until: GONE, kf: [[S[1], 13.2, 8.6], [CONTACT, 14.6, 11.7], [CONTACT + 20, 14.6, 11.5]], ring: [c(1, 3), c(3, 2)]},
  ],
  ball: [[S[1], 17.9, 19.6], [STEP, 16.2, 13.4], [CONTACT, 15.3, 12.4], [CONTACT + 20, 15.1, 12.1]],
  captions: [
    {from: S[0], to: S[1], kicker: 'England v New Zealand', lines: [{at: c(0, 0), text: 'Head on head'}, {at: c(0, 1), text: 'But only yellow'}, {at: c(0, 2), text: 'How the card added up'}]},
    {from: S[1], to: S[2], kicker: 'NZ 7–3 · first half', lines: [{at: c(1, 0), text: 'Rebuilt from match reports'}, {at: c(1, 2), text: '6 minutes to half-time'}, {at: c(1, 3), text: 'Coles tackles Holland'}]},
    {from: S[2], to: S[3], kicker: 'The contact · reports differ', lines: [{at: c(2, 1), text: 'Sky: head-on-head'}, {at: c(2, 2), text: 'Telegraph: clash of heads'}, {at: c(2, 3), text: 'Live blog: glancing blow'}]},
    {from: S[3], to: S[4], kicker: 'One report · The Telegraph', lines: [{at: c(3, 0), text: 'Yellow on the field'}, {at: c(3, 2), text: 'Bunker: stays yellow'}, {at: c(3, 3), text: 'Late change of direction'}]},
    {from: S[4], to: S[5], kicker: 'World Rugby head contact process', lines: [{at: c(4, 0), text: 'Four questions'}]},
    {from: S[5], to: S[6], kicker: 'Discipline', lines: [{at: c(5, 0), text: 'Pollock: yellow, offside'}, {at: c(5, 1), text: 'Barrett: yellow, late on'}]},
    {from: S[6], to: S[7], kicker: 'Full time · Twickenham', lines: [{at: c(6, 2), text: 'A week after 37–12'}]},
    {from: S[7], to: END + 30, kicker: 'The sum', lines: [{at: c(7, 0), text: 'Head contact'}, {at: c(7, 0) + 40, text: 'Late change of direction'}]},
  ],
  overlays: [
    {type: 'zone', from: c(1, 3), to: S[4], x: 12.2, y: 9.8, w: 5.4, h: 4.6},
    {type: 'burst', from: CONTACT, to: CONTACT + 40, x: 14.8, y: 12.1},
    {type: 'label', from: CONTACT + 10, to: S[2], x: 22.6, y: 6.2, text: 'tackle', tone: 'cream', size: 34},
    {type: 'label', from: c(2, 1), to: S[3], x: 23.2, y: 4.4, text: 'head-on-head?', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 3), to: S[3], x: 7.4, y: 4.4, text: 'glancing?', tone: 'cream', size: 30},
    {type: 'card', from: c(3, 0), to: S[4], x: 19.5, y: 9.4},
    {type: 'path', from: c(3, 3), to: S[4], pts: [[17.5, 20], [15.8, 13.6], [14.9, 12.5]], color: '#FFFFFF'},
    {type: 'label', from: c(3, 3), to: S[4], x: 23.4, y: 15.6, text: 'late change?', tone: 'gold', size: 30},
    {type: 'card', from: c(5, 0), to: S[6], x: 9, y: 9},
    {type: 'card', from: c(5, 1), to: S[6], x: 21, y: 9},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 960, lines: [{at: c(0, 0), text: 'Head on head', tone: 'cream', size: 86}, {at: c(0, 1), text: 'Yellow', tone: 'gold', size: 96}]},
    {from: c(4, 1), to: S[5], y: 840, lines: [
      {at: c(4, 1), text: '1. Head contact?', tone: 'cream', size: 60},
      {at: c(4, 2), text: '2. Foul play?', tone: 'cream', size: 60},
      {at: c(4, 3), text: '3. How dangerous?', tone: 'cream', size: 60},
      {at: c(4, 4), text: '4. Mitigation?', tone: 'gold', size: 60},
      {at: c(4, 5), text: 'incl. sudden change of', tone: 'navy', size: 44},
      {at: c(4, 5) + 8, text: "direction by the carrier", tone: 'navy', size: 44}]},
    {from: c(5, 2), to: S[6], y: 1000, lines: [{at: c(5, 2), text: '12 England penalties', tone: 'gold', size: 64}, {at: c(5, 3), text: '"A large swing of', tone: 'cream', size: 48}, {at: c(5, 3) + 10, text: 'penalties against us"', tone: 'cream', size: 48}, {at: c(5, 3) + 20, text: '— Steve Borthwick', tone: 'navy', size: 38}]},
    {from: c(6, 0), to: S[7], y: 900, lines: [{at: c(6, 0), text: 'HT 10–3', tone: 'cream', size: 80}, {at: c(6, 1), text: '8–26', tone: 'gold', size: 150}]},
    {from: c(7, 1), to: END + 30, y: 980, lines: [{at: c(7, 1), text: 'Yellow, or red?', tone: 'cream', size: 80}, {at: c(7, 2), text: 'You be the referee', tone: 'gold', size: 60}]},
  ],
};
