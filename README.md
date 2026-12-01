# eldevo

The portfolio and service site for **eldevo** — the independent studio of Muhammed Dakarli. It presents clearly scoped websites, landing pages, small stores, and practical Android apps.

## Live

- Production: https://eldevo-studio.vercel.app
- Repository: https://github.com/muhammed050/eldevo-studio

## Stack

Static HTML, CSS, and vanilla JavaScript — no framework and no build step.

- Arabic-first RTL layout with an English toggle (saved in `localStorage`)
- Responsive, mobile-first design
- Inquiry form that builds a summary and opens WhatsApp or email
- SEO: canonical URL, Open Graph/Twitter cards, JSON-LD (`ProfessionalService`, `WebSite`, `FAQPage`), `robots.txt`, and `sitemap.xml`

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup, content, inline SVG icons, structured data |
| `styles.css` | Design system, layout, responsive rules |
| `script.js` | Bilingual content, navigation, form, copy, reveals |
| `vercel.json` | Clean URLs, security and cache headers |
| `assets/` | Favicon, Apple touch icon, Open Graph image |
| `robots.txt`, `sitemap.xml` | Search engine configuration |

## Local preview

Open `index.html` directly, or serve the folder:

```powershell
npx --yes serve .
```

## Deploy

Pushing to `main` triggers a production deployment on Vercel. Manual deploys:

```powershell
npx vercel deploy --prod
```

## Contact

- WhatsApp: [+90 537 424 99 22](https://wa.me/905374249922)
- Email: [dakarlem70@gmail.com](mailto:dakarlem70@gmail.com)
