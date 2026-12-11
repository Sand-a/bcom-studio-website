# bcom Studio — SEO guide and manual steps

## Main domain

The site's main address is **https://bcom-studio.com**.

- Netlify already redirects `www.bcom-studio.com` to it.
- The canonical tag, sitemap, robots.txt, Open Graph tags and structured data all use it too.

## 1. Deploy

Commit and deploy as usual. The Netlify build command (`npm run build`) now:

1. builds the site;
2. prerenders the homepage into `dist/index.html`, so the full text is in the HTML without JavaScript;
3. creates `dist/404.html`, which Netlify serves with a real 404 status for unknown URLs.

After deploying, open https://bcom-studio.com and use **View Page Source**. The page text (for example "Sandrine Anid") should be in the source.

## 2. Verify the site in Google Search Console

1. Go to https://search.google.com/search-console and click **Add property**.
2. Choose **Domain** and enter `bcom-studio.com`, without `https://` or `www`.
3. Google gives you a **TXT record**. Add it in the DNS settings wherever your domain's DNS is managed. If Netlify manages it, go to Netlify → **Domains** → `bcom-studio.com` → **DNS settings** → **Add new record**, choose type `TXT`, and paste the value.
4. Back in Search Console, click **Verify**. DNS changes can take from a few minutes to a few hours.

A Domain property covers `https`, `http`, `www` and every subdomain in one place.

## 3. Submit the sitemap

In Search Console, go to **Sitemaps**, enter `sitemap.xml` and click **Submit**.

## 4. Ask Google to index the homepage

1. In Search Console, open **URL inspection** and enter `https://bcom-studio.com/`.
2. Click **Test live URL**. It should say "URL is available to Google".
3. Click **Request indexing**.

Indexing a new site usually takes from a few days to a few weeks.

## 5. Check the structured data

1. Open https://search.google.com/test/rich-results and test `https://bcom-studio.com/`. It should find the Organization data.
2. Open https://validator.schema.org and test the same URL. It should list the Organization, both Person entries, WebSite and WebPage.

## 6. Help Google connect the founders to bcom Studio

These steps happen outside the website, but they matter most for name searches:

- **LinkedIn:** both founders add "Co-founder at bcom Studio", linked to the bcom Studio company page, and the website URL.
- **Instagram:** add https://bcom-studio.com to the bio of `bcom__studio`.
- **Google Business Profile:** create a free profile at https://business.google.com for "bcom Studio" in London (you can hide the address if you work remotely). It gives the studio a presence in local and Maps results.
- **Personal sites:** link to https://bcom-studio.com from sandrineanid.com and from any portfolio, press or speaker pages.
- **Send the founders' LinkedIn URLs:** they can then be added to the structured data (`sameAs` in `index.html`). That helps Google match the people to the studio.

## 7. Share preview cache

WhatsApp, LinkedIn and Facebook cache link previews. After deploying:

- Refresh the preview at https://www.linkedin.com/post-inspector and https://developers.facebook.com/tools/debug.
- For WhatsApp, share the link with `?v=2` added to see the new preview straight away.
