// Sport, by the numbers: "Full time. Then this happened." France 40-34 South Africa, Nations
// Championship Final, Allianz Stadium Twickenham, Sun 29 Nov 2026. Pitch theme.
// CROSS-VERIFIED (balls.ie "Antoine Dupont controversial gesture at full time enrages South African
// fans" + RugbyPass "France prevail in gripping Nations Championship final over Springboks" + RTE
// "Attissogbe the hero as France beat Boks in thriller"):
// At the final whistle, footage shows Dupont "holding both fists underneath his eyes and imitating
// somebody crying" (balls.ie). The article is explicit: "it was not immediately clear who the gesture
// was directed towards" — Eben Etzebeth is not named as the target by any report found; he appears in
// the same closing passage only for a charge-down on Maxime Lucu that set up Manie Libbok's kick for a
// 34-33 South Africa lead. That charge-down/target link is this video's own inference, not a reported
// fact, so it is marked disputed on screen rather than stated.
// Chronology (RugbyPass + RTE, cross-verified): Attissogbe try, Gailleton try, HT 20-3 France. Dupont
// yellow-carded (10 min) for stopping Feinberg-Mngomezulu's chip kick (RTE). South Africa score through
// Etzebeth while Dupont is off (RugbyPass). Charles Ollivon's try put France back in control (balls.ie).
// Etzebeth charge-down on Lucu, Libbok kicks SA 34-33 up with about a minute left (balls.ie). France,
// down to 13 men, attack again; Dupont comes within metres himself after a Gailleton pass (balls.ie).
// Theo Attissogbe scores with the final play, 85th minute; Ramos converts; 40-34 France (balls.ie +
// RugbyPass). One South African social-media reaction quoted in balls.ie: "DuPont is such an arrogant
// person... Siya Kolisi would never behave like that!" — her post was mainly about a yellow card and
// replacements, the gesture one grievance among several; kept anonymous here (private individual).
// Context: France have now beaten South Africa twice in a fortnight; South Africa have lost three
// straight. Positions illustrative, not to scale. No view taken on what the gesture meant.
import type {BoardRecipe, KF} from '../board';
import t from './DupontTears.timing.json';

const T = t as {dur: number; cues: number[]}[];
const S = T.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s.dur], [0]);
const c = (beat: number, cue: number) => S[beat] + T[beat].cues[cue];
const END = S[T.length];

const DUPONT_BIN = c(1, 0) + 28;
const ETZ_TRY = c(1, 1) + 15;
const OLLIVON_TRY = c(1, 2) + 35;
const CHARGEDOWN = c(2, 0) + 35;
const LIBBOK_KICK = c(2, 1) + 16;
const DUPONT_DASH = c(3, 2) - 44;
const DUPONT_NEAR_TRY = c(3, 2) + 36;
const ATTISSOGBE_TRY = c(4, 1) - 30;
const WHISTLE = c(5, 0) + 8;
const GESTURE = c(5, 1) + 8;
const DISPUTED_MARK = c(6, 0);
const GONE = S[7] + 10;

export const dupontTears: BoardRecipe = {
  id: 'DupontTears', audio: 'audio/DupontTears.mp3', dur: END, series: 'Sport, by the numbers', ballUntil: ATTISSOGBE_TRY + 40,
  match: 'France 40–34 South Africa · Nations Championship Final · 29 Nov 2026',
  note: 'Rebuilt from match reports. Positions illustrative, not to scale. No report names who Dupont’s gesture was aimed at — the Etzebeth link here is this video’s own inference, marked disputed. No view taken on what the gesture meant.',
  teams: {a: 'South Africa', b: 'France', aColor: '#00843D', bColor: '#0055A4'},
  dots: [
    {id: 'dupont', team: 'b', label: 'AD', until: END, kf: [
      [S[1], 15, 14], [DUPONT_BIN - 5, 15, 13], [DUPONT_BIN + 40, 3, 13], [ETZ_TRY, 3, 13],
      [OLLIVON_TRY, 8, 14], [CHARGEDOWN, 10, 13], [LIBBOK_KICK, 13, 11], [DUPONT_DASH, 14, 15],
      [DUPONT_NEAR_TRY, 13, 5], [ATTISSOGBE_TRY, 12, 6], [WHISTLE, 16, 9], [GESTURE, 17, 8], [END, 17, 8],
    ], ring: [GESTURE, S[6]]},
    {id: 'etzebeth', team: 'a', label: 'EE', until: END, kf: [
      [S[1], 17, 13], [DUPONT_BIN, 17, 12], [ETZ_TRY - 20, 15, 6], [ETZ_TRY, 16, 4], [OLLIVON_TRY, 16, 9],
      [CHARGEDOWN - 10, 18, 15], [CHARGEDOWN, 19, 14], [LIBBOK_KICK, 18, 12], [DUPONT_DASH, 17, 8],
      [DUPONT_NEAR_TRY, 17, 5], [ATTISSOGBE_TRY, 19, 6], [WHISTLE, 18, 9], [GESTURE, 18, 8], [END, 18, 8],
    ]},
    {id: 'ollivon', team: 'b', label: 'CO', until: S[2], kf: [[OLLIVON_TRY - 30, 13, 9], [OLLIVON_TRY, 13, 5]]},
    {id: 'attissogbe', team: 'b', label: 'TA', until: S[5], kf: [[ATTISSOGBE_TRY - 50, 21, 9], [ATTISSOGBE_TRY, 20, 4]]},
    {id: 'frsup', team: 'b', until: GONE, kf: [[S[1], 12, 15], [CHARGEDOWN, 11, 16], [DUPONT_DASH, 13, 17], [ATTISSOGBE_TRY, 14, 10], [END, 14, 10]]},
    {id: 'sasup', team: 'a', until: GONE, kf: [[S[1], 20, 11], [CHARGEDOWN, 21, 13], [DUPONT_DASH, 19, 9], [ATTISSOGBE_TRY, 21, 8], [END, 21, 8]]},
    {id: 'target', team: 'b', label: '?', disputed: true, until: c(6, 2) + 60, kf: [[DISPUTED_MARK, 17.5, 7.3], [DISPUTED_MARK + 140, 17.5, 7.3]]},
  ],
  ball: [
    [S[1], 15, 14], [DUPONT_BIN - 5, 15, 13], [ETZ_TRY - 20, 17, 6], [ETZ_TRY, 16, 4],
    [OLLIVON_TRY - 30, 13, 9], [OLLIVON_TRY, 13, 5], [CHARGEDOWN - 10, 19, 15], [CHARGEDOWN, 19, 14],
    [LIBBOK_KICK, 16, 10], [DUPONT_DASH, 15, 16], [DUPONT_NEAR_TRY, 14, 4],
    [ATTISSOGBE_TRY - 50, 21, 9], [ATTISSOGBE_TRY, 20, 4],
  ] as KF[],
  captions: [
    {from: S[0], to: S[1], kicker: 'Nations Championship final', lines: [{at: c(0, 0), text: 'Full time, Twickenham'}, {at: c(0, 1), text: 'France have just won it'}, {at: c(0, 2), text: 'Then Dupont does this'}]},
    {from: S[1], to: S[2], kicker: 'Second half', lines: [{at: c(1, 0), text: 'Dupont sin-binned'}, {at: c(1, 1), text: 'South Africa score: Etzebeth'}, {at: c(1, 2), text: "Ollivon's try: France lead again"}]},
    {from: S[2], to: S[3], kicker: 'South Africa fight back', lines: [{at: c(2, 0), text: 'Etzebeth charges down the clearance'}, {at: c(2, 1), text: 'Libbok kicks South Africa ahead'}, {at: c(2, 2), text: '34–33, a minute left'}]},
    {from: S[3], to: S[4], kicker: 'France, down to 13', lines: [{at: c(3, 0), text: 'One more attack'}, {at: c(3, 2), text: 'Dupont himself goes close'}]},
    {from: S[4], to: S[5], kicker: '85th minute', lines: [{at: c(4, 0), text: 'Attissogbe finishes it'}, {at: c(4, 1), text: 'Ramos converts'}, {at: c(4, 2), text: '40–34, France — twice in a fortnight'}]},
    {from: S[5], to: S[6], kicker: 'Full time', lines: [{at: c(5, 0), text: 'Dupont holds both fists under his eyes'}, {at: c(5, 2), text: 'He mimes crying'}]},
    {from: S[6], to: S[7], kicker: 'Who was it for?', lines: [{at: c(6, 0), text: 'No report says'}, {at: c(6, 3), text: '"Dupont is such an arrogant person"'}, {at: c(6, 4), text: '"Kolisi would never behave like that"'}]},
    {from: S[7], to: END + 30, kicker: 'The sum', lines: [{at: c(7, 0), text: '4 seconds, after a final decided by inches'}, {at: c(7, 2), text: 'Theatre, or disrespect?'}]},
  ],
  overlays: [
    {type: 'card', from: DUPONT_BIN, to: OLLIVON_TRY, x: 15, y: 13, color: 'yellow'},
    {type: 'burst', from: ETZ_TRY, to: ETZ_TRY + 40, x: 16, y: 4},
    {type: 'burst', from: OLLIVON_TRY, to: OLLIVON_TRY + 40, x: 13, y: 5},
    {type: 'label', from: CHARGEDOWN, to: c(2, 2) + 30, x: 22, y: 14, text: 'charge-down', tone: 'cream', size: 30},
    {type: 'zone', from: CHARGEDOWN, to: c(2, 3) + 40, x: 14, y: 9, w: 10, h: 8},
    {type: 'path', from: DUPONT_DASH, to: DUPONT_NEAR_TRY + 20, pts: [[14, 15], [13, 10], [13, 5]], color: '#FFFFFF'},
    {type: 'burst', from: ATTISSOGBE_TRY, to: ATTISSOGBE_TRY + 40, x: 20, y: 4},
    {type: 'label', from: GESTURE, to: S[6], x: 17, y: 4, text: 'mock tears', tone: 'gold', size: 32},
    {type: 'label', from: DISPUTED_MARK, to: c(6, 2) + 60, x: 20.5, y: 6.3, text: 'aimed at?', tone: 'navy', size: 24},
  ],
  bigs: [
    {from: c(0, 0), to: S[1], y: 960, lines: [{at: c(0, 0), text: 'Full time.', tone: 'cream', size: 70}, {at: c(0, 0) + 70, text: 'Then this happened.', tone: 'gold', size: 80}]},
    {from: c(4, 2), to: S[5], y: 900, lines: [{at: c(4, 2), text: '40–34', tone: 'gold', size: 130}, {at: c(4, 2) + 20, text: 'France, twice in a fortnight', tone: 'cream', size: 46}]},
    {from: c(6, 3), to: S[7], y: 980, lines: [{at: c(6, 3), text: '"Arrogant"', tone: 'gold', size: 64}, {at: c(6, 4), text: '— one SA fan, online', tone: 'navy', size: 34}]},
    {from: c(7, 2), to: END + 30, y: 900, lines: [{at: c(7, 2), text: 'Theatre, or disrespect?', tone: 'cream', size: 64}, {at: c(7, 3), text: 'You be the referee', tone: 'gold', size: 56}]},
  ],
};
