# Jordon-Lee's Community

A responsive, dependency-free community landing page built with HTML, CSS, and JavaScript. Artwork is stored locally in `art/`, so the page does not rely on external image or font hosts.

## Run locally

From this directory, start a static server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

The site includes the community welcome, rules, safety guidance, contact section, gallery, and a daily stream/upload schedule. The uploaded community collage is cropped into the homepage brand, VIP, gaming, TikTok LIVE, and gallery areas. The contact form prepares a message in the visitor's configured email app for jordonmedia@lifeofjordon.com; it does not send or store messages on the website. The YouTube, X, Instagram, TikTok, Twitch, and Kick links point to Jordon-Lee's profiles. The updates signup button opens the provided email signup page. The VIP subscription is £4.99 per month until canceled; its button opens the provided Stripe Payment Link. VIP access is granted manually after subscribers join Discord and contact Jordon-Lee.
