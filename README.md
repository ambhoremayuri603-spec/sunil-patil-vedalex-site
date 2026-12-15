# Sunil Patil | Vedalex Products

A lightweight, static customer website hosted with GitHub Pages. It includes a category overview and the original product catalogue PDF.

## Publish the catalogue

The site expects the provided catalogue at `catalogue.pdf` in this repository's root. The PDF is a scanned catalogue, so its original pages are preserved for customers to zoom and read.

## Add contact and social links

Edit `site-config.js` and set the values below:

```js
window.SITE_CONFIG = {
  phone: "919876543210", // country code + number, digits only
  email: "",
  facebook: "https://www.facebook.com/your-page",
  instagram: "https://www.instagram.com/your-profile"
};
```

Set either `phone` (to show a WhatsApp link) or `email`, and use the exact public profile URLs for Facebook and Instagram. Empty values are not shown on the site.

## Enable GitHub Pages

In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. GitHub Pages will publish this site at:

`https://ambhoremayuri603-spec.github.io/sunil-patil-vedalex-site/`

## Help Google find the site

After Pages is published, open [Google Search Console](https://search.google.com/search-console), add the Pages URL as a **URL-prefix property**, complete Google's ownership verification, and submit:

`https://ambhoremayuri603-spec.github.io/sunil-patil-vedalex-site/sitemap.xml`

Google indexing is not instant or guaranteed. Share the public site URL on your Facebook and Instagram profiles; Google can then discover it, and you can request indexing in Search Console.
