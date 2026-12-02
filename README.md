# a-bow-Me

My personal portfolio site, for my resume: a pixel-art, purple, bilingual (中 / EN) quest board, with RJ the robo-chick as the guide.

Plain HTML / CSS / JS. No build step.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly also works. Add `?nointro` to the URL to skip the intro animation while editing.

## Edit content: only `js/data.js`

| What | Where in `data.js` |
|---|---|
| Name, role, tagline, email, resume, socials | `profile` |
| Intro keywords (under the progress bar) | `intro.keywords` |
| RJ's dialog lines | `guide.lines` |
| Projects | `projects` |
| About / skills / experience | `about` / `skills` / `experience` |

Every text field is `{ zh: '…', en: '…' }`. Placeholder copy is marked `TODO`.

### Add project media

Put files in `assets/projects/<project-id>/`, then fill the project's `media` list:

```js
media: [
  { type: 'video', title: { zh: '演示视频', en: 'Demo' }, url: 'https://www.bilibili.com/video/BVxxxx' }, // YouTube / Bilibili / .mp4
  { type: 'pdf',   title: { zh: '产品介绍', en: 'Deck' }, url: 'assets/projects/rag-agent/deck.pdf' },
  { type: 'image', title: { zh: '主界面', en: 'Main UI' }, src: 'assets/projects/rag-agent/ui.png' },
  { type: 'link',  title: { zh: '在线体验', en: 'Live demo' }, url: 'https://…' },
]
```

Leaving `url` / `src` empty shows the item as "coming soon". Set `cover` to an image path to replace the pixel placeholder cover.

Put your resume at `assets/resume.pdf`.

## Deploy

Push to GitHub, then in **Settings → Pages**, choose "Deploy from branch → main / root".

## Files

```
index.html
css/style.css   styles (pixel borders, animations, responsive)
js/data.js      all content
js/pixel.js     RJ sprite, pixel icons, placeholder covers
js/app.js       routing, 中/EN toggle, intro, RJ guide, detail pages
```
