# How to make a video
Three formats. `fb.js`, `tt.js`, `yt.js` are finished examples; copy their structure, not their content.
- Facebook: Islamic, 1080x1920, 35-85 s. Nature sound only, no musical instruments.
- TikTok: 3D cartoon Islamic stories, 1080x1920, 61-90 s, 2 a day, Bangla narration with calm original music, posted automatically (see "TikTok 3D cartoon stories" below). (Changed 2026-12-25 at Riaz's request.)
- YouTube: history or how-things-work explainer, 1920x1080, 1.5-3 min, "what / why / how" structure. Own look and name.

1. Topic: read topics.md and pick something new. Verify every fact with at least two reliable web sources. Drop disputed facts.
2. Islamic content: Quran verses (check Arabic and Bangla translation on quran.com, show surah:ayah) or a hadith whose source, number and sahih grading were confirmed on a hadith site. No rulings, sectarian topics, politics, promises of reward that the source does not state, or pictures of prophets. Never have the voice recite Arabic; show it as text.
3. Voice: Speko audio_synthesize, language bn, voice Adrian, model tts-rt-v2, constraints.allowedProviders.tts ["soniox:tts-rt-v2"] (changed 2026-12-25: Riaz asked for a deep male voice; the old voice was cartesia 2ba861ea), then lowered as in the 3D cartoon section. Write numbers as Bangla words. The tool saves a wav; copy it to studio/<name>.wav. Check it with audio_transcribe (synthesis_id, language bn); re-record wrong lines.
4. Timing: ffmpeg silencedetect=n=-38dB:d=0.16; each silence end is a phrase start. Fill CAPS with [start, text].
5. Draw: new scene file (name starting fb, tt or yt) using lib.js. New artwork for each video: vary palette, scenes and layout. Captions large and inside the safe area. DUR = voice length + 1.5 to 2.5 s.
6. Run setup.sh once. `python3 render.py NAME still 1 5 9 ...` and look at the stills; fix overlaps and cut-off text before the full render.
7. Sound: adapt snd.py (it masters the voice and mixes the bed under it).
8. Render: `python3 render.py NAME full 0 2 & python3 render.py NAME full 1 2 & wait`, concat the two with -c copy, add sound with aac, +faststart. Check frames from the finished file.
9. Put finished files in videos/ as YYYY-MM-DD_platform_topic.mp4 (under 90 MB), add lines to topics.md, commit, push to main. Public link: https://raw.githubusercontent.com/riazah19-prog/beshmatra-videos/<commit>/videos/<file>

## No borders (Facebook limits videos that look bordered)
Artwork must fill the whole frame, edge to edge, in every scene. Never leave a black, near-black or flat plain strip along any edge, never put a landscape video inside a vertical frame, and never add a frame, blurred bars or a watermark. Night scenes use clear blues with detail (water, stars, hills) down to the last row, not near-black.
Check every finished video at 6 or more moments: `ffmpeg -ss T -i FILE -t 1 -vf cropdetect=limit=24:round=2:reset=1 -f null -` must report the full frame size (for example crop=1080:1920:0:0). If not, fix the scene and render again.
The first frame must already show the opening text clearly, because it becomes the cover.

## TikTok cinematic style (NOT used now, replaced 2026-12-25; from 2026-12-23, Riaz wants the videos to look beautiful)
- Standard to match: `tt_sabr.js` (picture) and `snd_sabr.py` (music), result `videos/2026-12-23_tiktok_sabr_cinematic.mp4`. No flat cartoon icons, bubbles or emoji-style art on TikTok any more.
- One rich living world per video with depth: textured clouds, layered hills with mist, reflections, warm light, slow camera moves, soft dissolves, and a change over the video that carries the message (storm to dawn, desert to oasis, seed to tree, dark street to lit window).
- New world and palette every time. Reuse the techniques (fbmTex, world, water strips, light motes, capC), not the same mosque-by-a-lake picture. Never two mosque scenes in a row.
- Captions: Noto Serif Bengali, white with soft shadow, key words gold with *stars*, centred, between y=1250 and y=1500 so TikTok's buttons do not cover them. First frame shows the hook.
- Quran verse: its own ornamental scene, Arabic copied exactly from quran.com, Bangla translation, reference label.
- Music: composed in code like snd_sabr.py (warm pad, sparse soft piano, no drums, no beat), new chords and melody each video, clearly under the voice. Never download or copy music, nasheeds or sounds. Mix about -14 LUFS.
- Scholars: use the idea of one point from a published talk, in our own words and with our own voice, and name the scholar with the label "আলোচনা অবলম্বনে, আমাদের ভাষায়". Never copy or clone a scholar's voice, use their recording, photo or face, or invent a quote. Own recordings may be used only when Riaz supplies the file and says the scholar or channel gave permission.

## TikTok with a scholar's sound (NOT used now, replaced 2026-12-25; from 2026-12-23)
- Pick the TikTok sound first (a public tiktok.com video or sound page of a scholar's talk), then make a SILENT cinematic video (no voice, no music, no audio track) on the same subject. Riaz adds the sound himself in the TikTok app with "Use this sound" / Add sound, and the caption credits the scholar and the account.
- Never download the sound or put it in the file. We cannot hear TikTok sounds: judge only by the title and caption, and tell Riaz to listen first.
- On-screen text is a verified verse or sahih hadith plus short lines of our own. Never show words as the scholar's own words.
- Render silent: join the parts with -c copy and -an.

## TikTok 3D cartoon stories (from 2026-12-25, Riaz's choice, now the normal way)
Riaz sent a screen recording of another page's 3D cartoon reel and asked for this type of video, 2 a day, with calm copyright-free music. Same genre, our own work: never re-upload, trace or copy another page's video, characters, wording, sound or logo.
- Standard to match: `kit_toon.js` (people incl. women with hijab, tears, angry face, trees, huts, mosque3, room, door, props, sky, captions), `tt_toon_stri.js` (scenes and story), `snd_toon_stri.py` (music), result `videos/2026-12-25_tiktok_stri_nirjaton.mp4`. `tt_toon_kanta.js` is an older, too gentle example. File names must start with `tt_toon_`; render.py then loads three.js and the kit.
- Story: hook (0-4 s, big text in the first frame) -> a short story from a sahih hadith or Quran with ordinary unnamed people -> hadith or verse card -> the same lesson in today's Bangladesh -> question for comments. 5 to 8 different shots; change shot every 4-8 s.
- NEVER show a prophet, angel, Companion, Allah, or a named religious person as a character, not even from behind, and give them no speech bubble. Never show Hell, Paradise, the Day of Judgement or the unseen as a real place; use light, sky and symbols. Do not add details, speech or feelings that the hadith does not state. If a story cannot be told within these rules, choose another.
- TOPICS (Riaz, 2026-12-25: "you make it too generic"): only strong, unusual, emotional stories that make people stop scrolling, like the first one (prays and fasts but beats his wife). Not plain good-deed advice. The hook is a shocking but true contrast in the first 3 seconds. Take a warning or surprise that a sahih hadith or verse really states and show it through a family or village drama with a turn. Ideas to verify first: the woman punished because of a cat; the bad neighbour whose prayers did not save her; cutting family ties; the one who hides a defect in goods; eating an orphan's property; the man who asked that his body be burnt out of fear of Allah; the man who killed ninety-nine; the three men in the cave; the borrower's thousand dinars in the wood; the envied or mocked servant; the backbiter; breaking a mother's heart; the last person to enter Paradise (told with text, light and sky only).
- Never write "Allah says" or "will not enter Paradise" unless a verse or sahih hadith says exactly that. Say "may" or quote the text. If a popular claim has no authentic source, use the closest authentic text that is just as strong. Say clearly when the character is imagined ("কল্পনা করুন").
- Hard subjects (violence, abuse): never show the blow, wounds or blood; use a shadow, a broken plate, tears. Never tell a victim to stay silent; say to get help from someone trusted. Hell is only red light or embers on a symbol, no person in fire.
- People: person({...}) with new clothes, colours, beard, cap, age each video; pose(c,t,{x,z,ry,w,wa,bend,crouch,armL,armR,look,mood}). Women modestly dressed with a headscarf (add to the kit when needed). Extend the kit with new props and places (river boat, field, market, school, mosque from outside, rain, night lamps); new location, light and palette every video.
- Captions: capsT, Baloo Da 2 white with dark outline, key words yellow with *stars*. Default y=1395; pass y about 250-380 when the bottom of the shot holds an important object. Nothing important below y=1600 or right of x=940.
- Voice (changed 2026-12-25, Riaz wants a clearly male, deep voice): Speko voice "Adrian", model tts-rt-v2, constraints.allowedProviders.tts ["soniox:tts-rt-v2"], language bn, no speed. Then lower it: `ffmpeg -i raw.wav -af "asetrate=24000*0.94,aresample=48000" NAME_raw.wav` (all times become 1.0638 times longer). Check with `python3 f0.py NAME_raw.wav`: median must be under 120 Hz. Use the same voice for Facebook and YouTube. INS adds pauses for action and must be identical in the scene file and in snd_toon.py. Total 61-90 s.
- Music: snd_toon.py, composed in code, new chords, melody and seed each video, quiet under the voice, no drums. Never download music or sounds.
- Check stills from every shot (people inside the frame, hands on the object, text not covering the action), then render as in step 8.
- Posting: Metricool blogId 9000043, isAigc true.
