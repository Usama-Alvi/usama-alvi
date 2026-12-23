# Going live: domain, Google and AI search

## 1. Set your address (one setting)

In Vercel: **Project → Settings → Environment Variables**, add

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.yourdomain.com` (your real address, no slash at the end) |

Then **redeploy**. The sitemap, robots.txt, canonical links, link previews and structured data all use it.
Until you set it, `https://usama-alvi.vercel.app` is used, so you can skip this step until you buy a domain.

## 2. Google Search Console

1. Open https://search.google.com/search-console and add a property.
2. Choose **URL prefix**, enter your address, and pick **HTML tag**.
3. Copy only the `content="..."` value into a Vercel variable named `NEXT_PUBLIC_GOOGLE_VERIFICATION`, redeploy, then press **Verify**.
4. Go to **Sitemaps** and submit `sitemap.xml`.
5. Use **URL Inspection → Request indexing** for the home page and `/work`.

## 3. Bing (also feeds several AI assistants)

Open https://www.bing.com/webmasters and import your site from Google Search Console.
(Or verify with `NEXT_PUBLIC_BING_VERIFICATION`.) Submit the same sitemap.

## 4. Check it works

- `yourdomain.com/sitemap.xml`, `/robots.txt` and `/llms.txt` open in the browser.
- https://search.google.com/test/rich-results shows the structured data with no errors.
- https://pagespeed.web.dev gives the speed score for phone and desktop.
- Send your link to yourself on WhatsApp or LinkedIn to see the preview card.

## 5. What actually moves ranking

The site is technically ready, but no setup can guarantee a position. These help most:

- Put your site link on LinkedIn, Behance and Dribbble.
- Write a few more lines in each case study about the problem and your choices.
- Add new work from time to time.

## Where things live

| File | Does |
|---|---|
| `content/site.ts` | name, role, description, social links |
| `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts` | generated automatically |
| `lib/seo.ts` | structured data |
| `public/images/og.jpg` | link preview image (1200×630) |
