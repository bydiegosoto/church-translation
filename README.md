# Live Translation · Traducción en Vivo

A projector caption screen for bilingual services. It listens to whoever is speaking and shows large captions in the other language. It uses Google Chrome's built-in speech recognition and translation, so there are no accounts, keys, or fees.

Live site: https://bydiegosoto.github.io/church-translation/ (free GitHub Pages). Backup copy: https://church-live-translation.netlify.app

## What you need

- A Windows or Mac laptop with the latest **Google Chrome** (version 138 or newer). Chromebooks, phones and tablets won't work.
- An internet connection (Chrome's speech recognition runs online).
- Audio from the sound board. A cable from the board into a USB audio adapter gives far better accuracy than the laptop's built-in microphone.

## On Sunday

1. Open the site in Chrome on the booth laptop and press **▶ Start**. Allow the microphone when Chrome asks.
   - The first time only, Chrome downloads its English⇄Spanish translation packs. The status shows a percentage. Do this before the service.
2. Set **Speaking now** to whoever is talking: **English (E)** or **Español (S)**. When the speaker switches languages, the volunteer presses **E** or **S**. This works even in projector mode.
3. Press **⛶ Projector** (or **F**) to hide the controls and go fullscreen on the projector display. **Esc** brings the controls back.
4. Press **Space** to pause during worship music, so song lyrics don't get mistranslated.

Keyboard shortcuts: **E** English speaker · **S** Spanish speaker · **Space** pause/resume · **F** projector mode · **+ / −** text size · **Esc** exit projector mode.

## Fixing words it gets wrong

Open **⚙ Settings → Fix words it gets wrong** and add lines like:

```
pastor ramirez = Pastor Ramírez
habit cook = Habakkuk
```

The left side is what it mishears, and the right side is what it should be. Fixes apply before translating and are saved on that laptop.

## "Read aloud"

Speaks each translated sentence through the laptop's audio. It's off by default, since a second voice through the main speakers competes with the preacher. Voice quality depends on the browser: Chrome's "Google español" and "Google US English" voices are decent. Microsoft Edge's voices marked "Natural" sound the most human, but Edge doesn't have Chrome's built-in translation, so stick with Chrome for the captions.

## Optional: natural voices with ElevenLabs

For a much more human voice (including your own cloned voice), the read-aloud can use ElevenLabs instead of Chrome's free voices. Captions stay free either way.

1. Create a free account at elevenlabs.io and go to **Developers → API Keys → Create key**. Allow **Text to Speech** and **Voices (read)**, and set a monthly credit limit on the key so it can never run up a bill.
2. On the booth laptop: **⚙ Settings → Voice source → ElevenLabs**, paste the key, press **Load my voices**, and choose an English and a Spanish voice. Use **Test** to hear them.
3. **Monthly limit** (default 18,000 characters) keeps you inside ElevenLabs' free plan. When it's reached, read-aloud switches to the free Chrome voice automatically. The counter is per laptop; ElevenLabs' own usage page is the official number.

The key is saved only in that laptop's browser and is never part of the published site. A full sermon is roughly 25,000–30,000 characters of translated text, so the free plan covers testing and short segments, not every word of every service.

## Tips for accuracy

- Clean audio matters most: use the sound board feed, not a laptop mic near a speaker.
- Press E/S promptly when the language changes. The listener only understands the language that's selected.
- Do a practice run on a weekday with someone reading a sermon passage in each language.

## Troubleshooting

| What you see | What to do |
|---|---|
| Red banner: "This browser can't run the translator" | Update Chrome (Menu → Help → About Google Chrome) or use a Windows/Mac computer. |
| "Microphone blocked" | Click the camera/mic icon in the address bar, allow the microphone, and press Start. |
| Captions are nonsense | The Speaking-now setting is probably on the wrong language. Press E or S. |
| "Lost internet connection" | It retries on its own once the connection is back. |

## Files

- `index.html` is the whole app (one file).
- `netlify.toml` tells Netlify to publish this folder.
