# How to make a video
Three formats. `fb.js`, `tt.js`, `yt.js` are finished examples; copy their structure, not their content.
- Facebook: Islamic, 1080x1920, 35-85 s. Nature sound only, no musical instruments.
- TikTok: Islamic and Islamic motivational videos only, 1080x1920, 62-90 s, 2-3 a day, with calm original music (see "TikTok cinematic style" below). (Changed 2026-12-23 at Riaz's request; before that nature sound only.)
- YouTube: history or how-things-work explainer, 1920x1080, 1.5-3 min, "what / why / how" structure. Own look and name.

1. Topic: read topics.md and pick something new. Verify every fact with at least two reliable web sources. Drop disputed facts.
2. Islamic content: Quran verses (check Arabic and Bangla translation on quran.com, show surah:ayah) or a hadith whose source, number and sahih grading were confirmed on a hadith site. No rulings, sectarian topics, politics, promises of reward that the source does not state, or pictures of prophets. Never have the voice recite Arabic; show it as text.
3. Voice: Speko audio_synthesize, language bn, voice 2ba861ea-7cdc-43d1-8608-4045b5a41de5, model sonic-3.5, constraints.allowedProviders.tts ["cartesia:sonic-3.5"], speed 0.88 fb / 0.95 tt / 0.9 yt. Write numbers as Bangla words. The tool saves a wav; copy it to studio/<name>.wav. Check it with audio_transcribe (synthesis_id, language bn); re-record wrong lines.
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

## TikTok cinematic style (from 2026-12-23, Riaz wants the videos to look beautiful)
- Standard to match: `tt_sabr.js` (picture) and `snd_sabr.py` (music), result `videos/2026-12-23_tiktok_sabr_cinematic.mp4`. No flat cartoon icons, bubbles or emoji-style art on TikTok any more.
- One rich living world per video with depth: textured clouds, layered hills with mist, reflections, warm light, slow camera moves, soft dissolves, and a change over the video that carries the message (storm to dawn, desert to oasis, seed to tree, dark street to lit window).
- New world and palette every time. Reuse the techniques (fbmTex, world, water strips, light motes, capC), not the same mosque-by-a-lake picture. Never two mosque scenes in a row.
- Captions: Noto Serif Bengali, white with soft shadow, key words gold with *stars*, centred, between y=1250 and y=1500 so TikTok's buttons do not cover them. First frame shows the hook.
- Quran verse: its own ornamental scene, Arabic copied exactly from quran.com, Bangla translation, reference label.
- Music: composed in code like snd_sabr.py (warm pad, sparse soft piano, no drums, no beat), new chords and melody each video, clearly under the voice. Never download or copy music, nasheeds or sounds. Mix about -14 LUFS.
- Scholars: use the idea of one point from a published talk, in our own words and with our own voice, and name the scholar with the label "আলোচনা অবলম্বনে, আমাদের ভাষায়". Never copy or clone a scholar's voice, use their recording, photo or face, or invent a quote. Own recordings may be used only when Riaz supplies the file and says the scholar or channel gave permission.

## TikTok with a scholar's sound (from 2026-12-23, Riaz's choice, now the normal way)
- Pick the TikTok sound first (a public tiktok.com video or sound page of a scholar's talk), then make a SILENT cinematic video (no voice, no music, no audio track) on the same subject. Riaz adds the sound himself in the TikTok app with "Use this sound" / Add sound, and the caption credits the scholar and the account.
- Never download the sound or put it in the file. We cannot hear TikTok sounds: judge only by the title and caption, and tell Riaz to listen first.
- On-screen text is a verified verse or sahih hadith plus short lines of our own. Never show words as the scholar's own words.
- Render silent: join the parts with -c copy and -an.
