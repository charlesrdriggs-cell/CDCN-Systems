# Putting CDCN-Systems.com live

## Current setup: GitHub Pages

The site is in the repo https://github.com/charlesrdriggs-cell/cdcn-systems (branch `main`, with a `CNAME` file for cdcn-systems.com).

1. Settings > General > Danger Zone > Change visibility > Public (needed for Pages on a free GitHub plan).
2. Settings > Pages > Source: Deploy from a branch, `main`, `/ (root)` > Save. Custom domain: `cdcn-systems.com` > Save.
3. At the domain registrar, add these DNS records and delete any other A, AAAA or CNAME records for `@` and `www`:
   - A `@` 185.199.108.153
   - A `@` 185.199.109.153
   - A `@` 185.199.110.153
   - A `@` 185.199.111.153
   - CNAME `www` charlesrdriggs-cell.github.io
4. Leave MX and TXT records alone: they carry the CDCN-Systems.com email.
5. When GitHub shows the DNS check passing (minutes to a few hours), tick Enforce HTTPS.

To update the site later, edit the files in the repo; Pages republishes within a minute or two.

## Other hosts

This folder is a plain static website: HTML, one stylesheet, one script and images. No build step, no database. Any static host works.

## Recommended: Cloudflare Pages or Netlify (free)

1. Create a free account at pages.cloudflare.com or netlify.com.
2. Create a new site and choose **upload / drag and drop**. Drag this whole `website` folder in.
3. Add the custom domain `cdcn-systems.com` (and `www.cdcn-systems.com`) in the site's domain settings.
4. At the registrar where you bought CDCN-Systems.com, either point the nameservers to the host (Cloudflare) or add the records the host shows you (Netlify: an A or ALIAS record for the root, a CNAME for `www`). HTTPS is issued automatically, usually within an hour.
5. **Do not touch the MX records.** They route your Charlie.Driggs@CDCN-Systems.com email. If you move nameservers to Cloudflare, check the MX and any TXT (SPF, DKIM) records came across before switching.

Other options that work the same way: GitHub Pages (free, needs a GitHub repo), or Squarespace/Wix if you would rather edit in a visual builder (you would rebuild the pages there instead of uploading these files).

## Turn on booking, payment and the form (optional)

Open `js/site.js` and fill in the three settings at the top:

- `bookingUrl`: a Calendly, Cal.com or Google Calendar appointment link. Adds a "Pick a time" button on the Discovery page.
- `paymentUrl`: a Stripe Payment Link (or Square / QuickBooks) for $300. Adds a "Pay the $300" button.
- `formEndpoint`: a Formspree, Basin or Getform endpoint. The request form then posts straight to your inbox. Left blank, the form opens the visitor's email app with the request filled in, addressed to Charlie.Driggs@CDCN-Systems.com.

## Finish the Team page

Bios live in the `PEOPLE` list used to build `team.html`. Until bios, background and headshots are added, the page shows name, role, email and LinkedIn link only. Headshots: square, at least 640 × 640, saved in `assets/` (e.g. `assets/charlie.jpg`).

## Before launch checklist

- [ ] Decide whether to publish engagement prices (the product menu calls them draft rates). To hide them, remove the price lines on the home cards and the price pills on the engagements page.
- [ ] Add bios and headshots to the Team page.
- [ ] Set up the booking link and form endpoint above, then send yourself a test request.
- [ ] Add a phone number to the footer if you want calls.
- [ ] Submit `https://cdcn-systems.com/sitemap.xml` in Google Search Console and create a Google Business Profile.

## Editing products

Products live in `data/products.json` and appear on the home page, the Sample Projects page and the footer. To edit them, open `https://cdcn-systems.com/admin.html`, add a GitHub fine-grained token (this repository only, Contents: Read and write) under "GitHub connection", make changes, then press "Save to live site". The admin page is not linked from the site and is hidden from search engines; without a token it can't change anything.

## Case studies, articles and subscribers

Testimonials and articles live in `data/stories.json` and are edited on the same admin page (Testimonials and Articles tabs). The Case Studies page and its menu link stay hidden until at least one item is marked Published. Saving also rebuilds `feed.xml`, the RSS feed of everything published.

Uploads (logos, photos, MP4 videos under 25 MB) go into `assets/uploads/` in the repo. Put longer videos on YouTube or Vimeo and paste the link.

Email subscribers: create a free Buttondown account (buttondown.com), turn on "RSS-to-email" pointed at https://cdcn-systems.com/feed.xml so subscribers get an email whenever something is published, then paste the form address `https://buttondown.com/api/emails/embed-subscribe/YOUR-USERNAME` into `subscribeUrl` in `js/site.js`. Until then, the Subscribe form sends a request to Charlie's email. Mailchimp and ConvertKit work the same way.
