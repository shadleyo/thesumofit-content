"""THE BAN THAT FOLLOWED THE BAN (Mzwandile Stick documentary) - voice each scene, build the timeline.
Usage: python3 calc/stick_build.py [--novoice]
Writes public/audio/StickBan.mp3, calc/StickBan-words.json, src/stick/data/timeline_main.json.
Sourcing: research/2026-12-09-stick-sources.md. The ElevenLabs key lives in ~/.secrets/elevenlabs."""
import base64, json, os, re, subprocess, sys, urllib.request

VOICE, MODEL, FPS, GAP, TAIL = "onwK4e9ZLuTAKqWW03F9", "eleven_v4", 30, 0.45, 14.0
TMP = "/tmp/claude-0/stickvo"; os.makedirs(TMP, exist_ok=True)

SRC_WR = "World Rugby, 16 July 2026; The Citizen"
SRC_ERAS = "RTÉ, The Citizen, SuperSport, The42"
SRC_FIJI = "RugbyPass, SuperSport, Kildare Nationalist, The42"
SRC_QUOTE = "The42, RugbyPass, Planet Rugby, SuperSport"
SRC_RULING = "The42, SuperSport, Planet Rugby, RugbyPass (9 Dec 2026)"

# (id, narration, spec, step cue phrases)  - every cue must appear in that segment's narration
SEG = [
 ("s01", "Next July, South Africa play the All Blacks twice, in New Zealand.",
  {"scene": "thumb", "img": "stick/t4.jpg", "kicker": "JULY 2027 · NEW ZEALAND v SOUTH AFRICA", "dim": 0.15}, []),
 ("s02", "Their head coach won't be there. Rassie Erasmus is banned.",
  {"scene": "slam", "top": "HEAD COACH", "word": "BANNED", "chip": "6 MATCHES", "who": "Rassie Erasmus", "photo": "Rassie Erasmus"}, ["rassie erasmus"]),
 ("s03", "And as of the ninth of December, neither will his assistant, Mzwandile Stick.",
  {"scene": "slam", "top": "ASSISTANT COACH", "word": "BANNED", "chip": "2 MATCHES", "who": "Mzwandile Stick", "photo": "Mzwandile Stick", "chipTone": "red"}, ["mzwandile stick"]),
 ("s04", "Two Springbok coaches. Two bans. Twenty-two days apart. Both for things they said at press conferences.",
  {"scene": "words", "lines": [["Two Springbok coaches.", "cream", 92], ["Two bans.", "cream", 92], ["22 days apart.", "gold", 92], ["Both for what they said at press conferences.", "mute", 46]], "src": SRC_ERAS + "; " + SRC_RULING},
  ["two bans", "twenty-two days", "both for"]),
 ("s05", "Not for a punch. Not for a tackle. For words. So what exactly did Stick say, who decided it crossed a line, and what will it cost South Africa?",
  {"scene": "words", "lines": [["Not a punch.", "mute", 70], ["Not a tackle.", "mute", 70], ["Words.", "gold", 120]]}, ["not for a tackle", "for words"]),
 ("s06", "This is the ban that followed the ban.",
  {"scene": "title", "t": "The Ban That Followed the Ban", "sub": "Mzwandile Stick, and rugby's new line on what coaches can say", "kicker": "THE SUM OF IT · SPORT, BY THE NUMBERS", "hold": 2.0}, []),

 ("s07", "Part one. The machinery.", {"scene": "chapter", "n": "ONE", "t": "The machinery", "sub": "A new rule for what coaches say", "hold": 0.6}, []),
 ("s08", "In July, World Rugby introduced something new: the Match Official Abuse Sanction Process. It targets public comments that allege bias, improper motive or outside influence by match officials. A panel of three reads what was said. The outcome can be no action at all, a guidance letter, a formal warning, or an automatic suspension.",
  {"scene": "ladder", "kicker": "World Rugby · Match Official Abuse Sanction Process · July 2026", "head": "Comments alleging bias, improper motive or outside influence",
   "rungs": ["No further action", "Guidance letter", "Formal warning", "Automatic suspension"], "src": SRC_WR},
  ["a panel of three", "no action at all", "a guidance letter", "a formal warning", "an automatic suspension"]),
 ("s09", "It has teeth. Italy's head coach, Gonzalo Quesada, was given an automatic two-match suspension under it. And in November, it reached South Africa.",
  {"scene": "cases", "cards": [["Gonzalo Quesada", "Italy head coach", "Automatic 2-match suspension"], ["Rassie Erasmus", "South Africa head coach", "6-match suspension"]], "src": "World Rugby; " + SRC_ERAS},
  ["and in november"]),
 ("s10", "South Africa lost to France in Paris, twenty-one points to nineteen.",
  {"scene": "score", "kicker": "Nations Championship · Paris", "a": "France", "as": 21, "b": "South Africa", "bs": 19, "src": "RTÉ, The Citizen"}, []),
 ("s11", "Afterwards, at a press conference, Erasmus said the television match official had missed seventeen knee-drop tackles by French players. And he asked whether match-fixing might be at play.",
  {"scene": "seventeen", "n": 17, "l": "knee-drop tackles Erasmus said the TMO missed", "q": "…and he questioned whether match-fixing might be at play", "src": "SuperSport, The Citizen, RTÉ"},
  ["seventeen knee-drop", "match-fixing"]),
 ("s12", "According to The Citizen, the panel found his comments suggested officials had acted with bias, or deliberately influenced the outcome of a match. The sanction, announced on the seventeenth of November: six international matches.",
  {"scene": "doc", "date": "17 NOV 2026 · PANEL FINDING, AS REPORTED BY THE CITIZEN", "head": "Rassie Erasmus: six-match suspension", "photoName": "Rassie Erasmus",
   "body": ["bias/prejudice, or", "deliberately influenced", "the outcome of a match"], "src": "The Citizen (finding wording); RTÉ, The42 (sanction)"},
  ["with bias", "deliberately influenced", "six international"]),

 ("s13", "Part two. The tackle. And it happened in a match South Africa weren't even playing in.",
  {"scene": "chapter", "n": "TWO", "t": "The tackle", "sub": "A match South Africa weren't playing in", "hold": 0.4}, []),
 ("s14", "Saturday the fourteenth of November. Ireland beat Fiji, forty-three points to fifteen, at the Aviva Stadium in Dublin.",
  {"scene": "score", "kicker": "Nations Championship · Aviva Stadium · 14 Nov 2026", "a": "Ireland", "as": 43, "b": "Fiji", "bs": 15, "bg": {"img": "x_aviva", "dim": 0.84}, "src": "RugbyPass"}, []),
 ("s15", "Ireland fly-half Sam Prendergast tackled Fiji's captain, Peceli Yato. Yato broke through it and scored, then went off injured. Prendergast was then cited, for an alleged hip-drop tackle.",
  {"scene": "flow", "title": "Ireland v Fiji · 14 November", "nodes": [["The tackle", "Prendergast on Yato", ""], ["Yato", "Scores, then off injured", ""], ["Citing", "Alleged hip-drop tackle", "ok"]], "src": "RugbyPass, Kildare Nationalist (PA), Planet Rugby, SuperSport"},
  ["yato broke", "prendergast was then cited"]),
 ("s16", "An independent disciplinary committee heard the case, and dismissed the citing. No ban. Prendergast was free to face South Africa.",
  {"scene": "words", "lines": [["Citing dismissed.", "gold", 104], ["No ban.", "cream", 80], ["Free to face South Africa.", "cream", 64]], "src": SRC_FIJI},
  ["no ban", "prendergast was free"]),

 ("s17", "Part three. The press conference.", {"scene": "chapter", "n": "THREE", "t": "The press conference", "sub": "Dublin, the day before Ireland v South Africa", "hold": 0.4}, []),
 ("s18", "The day before Ireland played South Africa, the Springbok assistant coach Mzwandile Stick faced the media in Dublin. And he brought up Prendergast.",
  {"scene": "thumb", "img": "stick/stick_left.jpg", "side": True, "kicker": "DUBLIN · THE DAY BEFORE IRELAND v SOUTH AFRICA", "line": "Mzwandile Stick", "sub": "Springbok assistant coach", "src": "The42, Planet Rugby, SuperSport"}, []),
 ("s19", "His words: If that was a Fijian player tackling an Irish player with that hip-drop, that player would be in Fiji now.",
  {"scene": "quote", "q": "If that was a Fijian player tackling an Irish player with that hip-drop, that player would be in Fiji now.", "who": "Mzwandile Stick · Dublin press conference", "src": SRC_QUOTE}, []),
 ("s20", "And: It's becoming a trend now. When you come to Ireland, players will be suspended.",
  {"scene": "quote", "q": "It's becoming a trend now when you come to Ireland, players will be suspended.", "who": "Mzwandile Stick · Dublin press conference", "src": "The42, RugbyPass"}, []),
 ("s21", "Read those again. They aren't about a referee's call. They're about the committee that cleared Prendergast, and whether it would have treated a Fijian player the same way.",
  {"scene": "words", "lines": [["Not about a referee's call.", "mute", 64], ["About the committee that cleared Prendergast.", "cream", 64], ["Same verdict for a Fijian player?", "gold", 64]]},
  ["they're about the committee", "and whether"]),
 ("s22", "The next day, Prendergast started at fly-half, and Ireland beat South Africa, twenty points to seventeen.",
  {"scene": "score", "kicker": "Nations Championship · Aviva Stadium · 21 Nov 2026", "a": "Ireland", "as": 20, "b": "South Africa", "bs": 17, "bg": {"img": "x_aviva", "dim": 0.84}, "src": "Irish News (score); The42 (Prendergast at 10)"}, []),

 ("s23", "Part four. The ruling.", {"scene": "chapter", "n": "FOUR", "t": "The ruling", "sub": "9 December 2026", "hold": 0.4}, []),
 ("s24", "On the ninth of December, an independent disciplinary committee suspended Stick for two matches.",
  {"scene": "slam", "top": "9 DECEMBER 2026", "word": "BANNED", "chip": "2 MATCHES", "who": "Mzwandile Stick", "photo": "Mzwandile Stick", "chipTone": "gold", "src": SRC_RULING}, ["two matches"]),
 ("s25", "Its finding has been reported in two ways. As an attack on the impartiality and integrity of disciplinary committees. And as an attack on the credibility and competence of the Prendergast committee. Either way, the target was the panel, not the referee.",
  {"scene": "wording", "kicker": "The committee's finding", "a": ["An attack on the impartiality and integrity of Disciplinary Committees", "The42 · Planet Rugby"],
   "b": ["An attack on the credibility and competence of the Prendergast Committee", "SuperSport · RugbyPass"], "tail": "The target: the panel, not the referee"},
  ["and as an attack", "either way"]),
 ("s26", "Here's the twist. The complaint against Stick was not brought under the new Match Official Abuse process. But the committee said that process was the appropriate reference for sanctioning. A different route. The same yardstick.",
  {"scene": "tracks", "src": "The42, RugbyPass, Planet Rugby"}, ["but the committee", "a different route"]),
 ("s27", "The ban covers the whole match day. No coaching. No entering the stadium, or the coaches' box. No feedback sessions with match officials. No media duties.",
  {"scene": "banlist", "kicker": "Banned from, on match day", "items": ["Coaching", "Entering the stadium or coaches' box", "Feedback with match officials", "Media duties"], "src": "The42, SuperSport, Planet Rugby"},
  ["no coaching", "no entering", "no feedback", "no media"]),
 ("s28", "One report, from SuperSport, says the written decision records that Stick admitted the misconduct. We found no apology, and no appeal, in any report so far.",
  {"scene": "words", "kicker": "One report · SuperSport", "lines": [["Stick admitted misconduct, per the written decision.", "cream", 54], ["Apology: none reported.", "mute", 54], ["Appeal: none reported.", "mute", 54]]},
  ["we found no apology", "and no appeal"]),

 ("s29", "Part five. The bill.", {"scene": "chapter", "n": "FIVE", "t": "The bill", "sub": "What the bans cost South Africa", "hold": 0.4}, []),
 ("s30", "The ban applies to South Africa's next two men's Tests. Reports of the statement list them as New Zealand against South Africa, on the tenth and the seventeenth of July, twenty twenty-seven.",
  {"scene": "dates", "kicker": "From the Fiji Test to the All Blacks", "events": [["14 NOV", "Ireland 43–15 Fiji · the tackle"], ["17 NOV", "Erasmus: 6 matches"], ["21 NOV", "Ireland 20–17 SA"], ["9 DEC", "Stick: 2 matches"], ["10 JUL 2027", "NZ v SA"], ["17 JUL 2027", "NZ v SA"]],
   "start": 3, "src": "The42, SuperSport, Planet Rugby (July dates as listed in the statement; RugbyPass: not yet confirmed)"},
  ["reports of the statement", "the tenth", "the seventeenth"]),
 ("s31", "Erasmus's six-match ban reaches those Tests too. So when South Africa meet the All Blacks next July, the head coach and his assistant will both be absent.",
  {"scene": "bench", "src": "SuperSport, RTÉ, Planet Rugby"}, ["so when south africa", "will both be absent"]),
 ("s32", "Twenty-two days separate the two bans. Six matches, and two matches. And both men miss the same two Tests.",
  {"scene": "stat", "v": "22 days", "l": "between Erasmus's ban (17 Nov) and Stick's (9 Dec) · 6 + 2 matches · the same two Tests"}, []),

 ("s33", "Part six. Two ways to read it.", {"scene": "chapter", "n": "SIX", "t": "Two ways to read it", "hold": 0.4}, []),
 ("s34", "The case for the sanction: committees only work if people trust them. And Stick didn't just say they got it wrong. He suggested a different shirt would have meant a different outcome. The question it raises: two Springbok coaches banned in twenty-two days, for what they said in public. Where does criticism end, and misconduct begin?",
  {"scene": "split", "a": "The case for the sanction", "al": ["Committees only work if people trust them", "Not 'they got it wrong', but 'a different shirt, a different outcome'"],
   "b": "The question it raises", "bl": ["Two Springbok coaches banned in 22 days", "Where does criticism end, and misconduct begin?"]},
  ["and stick didn't", "the question it raises", "where does criticism"]),
 ("s35", "And one voice is missing. Peceli Yato, the player injured in the tackle that started all of this. We found no public comment from him, or from Fiji, in the reporting.",
  {"scene": "words", "lines": [["One voice is missing.", "cream", 84], ["Peceli Yato · Fiji captain", "gold", 56], ["No public comment found in the reporting.", "mute", 46]]},
  ["peceli yato", "we found no"]),
 ("s36", "And what we couldn't confirm. We haven't seen the written decision ourselves, only how outlets quoted it. No appeal has been reported. And the July dates come from reports of the statement, not a fixture list we could check.",
  {"scene": "gaps", "items": [["The written decision", "Quoted by outlets; not seen by us"], ["An appeal", "None reported"], ["10 and 17 July 2027", "From reports of the statement; RugbyPass: not yet confirmed"], ["Yato or Fiji response", "None found"]]},
  ["we haven't seen", "no appeal", "and the july"]),
 ("s37", "This isn't a story about corruption, or persecution. It's a committee applying a new standard to a coach, for what he said in one press conference. What's contested is where that standard sits, and whether it's applied the same way to everyone.",
  {"scene": "words", "lines": [["Not corruption. Not persecution.", "mute", 64], ["A new standard, applied to one coach.", "cream", 64], ["Is it applied the same way to everyone?", "gold", 64]]},
  ["it's a committee", "what's contested"]),
 ("s38", "Mzwandile Stick will miss two Tests against the All Blacks. Whether he's the last coach to cross this line, or just the latest, we'll find out. This is The Sum of It. Subscribe for the next one.",
  {"scene": "thumb", "img": "stick/t2.jpg", "dim": 0.1, "cta": True}, ["this is the sum"]),
]

norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())

def voice(sid, text):
    mp3 = f"{TMP}/{sid}.mp3"; js = f"{TMP}/{sid}.json"
    if os.path.exists(js) and json.load(open(js)).get("text") == text: return json.load(open(js))
    key = open(os.path.expanduser("~/.secrets/elevenlabs")).read().strip()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps",
        data=json.dumps({"text": text, "model_id": MODEL, "voice_settings": {"stability": 0.5, "similarity_boost": 0.75, "speed": 1.0}}).encode(),
        headers={"xi-api-key": key, "Content-Type": "application/json"}, method="POST")
    d = json.load(urllib.request.urlopen(req, timeout=180))
    open(mp3, "wb").write(base64.b64decode(d["audio_base64"]))
    a = d["alignment"]; words, cur, st = [], "", None
    for ch, s, e in zip(a["characters"], a["character_start_times_seconds"], a["character_end_times_seconds"]):
        if ch.isspace():
            if cur: words.append([cur, st, last]); cur = ""
            continue
        if not cur: st = s
        cur += ch; last = e
    if cur: words.append([cur, st, last])
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3]).strip())
    out = {"text": text, "words": words, "dur": dur}; json.dump(out, open(js, "w")); return out

def find(words, phrase):
    p = [norm(x) for x in phrase.replace("-", " ").split()]
    toks = [norm(w[0].replace("-", " ")) for w in words]
    # compare on joined tokens so hyphenated words still match
    flat = []; idx = []
    for i, w in enumerate(words):
        for t in w[0].replace("-", " ").split(): flat.append(norm(t)); idx.append(i)
    for i in range(len(flat) - len(p) + 1):
        if flat[i:i + len(p)] == p: return words[idx[i]][1]
    raise SystemExit(f"cue not found: {phrase!r} in {' '.join(w[0] for w in words)}")

t, scenes, allw, wavs = 0.6, [], [], []
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", "0.6", f"{TMP}/lead.wav"], check=True)
wavs.append(f"{TMP}/lead.wav")
for sid, text, spec, cues in SEG:
    v = voice(sid, text)
    hold = spec.pop("hold", 0.0) if isinstance(spec, dict) else 0.0
    seg_len = v["dur"] + GAP + hold
    wav = f"{TMP}/{sid}.wav"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{TMP}/{sid}.mp3", "-af", f"apad=pad_dur={GAP + hold}", "-ar", "44100", "-ac", "1", wav], check=True)
    wavs.append(wav)
    steps = [round(t + find(v["words"], c), 3) for c in cues]
    scenes.append({"start": round(t, 3), "end": round(t + seg_len, 3), "spec": spec, "steps": steps})
    allw += [[w[0], round(t + w[1], 3), round(t + w[2], 3), sid] for w in v["words"]]
    t += seg_len
scenes[0]["start"] = 0
audio_end = t
scenes.append({"start": round(t, 3), "end": round(t + TAIL, 3), "spec": {"scene": "end"}, "steps": []})
total = t + TAIL
open(f"{TMP}/list.txt", "w").write("".join(f"file '{w}'\n" for w in wavs))
os.makedirs("public/audio", exist_ok=True)
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{TMP}/list.txt", "-af", f"apad=whole_dur={total}", "-c:a", "libmp3lame", "-b:a", "192k", "public/audio/StickBan.mp3"], check=True)
ch_ids = {"s07": "The machinery", "s13": "The tackle", "s17": "The press conference", "s23": "The ruling", "s29": "The bill", "s33": "Two ways to read it"}
chapters = [[s["start"], ch_ids[SEG[i][0]]] for i, s in enumerate(scenes[:-1]) if SEG[i][0] in ch_ids]
tl = {"fps": FPS, "duration": round(total, 3), "frames": int(round(total * FPS)), "scenes": scenes, "words": allw, "chapters": chapters}
os.makedirs("src/stick/data", exist_ok=True)
json.dump(tl, open("src/stick/data/timeline_main.json", "w"), ensure_ascii=False)
json.dump(allw, open("calc/StickBan-words.json", "w"), ensure_ascii=False)
print(f"{len(SEG)} segments, narration {audio_end:.1f}s, total {total:.1f}s, {tl['frames']} frames, {sum(len(s[1]) for s in SEG)} chars")
