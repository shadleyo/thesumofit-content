// Sport, by the numbers: "The hip-drop that split a rugby final." France 40-34 South Africa,
// Nations Championship Final, Allianz Stadium Twickenham, Sun 29 Nov 2026. Pitch theme.
// CROSS-VERIFIED (vftt.co.za match report + RugbyPass Springboks player ratings, Nations Championship
// final 2026; Arendse specifics corroborated independently by Yahoo Sports/Newswav "Kurt-Lee Arendse
// red card: why was the South Africa wing sent off against France"):
// Final 40-34 France, half-time 20-3 France (both reports). Arendse (SA) yellow-carded on the field by
// referee Karl Dickson for a hip-drop tackle on France's Louis Bielle-Biarrey, upgraded in the bunker by
// foul play review officer Richard Kelly to a 20-minute red (both reports + Yahoo/Newswav). Bielle-Biarrey
// left the field hurt (Yahoo/Newswav: Dickson described "a hyper-extension" of the legs; left on a medical
// cart). Hip-drop tackles were outlawed "ahead of the November leg of the Nations Championship" (Yahoo/
// Newswav) — no exact date or law number found in available sources, so neither is stated on screen.
// World Rugby chair Brett Robinson, on the new law (Yahoo/Newswav, also in novanews.co.za): "Once we
// looked at the evidence, it was clear the hip drop tackles whilst rare, could cause significant leg
// injuries." Other cards (RugbyPass ratings): Dupont (Fra) yellow for an early tackle on Feinberg-Mngomezulu
// while chasing a kick; Nche (SA) yellow for head contact at a breakdown; Feinberg-Mngomezulu (SA) yellow,
// professional foul; Poirot (Fra) yellow, high tackle on de Allende — 5 yellows total, 1 upgraded to red.
// Scorers (RugbyPass ratings): France — Attissogbe x2, Gailleton, Ollivon (late, go-ahead try), Ramos 4
// pens + 4 cons. South Africa — Feinberg-Mngomezulu, Hooker, + one more try credited inconsistently
// between report body/ratings (de Allende vs Etzebeth) — that scorer is deliberately left unnamed here.
// No quotes from Rassie Erasmus or any pundit on the card were found in either match report despite
// searching specifically; none are used. Positions illustrative, not to scale. No view taken on the officials.
import type {BoardRecipe, KF} from '../board';
import t from './ArendseHipDrop.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);  // beat start frames
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];
const CONTACT = c(2, 2) + 6;     // Arendse drops onto Bielle-Biarrey's legs
const GONE = S[4] + 10;          // board clears for the law explainer
const still = (x: number, y: number): KF[] => [[S[1], x, y]];

export const arendseHipDrop: BoardRecipe = {
  id: 'ArendseHipDrop', audio: 'audio/ArendseHipDrop.mp3', dur: END, series: 'Sport, by the numbers', ballUntil: GONE,
  match: 'France 40–34 South Africa · Nations Championship Final · 29 Nov 2026',
  note: 'Rebuilt from match reports. Positions illustrative, not to scale. One South African try is credited to different scorers by different outlets and is left unnamed here. No quotes on the card were found in either match report. No view taken on the officials.',
  teams: {a: 'South Africa', b: 'France', aColor: '#00843D', bColor: '#0055A4'},
  dots: [
    // South Africa defending / chasing (team a)
    {id: 'sa1', team: 'a', until: GONE, kf: [[S[1], 7, 9], [CONTACT, 9, 10]]},
    {id: 'arendse', team: 'a', label: 'KLA', until: GONE, kf: [[S[1], 9.5, 7.5], [CONTACT - 20, 12.5, 10.2], [CONTACT, 14.6, 11.8], [CONTACT + 25, 14.5, 11.5]], ring: [c(2, 2), S[4]]},
    {id: 'sa2', team: 'a', until: GONE, kf: [[S[1], 19, 8.5], [CONTACT, 18, 10]]},
    // France attacking towards South Africa's line (team b)
    {id: 'fr1', team: 'b', until: GONE, kf: [[S[1], 11, 20.5], [CONTACT, 11.5, 16]]},
    {id: 'biarrey', team: 'b', label: 'LBB', until: GONE, kf: [[S[1], 17, 21], [CONTACT - 20, 15.3, 15], [CONTACT, 14.8, 12.4], [CONTACT + 25, 14.7, 12.1]], ring: [c(2, 3), S[4]]},
    {id: 'fr2', team: 'b', until: GONE, kf: [[S[1], 23, 20], [CONTACT, 20, 16.5]]},
  ],
  ball: [[S[1], 17.3, 20.4], [CONTACT - 20, 15.6, 14.8], [CONTACT, 15.0, 12.3], [CONTACT + 25, 14.8, 12.0]],
  captions: [
    {from: S[0], to: S[1], kicker: 'Nations Championship final', lines: [{at: c(0, 0), text: 'A brand new law'}, {at: c(0, 1), text: "Its first real test"}, {at: c(0, 2), text: 'The hip-drop that split a final'}]},
    {from: S[1], to: S[2], kicker: 'Twickenham · HT France 20–3', lines: [{at: c(1, 0), text: 'Nations Championship final'}, {at: c(1, 1), text: 'France lead at the break'}, {at: c(1, 2), text: '20–3'}]},
    {from: S[2], to: S[3], kicker: 'Second half', lines: [{at: c(2, 0), text: 'Arendse tackles Bielle-Biarrey'}, {at: c(2, 2), text: 'Drops his weight on the legs'}, {at: c(2, 3), text: 'Bielle-Biarrey: medical cart'}]},
    {from: S[3], to: S[4], kicker: 'Referee Karl Dickson', lines: [{at: c(3, 0), text: 'Yellow, on the field'}, {at: c(3, 1), text: 'Foul play review: Richard Kelly'}, {at: c(3, 3), text: 'Upgraded to a 20-minute red'}]},
    {from: S[4], to: S[5], kicker: 'The new law', lines: [{at: c(4, 0), text: 'Hip-drop tackles: now outlawed'}, {at: c(4, 1), text: 'World Rugby · Brett Robinson'}]},
    {from: S[5], to: S[6], kicker: 'A card-heavy final', lines: [{at: c(5, 1), text: 'Dupont: yellow'}, {at: c(5, 2), text: 'Nche: yellow'}, {at: c(5, 3), text: '5 yellows, 1 upgraded'}]},
    {from: S[6], to: S[7], kicker: 'Full time · Twickenham', lines: [{at: c(6, 0), text: 'South Africa clawed back'}, {at: c(6, 1), text: "Ollivon's try, then the whistle"}]},
    {from: S[7], to: END + 30, kicker: 'The sum', lines: [{at: c(7, 0), text: '20 minutes'}, {at: c(7, 0) + 40, text: 'For a tackle that ended his night'}]},
  ],
  overlays: [
    {type: 'zone', from: c(2, 2), to: S[4], x: 12.2, y: 9.6, w: 5.2, h: 4.6},
    {type: 'burst', from: CONTACT, to: CONTACT + 40, x: 14.8, y: 12.0},
    {type: 'path', from: c(2, 2), to: S[4], pts: [[9.5, 7.5], [12.5, 10.2], [14.6, 11.8]], color: '#FFFFFF'},
    {type: 'label', from: CONTACT + 10, to: S[3], x: 20.2, y: 6.6, text: 'hip-drop', tone: 'cream', size: 32},
    {type: 'card', from: c(3, 0), to: c(3, 3), x: 19.5, y: 9.2, color: 'yellow'},
    {type: 'card', from: c(3, 3), to: S[4], x: 19.5, y: 9.2, color: 'red'},
    {type: 'label', from: c(3, 1), to: S[4], x: 7.2, y: 4.6, text: 'bunker review', tone: 'gold', size: 28},
    {type: 'card', from: c(5, 1), to: S[6], x: 9, y: 9, color: 'yellow'},
    {type: 'card', from: c(5, 2), to: S[6], x: 21, y: 9, color: 'yellow'},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 960, lines: [{at: c(0, 0), text: 'A brand new law', tone: 'cream', size: 70}, {at: c(0, 2), text: 'Its first big test', tone: 'gold', size: 84}]},
    {from: c(4, 0), to: S[5], y: 840, lines: [
      {at: c(4, 0), text: 'Hip-drop tackles:', tone: 'cream', size: 60},
      {at: c(4, 0) + 20, text: 'outlawed this window', tone: 'gold', size: 60},
      {at: c(4, 1), text: '"Could cause significant', tone: 'cream', size: 42},
      {at: c(4, 1) + 20, text: 'leg injuries"', tone: 'cream', size: 42},
      {at: c(4, 2) + 10, text: '— Brett Robinson, World Rugby', tone: 'navy', size: 34}]},
    {from: c(5, 3), to: S[6], y: 1000, lines: [{at: c(5, 3), text: '5 yellow cards', tone: 'gold', size: 66}, {at: c(5, 3) + 12, text: '1 upgraded to red', tone: 'cream', size: 54}]},
    {from: c(6, 2), to: S[7], y: 900, lines: [{at: c(6, 2), text: 'HT 20–3', tone: 'cream', size: 70}, {at: c(6, 2) + 12, text: 'FT 40–34', tone: 'gold', size: 140}]},
    {from: c(7, 1), to: END + 30, y: 980, lines: [{at: c(7, 1), text: 'Right call, or too light?', tone: 'cream', size: 74}, {at: c(7, 2), text: 'You be the referee', tone: 'gold', size: 60}]},
  ],
};
