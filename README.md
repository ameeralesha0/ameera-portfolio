# Ameera's Portfolio (Next.js)

Personal portfolio built with Next.js 15 (App Router) + TypeScript. No database, no extra libraries.

## 1. Run it on your laptop

You need **Node.js 18.18 or newer** (https://nodejs.org → download LTS).

```bash
cd ameera-portfolio
npm install
npm run dev
```

Open http://localhost:3000. Every time you save a file, the page updates by itself.

## 2. Edit content

**Almost everything is in one file: `data/portfolio.ts`.**

| Nak tukar apa | Kat mana |
|---|---|
| Nama, email, phone, LinkedIn, Behance, GitHub | `profile` |
| Ayat About me + 4 kotak fakta | `about` |
| Timeline study journey | `journey` |
| Projek (tambah / buang / edit) | `projects` |
| Skills | `skills` |
| Leadership & volunteering | `leadership` |
| Sijil | `certifications` |
| Nama album, ayat hint, teks marquee | `concept` |
| Belakang photocard (klik untuk flip) | `photocardBack` |
| Koleksi photocard dalam About | `gallery` |
| Warna seluruh website | `app/globals.css` (bahagian `:root` paling atas) |

### Add your photo (photocard dalam hero)
1. Put your photo in the `public` folder, e.g. `public/profile.jpg`
2. In `data/portfolio.ts`, set `photo: "/profile.jpg"`
   Gambar potret (tegak, nisbah lebih kurang 5.5 : 8.5) paling cantik.

### Add photos to the photocard deck (About section)
1. Put photos in `public/gallery`, e.g. `public/gallery/bandung.jpg`
2. In `gallery`, set `src: "/gallery/bandung.jpg"` and change the `caption`
   Boleh tambah atau buang kad — salin satu baris `{ src: "", caption: "" },`

### Add project screenshots
1. Put the image in `public/projects`, e.g. `public/projects/supsup.png`
2. In that project, add `image: "/projects/supsup.png"`
   (Without `image`, the project shows a simple illustration instead.)

### Add a new project
Copy one `{ ... },` block inside `projects`, paste it below, and change the text.
The filter buttons are created automatically from `category`.

## 3. Put it online (free) with Vercel

1. Push this folder to a new GitHub repository
   ```bash
   git init
   git add .
   git commit -m "My portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/ameera-portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com → sign in with GitHub → **Add New → Project** → choose `ameera-portfolio` → **Deploy**
3. You get a link like `ameera-portfolio.vercel.app`. Put it in your resume, LinkedIn and Behance.
4. Every time you `git push` changes, Vercel updates the site automatically.

## Folder structure

```
app/
  layout.tsx      page <head>, fonts, title
  page.tsx        all sections (hero, about, journey, skills, leadership, contact)
  globals.css     all styling + colours
components/
  Projects.tsx    project grid with filter buttons
  ProjectArt.tsx  default illustrations for projects
  CopyButton.tsx  copy email / phone button
data/
  portfolio.ts    ← YOUR CONTENT
public/           photos and screenshots
```
