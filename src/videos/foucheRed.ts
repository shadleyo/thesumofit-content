// Sport, by the numbers: "A red card. Then, four days later, no red card." Stormers 57-15 Lions, URC Round 7, Cape Town, Sat 19 Dec 2026.
// Cross-verified: 20th minute (rugby365, SA Rugby Magazine, IOL, ruggas; the Lions-coach piece and Planet Rugby imply 21'), Neethling Fouche
// (Stormers prop) yellow for a no-arms cleanout on PJ Botha at a ruck, upgraded on review to a 20-minute red; 21-10 at the time; referee
// Griffin Colby. Reported 23 Dec: panel (Roger Morris, Donal Courtney, Fergus Gallagher) found no head contact, no breach of Law 9.20(a),
// red threshold not met, yellow sufficient, red rescinded.
// Lions scored 0 in the 20 minutes (rugby365 x2). Rest of the half 3-0 Stormers (AFREEQUE; SA Rugby Magazine and rugby365 sequences).
// CONFLICT, shown in the note: Lions coach Van Rooyen recalled three Stormers tries in that spell.
// Law 9.20(a), 9.29, 9.30: World Rugby. OUR SUM: 20 - 10 = 10 extra minutes; 80 - 31 = 49 minutes left after a 10-minute yellow from 21'.
// Where on the field the ruck was is not reported -> plain pitch. Positions illustrative. No view taken on the officials.
import type {BoardRecipe} from '../board';
import t from './FoucheRed.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const HIT = c(2, 3);
const CLEAR = S[4] - 4;      // players leave before the law cards

export const foucheRed: BoardRecipe = {
  id: 'FoucheRed', audio: 'audio/FoucheRed.mp3', dur: END, series: 'Sport, by the numbers', pitch: 'plain', ballUntil: CLEAR,
  match: 'Stormers 57–15 Lions · URC Round 7 · Cape Town · 19 Dec 2026',
  note: "Rebuilt from match reports; positions illustrative, not to scale. Where the ruck was isn't reported. Reports put the card at 20' or 21'. The Lions' coach recalled three Stormers tries in the 20 minutes; match reports have only a penalty before half-time. No view taken.",
  teams: {a: 'Stormers', b: 'Lions', aColor: '#2F6FD6', bColor: '#C8102E'},
  dots: [
    {id: 'nf', team: 'a', label: 'NF', until: CLEAR, kf: [[S[1], 11.0, 18.6], [c(2, 2), 11.8, 17.4], [HIT, 15.4, 11.6], [HIT + 26, 15.9, 10.4]], ring: [c(2, 2), S[3]]},
    {id: 'pj', team: 'b', label: 'PJ', until: CLEAR, kf: [[S[1], 17.6, 6.0], [c(2, 0), 16.6, 9.4], [HIT, 16.6, 9.6], [HIT + 26, 17.4, 7.6]], ring: [c(2, 1), c(2, 2)]},
    {id: 'a1', team: 'a', until: CLEAR, kf: [[S[1], 16.2, 16.4], [c(2, 0), 14.4, 9.6]]},
    {id: 'a2', team: 'a', until: CLEAR, kf: [[S[1], 21.4, 17.6], [c(2, 0), 20.2, 15.4]]},
    {id: 'a3', team: 'a', until: CLEAR, kf: [[S[1], 6.0, 19.4], [c(2, 0), 6.4, 17.6]]},
    {id: 'a4', team: 'a', until: CLEAR, kf: [[S[1], 26.2, 19.8], [c(2, 0), 25.8, 18.2]]},
    {id: 'b1', team: 'b', until: CLEAR, kf: [[S[1], 12.6, 3.4], [c(2, 0), 13.8, 7.2]]},
    {id: 'b2', team: 'b', until: CLEAR, kf: [[S[1], 22.6, 4.0], [c(2, 0), 22.0, 6.2]]},
    {id: 'b3', team: 'b', until: CLEAR, kf: [[S[1], 7.0, 3.8], [c(2, 0), 7.4, 6.0]]},
    {id: 'b4', team: 'b', until: CLEAR, kf: [[S[1], 27.0, 3.6], [c(2, 0), 26.8, 5.8]]},
  ],
  ball: [[S[1], 16.4, 15.2], [c(2, 0), 15.4, 12.9], [CLEAR, 15.4, 12.9]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Stormers v Lions · URC', lines: [{at: c(0, 0), text: 'The red card that was erased'}]},
    {from: S[1], to: S[2], kicker: 'Cape Town · 19 Dec 2026', lines: [{at: c(1, 0), text: 'Stormers v Lions'}, {at: c(1, 2), text: '20 minutes gone'}, {at: c(1, 3), text: 'Stormers lead 21–10'}]},
    {from: S[2], to: S[3], kicker: "20th minute · a ruck", lines: [{at: c(2, 1), text: "PJ Botha is there"}, {at: c(2, 2), text: 'Fouché clears him out'}, {at: c(2, 4), text: 'No arms, say the reports'}]},
    {from: S[3], to: S[4], kicker: 'Referee Griffin Colby', lines: [{at: c(3, 0), text: 'Yellow card'}, {at: c(3, 1), text: 'On review: red'}, {at: c(3, 3), text: '20 minutes a man short'}]},
    {from: S[4], to: S[5], kicker: 'World Rugby · Law 9.20(a)', lines: [{at: c(4, 0), text: 'What the law says'}]},
    {from: S[5], to: S[6], kicker: 'Disciplinary panel · reported 23 Dec', lines: [{at: c(5, 0), text: 'The verdict'}]},
    {from: S[6], to: S[7], kicker: 'The sum', lines: [{at: c(6, 0), text: 'Yellow v red, in minutes'}]},
    {from: S[7], to: S[8], kicker: 'The 20 minutes', lines: [{at: c(7, 0), text: 'What did the Lions score?'}]},
    {from: S[8], to: END + 30, kicker: 'Stormers 57–15 Lions', lines: [{at: c(8, 0), text: 'You decide'}]},
  ],
  overlays: [
    {type: 'path', from: c(2, 2), to: S[3], pts: [[11.8, 17.4], [15.4, 11.6]], color: '#F3EDE2'},
    {type: 'burst', from: HIT, to: HIT + 40, x: 16.0, y: 10.6},
    {type: 'label', from: c(2, 4), to: S[3], x: 16.9, y: 22.6, text: 'no-arms cleanout', tone: 'cream', size: 34},
    {type: 'card', from: c(3, 0), to: c(3, 2), x: 19.6, y: 12.2, color: 'yellow'},
    {type: 'card', from: c(3, 2), to: CLEAR, x: 19.6, y: 12.2, color: 'red'},
    {type: 'label', from: c(3, 1), to: c(3, 3), x: 16.9, y: 22.6, text: 'YELLOW → RED', tone: 'red', size: 36},
    {type: 'label', from: c(3, 3), to: CLEAR, x: 16.9, y: 22.6, text: '20-MINUTE RED', tone: 'red', size: 36},
  ],
  bigs: [
    {from: c(0, 0) + 4, to: S[1], y: 660, lines: [
      {at: c(0, 0) + 4, text: 'Red card', tone: 'cream', size: 120, strike: c(0, 2)},
      {at: c(0, 1), text: '4 days later: rescinded', tone: 'red', size: 60},
      {at: c(0, 3), text: 'What did it cost?', tone: 'gold', size: 84}]},
    {from: c(4, 1), to: S[5], y: 680, lines: [
      {at: c(4, 1), text: "Don't charge into a ruck", tone: 'gold', size: 68},
      {at: c(4, 2), text: '"Charging includes any contact', tone: 'cream', size: 52},
      {at: c(4, 2) + 24, text: 'made without binding"', tone: 'cream', size: 52},
      {at: c(4, 3), text: 'WORLD RUGBY, LAW 9.20(A)', tone: 'navy', size: 22}]},
    {from: c(5, 1), to: S[6], y: 600, lines: [
      {at: c(5, 1), text: '3 members', tone: 'cream', size: 50},
      {at: c(5, 2), text: 'No head contact', tone: 'gold', size: 66},
      {at: c(5, 3), text: 'No breach of 9.20(a)', tone: 'gold', size: 66},
      {at: c(5, 4), text: 'Red threshold not met', tone: 'gold', size: 66},
      {at: c(5, 5), text: 'Yellow was enough', tone: 'cream', size: 66},
      {at: c(5, 6), text: 'Red card rescinded', tone: 'red', size: 76},
      {at: c(5, 6) + 14, text: 'VIA RUGBY365 · SA RUGBY MAGAZINE · IOL', tone: 'navy', size: 22}]},
    {from: c(6, 1), to: S[7], y: 620, lines: [
      {at: c(6, 1), text: 'Yellow: 10 minutes', tone: 'cream', size: 64},
      {at: c(6, 2), text: 'This red: 20 minutes', tone: 'red', size: 64},
      {at: c(6, 3), text: '+10 a man down', tone: 'gold', size: 100},
      {at: c(6, 4), text: "On a yellow, back at 31'", tone: 'cream', size: 56},
      {at: c(6, 5), text: '49 minutes still to play', tone: 'gold', size: 64},
      {at: c(6, 5) + 14, text: "OUR SUM · COUNTING FROM 21'", tone: 'navy', size: 22}]},
    {from: c(7, 0) + 30, to: S[8], y: 640, lines: [
      {at: c(7, 0) + 30, text: 'Lions, 15 v 14', tone: 'cream', size: 60},
      {at: c(7, 1), text: '0 points', tone: 'gold', size: 130},
      {at: c(7, 2), text: 'Rest of the half', tone: 'cream', size: 52},
      {at: c(7, 3), text: 'Stormers 3–0', tone: 'cream', size: 72},
      {at: c(7, 4), text: 'Full time: 57–15', tone: 'gold', size: 72},
      {at: c(7, 4) + 14, text: 'VIA RUGBY365 · AFREEQUE · SA RUGBY MAGAZINE', tone: 'navy', size: 22}]},
    {from: c(8, 0), to: END + 30, y: 620, lines: [
      {at: c(8, 0), text: '1 cleanout', tone: 'cream', size: 64},
      {at: c(8, 1), text: '10 extra minutes', tone: 'gold', size: 76},
      {at: c(8, 2), text: '0 points conceded', tone: 'cream', size: 64},
      {at: c(8, 3), text: 'Yellow, or red?', tone: 'gold', size: 84},
      {at: c(8, 4), text: 'You be the referee', tone: 'cream', size: 56}]},
  ],
};
