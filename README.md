# ZaksonTech

Website for ZaksonTech, an IT consultancy. It is plain **HTML, CSS and JavaScript**: no framework, no build step and nothing to install.

> Most of the wording, services, case studies and contact details are **placeholders**. On the page they carry an amber "to be confirmed" badge, and in the code they are marked with a `PLACEHOLDER` comment. Search the project for `PLACEHOLDER` to find them all.

## See it on your computer

Double-click `index.html` to open it in your browser. Every link works straight from the folder.

For a preview that refreshes each time you save, open the folder in [VS Code](https://code.visualstudio.com/), install the **Live Server** extension, then right-click `index.html` and choose **Open with Live Server**.

## What's in the folder

| File or folder | What it is |
| --- | --- |
| `index.html` | Home page |
| `services.html`, `about.html`, `contact.html` | The other main pages |
| `case-studies.html` | List of case studies |
| `case-study-retail.html`, `case-study-clinic.html`, `case-study-logistics.html` | One page per case study |
| `thanks.html` | Shown after the contact form is sent from a browser without JavaScript |
| `404.html` | Shown when someone visits an address that doesn't exist |
| `css/styles.css` | All the styling, in numbered sections. Colours and sizes are at the top |
| `js/config.js` | Settings for the booking button and analytics |
| `js/main.js` | Mobile menu, footer year, booking buttons and analytics (every page) |
| `js/contact.js` | Sends the contact form (contact page only) |
| `fonts/` | The Manrope font, free to use under the licence in `fonts/OFL.txt` |
| `favicon.svg`, `og-image.png` | Browser tab icon, and the picture shown when a page is shared |
| `sitemap.xml`, `robots.txt` | Help search engines find the pages |
| `netlify.toml` | Settings for hosting on Netlify |

## Making changes

- **Header and footer**: every page has its own copy, between the `HEADER` and `FOOTER` comments. If you change the menu or the footer, change it on every page. Your editor's "Replace in files" (Ctrl+Shift+H in VS Code) does this in one go.
- **Colours and fonts**: change the values in section 2 of `css/styles.css`, for example `--brand-600`.
- **Placeholder badges**: once a section is real, delete its `<p class="guess">…</p>` line.
- **Photos**: make an `img` folder, put the photo in it, and use it with `<img src="img/your-photo.jpg" alt="What the photo shows">`.
- **A new page**: copy a page that looks close to what you want, then change its `<title>`, its description, the `canonical` and `og:` lines in the `<head>`, and the content inside `<main>`. Add it to the menu on every page and to `sitemap.xml`.

## Contact form, booking button and analytics

All three use free services, and the site works without them.

| Feature | Service | How to switch it on | Until then |
| --- | --- | --- | --- |
| Contact form | [Web3Forms](https://web3forms.com) | Enter your email on their site to get an access key, then paste it into `contact.html` in the line `<input type="hidden" name="access_key" value="">` | The contact page shows your email address instead of the form |
| "Book a call" buttons | [Cal.com](https://cal.com) | Create a free 30-minute event and paste its link into `calBookingUrl` in `js/config.js` | The buttons stay hidden |
| Visitor analytics | [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) (no cookies) | Add your site there and paste the token into `cloudflareAnalyticsToken` in `js/config.js` | No analytics. It also stays off when you open the files on your computer |

These keys are not secret: they always end up in the visitor's browser, which is how these services are meant to work.

The form sends without leaving the page and shows a thank-you message under it. In a browser without JavaScript it still sends, and the visitor lands on `thanks.html`. A hidden "botcheck" box catches simple spam robots.

## Search engines and sharing

Each page's `<head>` has its own title, description and `canonical` address, plus `og:` lines that set how links look when shared. The home page also describes the business for Google in the `application/ld+json` block. `thanks.html` and `404.html` ask search engines to skip them, and `sitemap.xml` lists every other page.

## Before going live

1. Replace `zaksontech.com` with your real domain everywhere (Replace in files). It appears in every page's `<head>`, in the contact form, in `sitemap.xml` and in `robots.txt`.
2. Replace `hello@zaksontech.com` and the phone number `+00 000 000 0000` everywhere, including `js/config.js`.
3. Work through the `PLACEHOLDER` comments and the amber badges.
4. Switch on the contact form (see above) and send yourself a test request.

## Putting it online

- **Netlify**: on [app.netlify.com](https://app.netlify.com), choose *Add new site > Import an existing project* and pick this repository. Leave the build command empty: `netlify.toml` already tells Netlify to publish the folder as it is. You can also drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel**: import the repository, choose the *Other* framework preset and leave the build command empty.
- **GitHub Pages**: in the repository's *Settings > Pages*, choose *Deploy from a branch*, then `main` and `/ (root)`. Use your own domain there too: without one, the site lives at `…github.io/ZaksonTech/` and the links on the 404 page, which start with `/`, point to the wrong place.
