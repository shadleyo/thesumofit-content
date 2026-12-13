// Sport, by the numbers: "Two VAR checks. Six minutes apart." Manchester City 3-3 Chelsea, Premier League, Etihad Stadium,
// Sat 12 Dec 2026. Referee Sam Barrott, VAR Paul Tierney.
// Cross-verified: 3-3 at the Etihad, Sat 12 Dec (ESPN, The 42, Channels TV, Telegraph via Yahoo, Football London via AOL);
// Colwill 20', Haaland 52', Ndiaye ~62', Rogers 74' (The 42, Channels TV; ESPN order); Palmer 78' after the ball breaks/deflects
// off Estevao (The 42, Channels TV, ESPN "ricochet off Estevao", Football London); referee's on-field call was no goal for offside,
// VAR found Palmer onside and recommended the goal be awarded (Premier League Match Centre on X, quoted by Football London via AOL
// and britbrief; Telegraph: onside, Dias "narrowly played him on"; Football London: Dias playing him onside). Barrott/Tierney named
// by Telegraph, Football London, Channels TV (Barrott). Equaliser "six minutes later" / "moments later" (ESPN, The 42, Channels TV,
// Telegraph): Gvardiol cross, Chelsea keeper Emiliano Martinez fumbles as Colwill collides with him, ball off Colwill's head into
// the net (ESPN, The 42, Channels TV, Telegraph, Football London). VAR checked a Guehi foul on Colwill and a Gvardiol offside:
// no foul, no offside (The 42, Channels TV, Telegraph, Football London, ESPN). Eleven minutes added (ESPN, Football London).
// City second, three points behind Arsenal, who play Bournemouth on Sunday (ESPN, The 42, Channels TV, Sportbible); Chelsea
// seventh (ESPN, The 42, Channels TV).
// DISPUTED, shown (Guehi dot dashed, "DISPUTED"): push or no push — Alonso "I have seen a push" (ESPN), Telegraph "appeared to push",
// Football London "Colwill felt Guehi had shoved him", Channels TV "potential foul ... went unpunished" vs VAR no foul and Maresca
// "They told me that both decisions are correct" (ESPN). Both manager quotes are from ONE OUTLET (ESPN), labelled.
// Own-goal minute not given by any report: shown as "six minutes later" only. Law 11.2 (IFAB): offside position judged at the
// moment the ball is played or touched by a team-mate. What-if arithmetic only: draw = City 3 behind, so pre-match 4 behind;
// a City win = 1 behind, a City defeat = 4 behind. Positions illustrative. No view taken on the officials.
// NOT used: Lavia playing Gvardiol onside (Telegraph live blog only); manual lines replacing semi-automated offside (Football London
// and one unattributed AOL piece, wording differs); Darren Cann BBC view (via Football London only); Khusanov/Henderson incident
// (Sportbible only).
import type {BoardRecipe} from '../board';
import t from './PalmerColwill.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

// Scene 1: Chelsea attack City's goal (illustrative)
const DIAS_Y = 9.0;              // Dias, the defender playing Palmer on
const BREAK = c(1, 2) + 8;       // ball breaks off Estevao
const SHOT1 = c(1, 3) + 8;       // Palmer scores
// Scene 2: City attack Chelsea's goal (illustrative)
const CROSS = c(5, 0) + 30;      // Gvardiol crosses
const MEET = c(5, 1) + 30;       // keeper comes for it
const HIT = c(5, 2) + 14;        // Colwill crashes into him
const DROP = c(5, 3) + 10;       // ball drops off Colwill's head
const IN = c(5, 4) + 6;          // into the net
const CLEAR = S[7];              // board clears for the quotes and the numbers

export const palmerColwill: BoardRecipe = {
  id: 'PalmerColwill', audio: 'audio/PalmerColwill.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: CLEAR,
  match: 'Man City 3–3 Chelsea · Premier League · 12 Dec 2026',
  note: 'Rebuilt from match reports (ESPN, The 42, Telegraph, Football London, Channels TV) and the Premier League Match Centre. Positions illustrative, not to scale. Whether Guéhi pushed Colwill is disputed. Manager quotes from one outlet (ESPN). What-if is arithmetic only. No view taken.',
  teams: {a: 'Man City', b: 'Chelsea', aColor: '#6CABDD', bColor: '#034694'},
  dots: [
    // Scene 1 — Palmer's goal
    {id: 'gd', team: 'a', label: 'GD', until: S[4], kf: [[S[1], 16.9, 0.8], [BREAK, 16.4, 1.2], [SHOT1, 15.2, 1.0], [S[4], 15.2, 1.0]]},
    {id: 'rd', team: 'a', label: 'RD', until: S[4], kf: [[S[1], 9.5, 10.5], [BREAK, 10.8, DIAS_Y], [S[4], 10.8, DIAS_Y]], ring: [c(3, 2), c(3, 3)]},
    {id: 'c2', team: 'a', until: S[4], kf: [[S[1], 21.5, 7.0], [BREAK, 20.0, 6.0], [S[4], 20.0, 6.0]]},
    {id: 'es', team: 'b', label: 'E', until: S[4], kf: [[S[1], 22.5, 15.0], [c(1, 2), 20.6, 12.0], [S[4], 20.6, 12.0]], ring: [c(1, 2), c(1, 3)]},
    {id: 'cp', team: 'b', label: 'CP', until: S[4], kf: [[S[1], 13.2, 11.8], [BREAK, 14.8, 9.6], [S[4], 14.8, 9.6]], ring: [c(1, 3), c(3, 2) + 30]},
    // Scene 2 — the equaliser
    {id: 'em', team: 'b', label: 'EM', until: CLEAR, kf: [[S[5], 16.9, 0.8], [MEET, 16.9, 0.8], [HIT, 17.6, 2.4], [CLEAR, 17.6, 2.4]], ring: [c(5, 1), c(5, 2)]},
    {id: 'lc', team: 'b', label: 'LC', until: CLEAR, kf: [[S[5], 19.6, 7.0], [MEET, 19.4, 5.0], [HIT, 18.7, 3.4], [CLEAR, 18.7, 3.4]], ring: [c(5, 2), c(5, 4)]},
    {id: 'mg', team: 'a', label: 'MG', disputed: true, until: CLEAR, kf: [[S[5], 22.4, 9.0], [MEET, 21.4, 7.0], [HIT, 20.6, 5.4], [CLEAR, 20.6, 5.4]], ring: [c(6, 0), c(6, 2)]},
    {id: 'jg', team: 'a', label: 'JG', until: CLEAR, kf: [[S[5], 28.5, 13.0], [CROSS, 29.2, 11.4], [CLEAR, 29.2, 11.4]], ring: [c(5, 0), CROSS + 10]},
    {id: 'c5', team: 'b', until: CLEAR, kf: [[S[5], 13.5, 6.5], [HIT, 15.0, 5.0], [CLEAR, 15.0, 5.0]]},
  ],
  ball: [[S[1], 26.0, 19.0], [c(1, 2), 20.6, 12.4], [BREAK, 20.0, 11.6], [BREAK + 14, 14.8, 9.0], [SHOT1, 14.8, 9.0], [SHOT1 + 12, 15.0, -0.8], [S[5] - 1, 15.0, -0.8],
    [S[5], 29.2, 11.8], [CROSS, 29.2, 11.8], [MEET, 17.9, 2.2], [HIT, 17.9, 2.6], [DROP, 18.1, 3.0], [IN, 16.2, -0.8], [CLEAR, 16.2, -0.8]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Premier League · VAR', lines: [{at: c(0, 0), text: 'Two checks, one draw'}]},
    {from: S[1], to: S[2], kicker: 'Sat 12 Dec · Etihad · 78\'', lines: [{at: c(1, 0), text: 'Man City v Chelsea'}, {at: c(1, 1), text: '2–2 at 78\''}, {at: c(1, 2), text: 'Ball breaks off Estêvão'}, {at: c(1, 3), text: 'Palmer scores'}]},
    {from: S[2], to: S[3], kicker: 'Referee Sam Barrott', lines: [{at: c(2, 0), text: 'Called offside'}]},
    {from: S[3], to: S[4], kicker: 'VAR Paul Tierney', lines: [{at: c(3, 0), text: 'Offside check'}, {at: c(3, 1), text: 'Palmer onside'}, {at: c(3, 3), text: 'Goal given · 2–3'}]},
    {from: S[4], to: S[5], kicker: 'IFAB Law 11.2', lines: [{at: c(4, 0), text: 'When offside is judged'}]},
    {from: S[5], to: S[6], kicker: 'Six minutes later · Chelsea\'s goal', lines: [{at: c(5, 0), text: 'Gvardiol crosses'}, {at: c(5, 1), text: 'Martínez comes for it'}, {at: c(5, 2), text: 'Colwill crashes into him'}, {at: c(5, 3), text: 'Off Colwill\'s head · own goal'}]},
    {from: S[6], to: S[7], kicker: 'VAR check · Guéhi behind Colwill', lines: [{at: c(6, 0), text: 'Push, or no push?'}, {at: c(6, 3), text: 'No foul · no offside'}, {at: c(6, 5), text: '3–3'}]},
    {from: S[7], to: S[8], kicker: 'After the match', lines: [{at: c(7, 0), text: 'The two managers'}]},
    {from: S[8], to: S[9], kicker: 'The sum · Saturday night', lines: [{at: c(8, 0), text: 'The numbers'}]},
    {from: S[9], to: S[10], kicker: 'What-if · arithmetic only', lines: [{at: c(9, 0), text: 'Take one call away'}]},
    {from: S[10], to: END + 30, kicker: 'Man City 3–3 Chelsea', lines: [{at: c(10, 0), text: 'Both calls stood'}]},
  ],
  overlays: [
    {type: 'path', from: c(1, 2), to: S[4], pts: [[20.0, 11.6], [14.8, 9.0]], color: '#F3EDE2'},
    {type: 'burst', from: BREAK, to: BREAK + 34, x: 20.2, y: 11.8},
    {type: 'burst', from: SHOT1 + 10, to: SHOT1 + 46, x: 15.0, y: -0.6},
    {type: 'label', from: c(2, 0), to: c(3, 1), x: 8.5, y: 4.5, text: 'OFFSIDE · NO GOAL', tone: 'red', size: 32},
    {type: 'path', from: c(3, 0), to: S[4], pts: [[0.6, DIAS_Y - 0.5], [0.6, DIAS_Y], [33.1, DIAS_Y], [33.1, DIAS_Y + 0.5]], color: '#E9B93B'},
    {type: 'label', from: c(3, 2), to: S[4], x: 7.0, y: DIAS_Y + 2.6, text: 'Dias plays him on', tone: 'gold', size: 28},
    {type: 'label', from: c(3, 1), to: S[4], x: 26.0, y: 5.0, text: 'ONSIDE', tone: 'navy', size: 32},
    {type: 'label', from: c(3, 3), to: S[4], x: 26.0, y: 18.0, text: '2–3', tone: 'gold', size: 64},
    {type: 'path', from: CROSS, to: S[6], pts: [[29.2, 11.8], [17.9, 2.2]], color: '#F3EDE2'},
    {type: 'burst', from: HIT, to: HIT + 40, x: 18.0, y: 2.8},
    {type: 'label', from: HIT + 6, to: S[6], x: 25.5, y: 2.0, text: 'collision', tone: 'cream', size: 30},
    {type: 'burst', from: IN, to: IN + 40, x: 16.2, y: -0.6},
    {type: 'label', from: c(6, 1), to: c(6, 3), x: 25.5, y: 9.4, text: 'push?', tone: 'gold', size: 34},
    {type: 'label', from: c(6, 3), to: S[7], x: 8.0, y: 9.0, text: 'NO FOUL', tone: 'navy', size: 30},
    {type: 'label', from: c(6, 4), to: S[7], x: 8.0, y: 12.0, text: 'NO OFFSIDE', tone: 'navy', size: 30},
    {type: 'label', from: c(6, 5), to: S[7], x: 26.0, y: 18.0, text: '3–3', tone: 'gold', size: 64},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 840, lines: [
      {at: c(0, 0), text: '2 VAR checks', tone: 'gold', size: 84},
      {at: c(0, 1), text: '6 minutes apart', tone: 'cream', size: 60},
      {at: c(0, 2), text: '1 point each', tone: 'red', size: 80}]},
    {from: c(4, 0) + 6, to: S[5], y: 1080, lines: [
      {at: c(4, 0) + 6, text: 'Offside is judged when', tone: 'cream', size: 50},
      {at: c(4, 0) + 20, text: 'a team-mate plays or touches it', tone: 'cream', size: 46},
      {at: c(4, 1), text: 'Not when it reaches you', tone: 'gold', size: 54},
      {at: c(4, 1) + 14, text: 'IFAB LAWS OF THE GAME · LAW 11', tone: 'navy', size: 22}]},
    {from: c(7, 0), to: c(7, 2), y: 1000, lines: [
      {at: c(7, 0), text: 'Xabi Alonso, Chelsea:', tone: 'cream', size: 44},
      {at: c(7, 1), text: '"I have seen a push"', tone: 'gold', size: 64},
      {at: c(7, 1) + 14, text: 'ONE OUTLET · ESPN', tone: 'navy', size: 22}]},
    {from: c(7, 2), to: S[8], y: 1000, lines: [
      {at: c(7, 2), text: 'Enzo Maresca, Man City:', tone: 'cream', size: 44},
      {at: c(7, 3), text: '"They told me that both', tone: 'gold', size: 54},
      {at: c(7, 3) + 10, text: 'decisions are correct"', tone: 'gold', size: 54},
      {at: c(7, 3) + 20, text: 'ONE OUTLET · ESPN', tone: 'navy', size: 22}]},
    {from: c(8, 1), to: c(8, 3), y: 760, lines: [
      {at: c(8, 1), text: '11 minutes added', tone: 'cream', size: 60},
      {at: c(8, 2), text: 'No winner · 3–3', tone: 'gold', size: 80}]},
    {from: c(8, 3), to: S[9], y: 720, lines: [
      {at: c(8, 3), text: 'Man City: 2nd', tone: 'cream', size: 64},
      {at: c(8, 4), text: '3 pts behind Arsenal', tone: 'gold', size: 66},
      {at: c(8, 4) + 14, text: 'ARSENAL PLAY BOURNEMOUTH SUNDAY', tone: 'navy', size: 22},
      {at: c(8, 5), text: 'Chelsea: 7th', tone: 'cream', size: 60}]},
    {from: c(9, 0), to: S[10], y: 700, lines: [
      {at: c(9, 0), text: 'Arithmetic only · nothing else changes', tone: 'navy', size: 30},
      {at: c(9, 1), text: 'No Palmer goal: City win', tone: 'cream', size: 52},
      {at: c(9, 2), text: '1 pt behind Arsenal', tone: 'gold', size: 66},
      {at: c(9, 3), text: 'No own goal: Chelsea win', tone: 'cream', size: 52},
      {at: c(9, 4), text: '4 pts behind Arsenal', tone: 'gold', size: 66}]},
    {from: c(10, 0), to: END + 30, y: 700, lines: [
      {at: c(10, 0), text: '2 checks', tone: 'cream', size: 70},
      {at: c(10, 1), text: '6 minutes', tone: 'cream', size: 70},
      {at: c(10, 2), text: '1 behind, or 4', tone: 'gold', size: 80},
      {at: c(10, 3), text: 'Push, or no push?', tone: 'red', size: 62},
      {at: c(10, 4), text: 'You be the referee', tone: 'gold', size: 52}]},
  ],
};
