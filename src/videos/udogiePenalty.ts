// Sport, by the numbers: "One clip, three verdicts." Liverpool 2-1 Tottenham, Anfield, Sat 19 Dec 2026 (Premier League).
// Cross-verified (Sky Sports, Football London via AOL, To The Lane And Back citing BBC/Sky, Inside Futbol): 1-1 late on, Barcola
// appeared to clip/catch substitute Udogie in the box after a Maddison pass; referee Chris Kavanagh waved it away; VAR checked
// and did not intervene; Gakpo's winner followed shortly after (Gakpo 37', 83'; Maddison 55'); De Zerbi "clear penalty";
// Maddison: Kavanagh "didn't think it was a penalty and then VAR didn't want to intervene".
// DISPUTED, shown: penalty (Spurs, Redknapp) vs dive (Aldridge) vs minimal contact (VAR) -> Udogie dot disputed.
// SINGLE-SOURCED, labelled: VAR's reason as relayed by Kelly Cates (Sky only); Redknapp (Sky only); Aldridge on LFC TV (Inside
// Futbol only); Pro Ref no comment (Sky only). Minute of the incident not reported. Positions illustrative. No view taken.
import type {BoardRecipe} from '../board';
import t from './UdogiePenalty.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const PASS = c(1, 2);
const RUN = c(1, 3);
const CONTACT = c(2, 1);
const DOWN = c(2, 2) + 6;
const PLAYEND = S[4];

export const udogiePenalty: BoardRecipe = {
  id: 'UdogiePenalty', audio: 'audio/UdogiePenalty.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'football-box', ballUntil: PLAYEND,
  match: 'Liverpool 2–1 Tottenham · Anfield · 19 Dec 2026',
  note: 'Rebuilt from match reports (Sky Sports, Football London, BBC via To The Lane And Back, Inside Futbol). Positions illustrative, not to scale; the minute of the incident was not reported. VAR\'s reason is as relayed on Sky Sports only; Redknapp (Sky) and Aldridge (LFC TV, via Inside Futbol) are one report each. Penalty or dive is disputed. No view taken.',
  teams: {a: 'Tottenham', b: 'Liverpool', bColor: '#C8102E'},
  dots: [
    {id: 'jm', team: 'a', label: 'JM', until: PLAYEND, kf: [[S[1], 11.5, 20], [PASS, 12, 19.2], [PLAYEND, 12.6, 18.4]]},
    {id: 'du', team: 'a', label: 'DU', disputed: true, until: S[5], kf: [[S[1], 25, 20], [PASS, 24.2, 18], [RUN, 22.6, 14.6], [CONTACT, 21.4, 12.0], [DOWN, 20.8, 10.6], [S[5], 20.8, 10.6]], ring: [c(2, 1), S[4]]},
    {id: 'bb', team: 'b', label: 'BB', until: S[5], kf: [[S[1], 27.5, 17.5], [PASS, 26.6, 16.6], [RUN, 24.0, 14.2], [CONTACT, 22.2, 12.2], [DOWN, 21.8, 11.4], [S[5], 21.8, 11.4]]},
    {id: 'gk', team: 'b', until: PLAYEND, kf: [[S[1], 16.9, 1.2], [CONTACT, 18.6, 2.6], [PLAYEND, 18.6, 2.6]]},
    {id: 'd1', team: 'b', until: PLAYEND, kf: [[S[1], 15, 10], [CONTACT, 17, 8], [PLAYEND, 17, 8]]},
    {id: 'd2', team: 'b', until: PLAYEND, kf: [[S[1], 10.5, 11], [CONTACT, 12.5, 8.6], [PLAYEND, 12.5, 8.6]]},
    {id: 'd3', team: 'b', until: PLAYEND, kf: [[S[1], 19.5, 15.5], [CONTACT, 18.4, 13.4], [PLAYEND, 18.4, 13.4]]},
    {id: 'a1', team: 'a', until: PLAYEND, kf: [[S[1], 15.5, 14.5], [CONTACT, 14.6, 9.6], [PLAYEND, 14.6, 9.6]]},
    {id: 'a2', team: 'a', until: PLAYEND, kf: [[S[1], 7.5, 15], [CONTACT, 9, 11.5], [PLAYEND, 9, 11.5]]},
  ],
  ball: [
    [S[1], 12.4, 19.0], [PASS, 12.4, 19.0], [RUN, 22.2, 13.4], [CONTACT, 21.0, 11.2], [DOWN, 19.6, 9.4], [PLAYEND, 19.6, 9.4],
  ],
  captions: [
    {from: S[0], to: S[1], kicker: 'Liverpool v Tottenham · the shout', lines: [{at: c(0, 0), text: 'One clip'}, {at: c(0, 1), text: 'Three verdicts'}]},
    {from: S[1], to: S[2], kicker: 'Late on · minute not reported', lines: [{at: c(1, 0), text: 'Anfield'}, {at: c(1, 1), text: '1–1'}, {at: c(1, 2), text: 'Maddison\'s pass'}, {at: c(1, 3), text: 'Udogie races on'}]},
    {from: S[2], to: S[3], kicker: 'In the box', lines: [{at: c(2, 0), text: 'Barcola chases back'}, {at: c(2, 1), text: 'Contact'}, {at: c(2, 2), text: 'Udogie goes down'}]},
    {from: S[3], to: S[4], kicker: 'Referee Chris Kavanagh', lines: [{at: c(3, 0), text: 'Play on'}, {at: c(3, 1), text: 'VAR checks'}, {at: c(3, 2), text: 'No intervention'}]},
    {from: S[4], to: S[5], kicker: 'VAR · the reason', lines: [{at: c(4, 0), text: 'As relayed on Sky'}]},
    {from: S[5], to: S[6], kicker: 'James Maddison · Tottenham', lines: [{at: c(5, 0), text: 'He asked the referee'}]},
    {from: S[6], to: S[7], kicker: "Gakpo 83'", lines: [{at: c(6, 0), text: 'Minutes later'}]},
    {from: S[7], to: S[8], kicker: 'The verdicts', lines: [{at: c(7, 0), text: 'Three opinions'}]},
    {from: S[8], to: S[9], kicker: 'The sum', lines: [{at: c(8, 0), text: 'The numbers'}]},
    {from: S[9], to: END + 30, kicker: 'Liverpool 2–1 Tottenham', lines: [{at: c(9, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'path', from: PASS, to: S[3], pts: [[12.4, 19.0], [22.2, 13.4]], color: '#F3EDE2'},
    {type: 'path', from: c(2, 0), to: S[3], pts: [[26.6, 16.6], [22.2, 12.2]], color: '#C8102E'},
    {type: 'burst', from: CONTACT, to: CONTACT + 40, x: 21.6, y: 11.8},
    {type: 'label', from: PASS + 10, to: c(2, 1), x: 26, y: 22.5, text: 'the pass', tone: 'cream', size: 30},
    {type: 'label', from: c(2, 1), to: S[3], x: 26, y: 22.5, text: 'contact?', tone: 'cream', size: 30},
    {type: 'label', from: c(3, 0), to: S[4], x: 8.4, y: 22.5, text: 'PLAY ON', tone: 'cream', size: 30},
    {type: 'label', from: c(3, 1), to: S[4], x: 25.5, y: 22.5, text: 'VAR: CHECKING', tone: 'navy', size: 28},
  ],
  bigs: [
    {from: c(0, 1), to: S[1], y: 1000, lines: [
      {at: c(0, 1), text: 'Spurs: "clear penalty"', tone: 'gold', size: 58},
      {at: c(0, 2), text: 'Liverpool legend: "dive"', tone: 'cream', size: 58},
      {at: c(0, 3), text: 'VAR: "minimal contact"', tone: 'gold', size: 58}]},
    {from: c(4, 1), to: S[5], y: 1000, lines: [
      {at: c(4, 1), text: '"The minimal contact was', tone: 'gold', size: 56},
      {at: c(4, 1) + 20, text: 'below the threshold', tone: 'gold', size: 56},
      {at: c(4, 2), text: 'to overturn the on-field decision"', tone: 'gold', size: 48},
      {at: c(4, 2) + 20, text: 'ONE REPORT · AS RELAYED ON SKY SPORTS', tone: 'navy', size: 24}]},
    {from: c(5, 1), to: S[6], y: 1000, lines: [
      {at: c(5, 1), text: 'Kavanagh, per Maddison:', tone: 'cream', size: 48},
      {at: c(5, 2), text: '"He didn\'t think', tone: 'gold', size: 62},
      {at: c(5, 2) + 15, text: 'it was a penalty"', tone: 'gold', size: 62},
      {at: c(5, 2) + 30, text: 'SKY SPORTS · FOOTBALL LONDON', tone: 'navy', size: 24}]},
    {from: c(6, 1), to: S[7], y: 700, lines: [
      {at: c(6, 1), text: 'Gakpo again', tone: 'cream', size: 64},
      {at: c(6, 2), text: 'Liverpool 2–1', tone: 'gold', size: 96},
      {at: c(6, 2) + 20, text: "Gakpo 37' · Maddison 55' · Gakpo 83'", tone: 'cream', size: 40}]},
    {from: c(7, 1), to: S[8], y: 600, lines: [
      {at: c(7, 1), text: 'De Zerbi (Spurs):', tone: 'cream', size: 42},
      {at: c(7, 1) + 12, text: '"a clear penalty"', tone: 'gold', size: 56},
      {at: c(7, 2), text: 'Jamie Redknapp (Sky):', tone: 'cream', size: 42},
      {at: c(7, 2) + 12, text: '"I\'m amazed they\'ve not given it"', tone: 'gold', size: 48},
      {at: c(7, 3), text: 'John Aldridge (LFC TV):', tone: 'cream', size: 42},
      {at: c(7, 4), text: '"one of the worst dives"', tone: 'gold', size: 56},
      {at: c(7, 4) + 25, text: 'REDKNAPP: ONE REPORT · SKY · ALDRIDGE: ONE REPORT · INSIDE FUTBOL', tone: 'navy', size: 20}]},
    {from: c(8, 1), to: S[9], y: 640, lines: [
      {at: c(8, 1), text: '1–1 at the time', tone: 'cream', size: 64},
      {at: c(8, 2), text: '1 VAR check', tone: 'cream', size: 64},
      {at: c(8, 3), text: '0 screens', tone: 'gold', size: 96},
      {at: c(8, 4), text: 'Referees\' body: no comment', tone: 'cream', size: 48},
      {at: c(8, 5), text: 'ONE REPORT · SKY SPORTS', tone: 'navy', size: 24}]},
    {from: c(9, 0), to: END + 30, y: 620, lines: [
      {at: c(9, 0), text: '1 touch', tone: 'cream', size: 64},
      {at: c(9, 1), text: '3 verdicts', tone: 'cream', size: 64},
      {at: c(9, 2), text: '1 threshold', tone: 'gold', size: 90},
      {at: c(9, 3), text: 'Penalty, dive, or play on?', tone: 'cream', size: 50},
      {at: c(9, 4), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
