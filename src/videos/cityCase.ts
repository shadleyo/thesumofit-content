// Long-form (16:9, ~9.5 min), Sport, by the numbers: "Could City's punishment keep United up?" — the Man City 115-charges case,
// precedents, sanction maths and timeline. Sourcing log: research/2026-12-16-city-deduction-sources.md (CityCase section).
// Table: Sky Sports, updated 14 Dec 2026 (P15). Projections: points per game x 38 (City 70.9, Ipswich 30.4, United/Palace 27.9).
// Single-outlet items are labelled on screen (SI email; Sky News sanction-appeal line; Euronews CAS line; Daily Mail £800m).
import {WideRecipe, WScene, WBody} from '../wide';
import t from './CityCase.timing.json';

const proj = (f: (d: number) => number) => Object.fromEntries(Array.from({length: 51}, (_, d) => [String(d), +f(d).toFixed(2)]));

const scenes: WBody[] = [
  {type: 'hook', kicker: 'Premier League · after 15 games', lines: ['United: *19th.*', 'City: *2nd.*'], question: 'Could City’s punishment decide who goes down?'},
  {type: 'hook', kicker: 'The idea doing the rounds', lines: ['Dock City enough points…', '*United are safe?*'], question: 'The verdict. The precedents. The maths. The clock.'},
  {type: 'hook', kicker: 'The Sum of It · Sport, by the numbers', lines: ['Could City’s punishment', '*keep United up?*']},
  {type: 'chapter', n: '1', title: 'How we\n*got here.*'},
  {type: 'reveal', kicker: 'Football Leaks → UEFA → CAS', items: [
    {label: 'DER SPIEGEL LEAKS', value: 'Nov ’18'},
    {label: 'UEFA BAN · 2020', value: '2 yrs', color: 'alert'},
    {label: 'AFTER CAS · 2020', value: 'Lifted', color: 'accent'},
  ], punch: 'Fine: €30m → *€10m.*'},
  {type: 'hook', kicker: 'Premier League investigation', lines: ['Began:', '*December 2018.*']},
  {type: 'reveal', kicker: 'Charged · 6 February 2023', items: [
    {label: 'CHARGES', value: '115', color: 'alert'},
    {label: 'SEASONS COVERED', value: '9'},
  ], punch: '2009 to *2018.*'},
  {type: 'rank', kicker: 'The 115 charges', max: 60, footnote: 'Pay details: *players and managers.* PSR: *profit and sustainability.*', rows: [
    {label: 'Financial info', value: 54, display: '54'},
    {label: 'Pay details', value: 14, display: '14'},
    {label: 'PSR rules', value: 7, display: '7'},
    {label: 'UEFA rules', value: 5, display: '5'},
    {label: 'Not co-operating', value: 35, display: '35', color: 'alert'},
  ]},
  {type: 'reveal', kicker: 'Behind closed doors', items: [
    {label: 'HEARING DAYS', value: '42'},
    {label: 'WAIT FOR VERDICT', value: '~22 mths'},
    {label: 'INVESTIGATION → VERDICT', value: '7y 9m', color: 'alert'},
  ], punch: 'Hearing ended *December 2024.*'},
  {type: 'chapter', n: '2', title: 'The\n*verdict.*'},
  {type: 'reveal', kicker: 'Premier League · 29 September 2026', items: [
    {label: 'FINANCIAL CHARGES PROVEN', value: '80 / 80', color: 'alert'},
    {label: 'CO-OPERATION CHARGES PROVEN', value: '34 / 35', color: 'alert'},
  ], punch: 'Guilty: *114 of 115.*'},
  {type: 'hook', kicker: 'Richard Masters · Premier League chief executive', lines: ['“The most significant', 'in Premier League *history.*”'], question: '“Systematically broke Premier League rules for nearly a decade.” · via Sky Sports'},
  {type: 'hook', kicker: 'Manchester City', lines: ['“Disappointed', '*and surprised.*”'], question: '“Clear material errors of law, principle and fact.” Appealed 1 October.'},
  {type: 'reveal', kicker: 'Full decision · published 6 December 2026', items: [
    {label: 'PAGES', value: '958'},
    {label: 'RECORDED AS SPONSORSHIP', value: '£830m+', color: 'alert'},
  ], punch: 'Found to be *the owner’s own money.*'},
  {type: 'reveal', kicker: 'Two headline figures · two different measures', items: [
    {label: 'INCOME + COSTS KEPT OFF THE BOOKS', value: '£900m+', color: 'alert'},
    {label: 'PAID TO ROBERTO MANCINI', value: '£8.866m'},
  ], punch: 'Via a company *registered in Mauritius.*'},
  {type: 'hook', kicker: 'One outlet · Sports Illustrated', lines: ['February 2010 email:', '“tagging” *extra funding*'], question: '…onto Abu Dhabi sponsorship deals.'},
  {type: 'hook', kicker: 'The commission found', lines: ['No direct evidence', '*the owner knew.*'], question: 'City reject the findings, and are appealing.'},
  {type: 'chapter', n: '3', title: 'What could the\n*punishment be?*'},
  {type: 'list', kicker: 'Sanction · not yet decided', items: ['Set at a *separate hearing*, only if the appeal fails.', 'A fine. *Points.* Expulsion.', 'Titles *could be taken away.*']},
  {type: 'hook', kicker: 'The extreme end · if City were expelled', lines: ['Apply to rejoin.', 'Start in *League Two.*'], question: 'Only if the 72 league clubs vote them in. · via Sky Sports'},
  {type: 'people', kicker: 'Two finance experts · both before the verdict', footnote: 'Both via Goal. *Guesses, not decisions.*', people: [
    {name: 'Rob Wilson', color: 'paper', tag: 'SHEFFIELD HALLAM · JAN 2025', note: '“Somewhere between 20 and 40.”', statLabel: 'POINTS', stat: '20–40'},
    {name: 'Kieran Maguire', color: 'alert', tag: 'THE OVERLAP · FEB 2026', note: '40 to 60, called “logical”.', statLabel: 'POINTS', stat: '40–60'},
  ]},
  {type: 'rank', kicker: 'Biggest points deductions in English football', max: 32, rows: [
    {label: 'Luton · 2008-09', value: 30, display: '−30 · record', color: 'alert'},
    {label: 'Derby · 2021-22', value: 21, display: '−21'},
    {label: '2 clubs · 2008-09', value: 17, display: '−17 · Bournemouth, Rotherham'},
    {label: 'Leeds · 2007-08', value: 15, display: '−15'},
    {label: 'Everton · 2023-24', value: 8, display: '−8 · Premier League', color: 'accent'},
    {label: 'Forest · 2023-24', value: 4, display: '−4 · Premier League', color: 'accent'},
  ]},
  {type: 'hook', kicker: 'City’s case', lines: ['114 proven charges.', '*Nine seasons.*'], question: 'Some of the guesses start beyond the record.'},
  {type: 'chapter', n: '4', title: 'The\n*maths.*'},
  {type: 'rank', kicker: 'Table after 15 games · Sky Sports, 14 Dec 2026', max: 30, footnote: 'Palace: level on points, *three goals worse off.*', rows: [
    {label: '2nd · Man City', value: 28, display: '28 pts'},
    {label: '17th · Sunderland', value: 13, display: '13 pts'},
    {label: '18th · Ipswich', value: 12, display: '12 pts'},
    {label: '19th · Man United', value: 11, display: '11 pts', color: 'alert'},
    {label: '20th · Palace', value: 11, display: '11 pts'},
  ]},
  {type: 'rank', kicker: 'Projected to 38 games · points per game × 38', max: 75, footnote: '*Arithmetic, not a forecast.* Form changes.', rows: [
    {label: 'Man City', value: 70.9, display: '~71'},
    {label: 'Ipswich (18th)', value: 30.4, display: '~30'},
    {label: 'Man United', value: 27.9, display: '~28', color: 'alert'},
    {label: 'Palace', value: 27.9, display: '~28'},
  ]},
  {type: 'race', kicker: 'Points off City · arithmetic', xLabel: 'Points deducted', xStart: 0, xEnd: 45, xTicks: [0, 10, 20, 30, 40],
    yMax: 80, yTicks: [0, 20, 40, 60, 80], unit: 'pts',
    series: [
      {name: 'Man City · projected', color: 'paper', data: proj((d) => 70.93 - d)},
      {name: '18th place · Ipswich', color: 'muted', data: proj(() => 30.4)},
      {name: 'Man United', color: 'alert', data: proj(() => 27.87)},
    ],
    notes: [
      {at: 10, x: 10, yValue: 76, text: '−10: still 5th'},
      {at: 20, x: 20, yValue: 66, text: '−20: 11th'},
      {at: 30, x: 30, yValue: 56, text: '−30, the Luton record: 13th'},
      {at: 40, x: 21, yValue: 22, text: '−40: 17th, safe'},
      {at: 42, x: 21, yValue: 14, text: '−42: bottom three', color: 'alert'},
      {at: 44, x: 21, yValue: 6, text: '−44: bottom of the league', color: 'alert'},
    ]},
  {type: 'hook', kicker: 'The catch', lines: ['Only the club in 18th', '*is saved.*'], question: 'On these numbers: Ipswich, not United. Even −60 leaves United in the bottom three.'},
  {type: 'reveal', kicker: 'Half the sum · United must climb too', items: [
    {label: 'UNITED NOW', value: '11 pts', color: 'alert'},
    {label: 'IPSWICH NOW', value: '12 pts'},
    {label: 'GAMES LEFT', value: '23'},
  ], punch: 'One point. *Twenty-three games.*'},
  {type: 'reveal', kicker: 'If it lands next season · arithmetic only', items: [
    {label: 'CITY POINTS PER GAME', value: '~1.9'},
    {label: 'GAMES TO ZERO AT −40', value: '21', color: 'alert'},
    {label: 'GAMES TO ZERO AT −60', value: '32', color: 'alert'},
  ], punch: 'Out of *38.*'},
  {type: 'chapter', n: '5', title: 'The\n*clock.*'},
  {type: 'reveal', kicker: 'City’s appeal · London', items: [
    {label: 'BEGAN', value: '14 Dec'},
    {label: 'MUST END BY', value: '24 Dec'},
    {label: 'THEN, TO DECIDE', value: '30 days', color: 'alert'},
  ], punch: 'Up to five days of hearing. *Decision: mid-to-late January.*'},
  {type: 'list', kicker: 'If City lose the appeal', items: ['Sanction hearing: *no date set.*', 'Either side can appeal the sanction. *(Sky News)*', 'No route to CAS. UK courts, *limited grounds.* (Euronews)']},
  {type: 'reveal', kicker: 'This season', items: [
    {label: 'FINAL DAY', value: '30 May'},
    {label: 'TIME LEFT', value: '~4 mths'},
    {label: 'WHICH SEASON IT HITS', value: 'Unclear', color: 'alert'},
  ], punch: 'Decision. Sanction. *Any appeal.*'},
  {type: 'chapter', n: '6', title: 'Beyond\n*the table.*'},
  {type: 'list', kicker: 'Clubs preparing claims · via the Guardian', items: ['Liverpool: 2nd in 2013-14, *2 pts behind.*', 'Man United: 2nd in 2017-18, *19 behind.*', 'Tottenham: *Champions League places.*', 'Arsenal: 5th in 2016-17, *75 pts to 78.*']},
  {type: 'hook', kicker: 'What the claims could be worth', lines: ['The Guardian: *“hundreds of millions.”*', 'Daily Mail, speculating: *£800m.*'], question: 'No claim filed in court yet, per the reports.'},
  {type: 'rank', kicker: 'City titles inside the charge period · margin over 2nd', max: 20, footnote: 'Sports Illustrated: stripping them *“extremely unlikely.”*', rows: [
    {label: '2011-12 · Man Utd', value: 0.6, display: 'goal difference'},
    {label: '2013-14 · Liverpool', value: 2, display: '2 points'},
    {label: '2017-18 · Man Utd', value: 19, display: '19 points'},
  ]},
  {type: 'chapter', n: '7', title: 'The\n*sum.*'},
  {type: 'list', kicker: 'Three things to take away', items: ['*−42* drops City into the bottom three.', 'It only saves *18th*. United are 19th.', 'The clock may matter *more than the number.*']},
  {type: 'outro', lines: 'Big enough. In time.\n*And one place for United.*',
    disclaimer: 'Every figure is sourced in the description. Projections: points per game × 38 from the Sky Sports table of 14 Dec 2026 — arithmetic, not a forecast.\nCity deny wrongdoing and are appealing. No sanction has been set.'},
];

export const cityCase: WideRecipe = {
  id: 'CityCase', audio: 'audio/CityCase.mp3', series: 'Sport, by the numbers · The City case',
  scenes: scenes.map((s, i) => ({...s, ...(t as {dur: number; cues: number[]}[])[i]}) as WScene),
};
