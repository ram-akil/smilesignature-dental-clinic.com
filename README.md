# Smile Signature Dental Clinic

A responsive, premium editorial-style website for Smile Signature Dental Clinic in Kodungaiyur, Chennai.

## Features

- Responsive layout for mobile, tablet and desktop
- Sticky navigation and accessible mobile menu
- Clinic overview, doctor introduction, treatments, clinic values, reviews placeholder, gallery, contact and appointment enquiry
- WhatsApp-based appointment request with client-side validation
- Prevents selecting dates in the past
- Click-to-call and direct WhatsApp actions
- Google Maps directions link
- Local SEO metadata and Dentist structured data
- Reduced-motion support and lazy-friendly static asset structure

## Technology

- HTML5
- CSS3
- JavaScript (vanilla)
- Bootstrap 5.3.3 (responsive utilities)
- Google Fonts: Cormorant Garamond and Manrope
- Font Awesome 6.5.2

## Folder structure

```text
smile-signature-dental/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── clinic-exterior.svg
│   │   ├── clinic-interior.svg
│   │   ├── treatment-room.svg
│   │   ├── dental-chair.svg
│   │   ├── doctor-placeholder.svg
│   │   └── gallery/
│   └── icons/
├── README.md
├── robots.txt
├── sitemap.xml
└── .gitignore
```

## Run locally

1. Download and extract the project.
2. Open the folder in Visual Studio Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.

You can also use Python's simple static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

No build step, package installation or backend is required.

## Clinic information

The verified clinic information is currently entered in `index.html`:

- **Business:** Smile Signature Dental Clinic
- **Doctor:** Dr. J. Nasrin Banu
- **Qualification:** BDS, FCE
- **Specialisation:** Root Canal Specialist
- **Address:** No. 92/8, North Avenue Road, Muthamizh Nagar, Kodungaiyur, Chennai – 600118
- **Phone:** +91 81110 46222
- **WhatsApp:** +918111046222

If clinic details change, update the visible contact details, `tel:` links, `wa.me` links, appointment handler number in `js/script.js`, and JSON-LD structured data together.

## Replace photographs and logo

The current SVG artwork is deliberately labelled placeholder artwork. It is not a photograph of the clinic or doctor.

Replace these files with approved real clinic images, keeping the filenames or updating the corresponding `src` attributes in `index.html`:

- `assets/images/clinic-exterior.svg`
- `assets/images/clinic-interior.svg`
- `assets/images/treatment-room.svg`
- `assets/images/dental-chair.svg`
- `assets/images/doctor-placeholder.svg`

Use optimised WebP or AVIF photographs where possible. Keep meaningful `alt` text. Do not publish a doctor portrait or patient photographs without clinic approval and appropriate consent. Add the clinic's approved logo if supplied; the current wordmark is text/CSS.

## WhatsApp appointment system

The form is an appointment **request**, not a live booking or confirmation system. It:

1. Validates required fields and a 10–13 digit phone number.
2. Sets the date input minimum to the visitor's local current date.
3. Builds a message containing the patient's name, phone, treatment, preferred date/time and optional note.
4. Encodes the message with `encodeURIComponent()`.
5. Opens `https://wa.me/918111046222?text=...` in a new tab.
6. Displays a clickable fallback link if the browser blocks the popup.

The clinic must respond separately to confirm availability. No form data is sent to a server or stored by this website.

To change the WhatsApp number, update `918111046222` in `js/script.js` and all WhatsApp links in `index.html`. Keep the number in international format with country code and digits only.

## SEO and domain setup

Before launch:

1. Replace `https://YOUR-DOMAIN-HERE.example/` in the canonical and Open Graph image metadata with the final HTTPS domain.
2. Replace the placeholder domain in `sitemap.xml`.
3. Update `robots.txt` sitemap URL.
4. Verify the clinic's exact business details and structured data.
5. Submit the sitemap in Google Search Console after the site is public.

The page includes a descriptive title, meta description, semantic landmarks, heading hierarchy, image alt text, Open Graph metadata, and `Dentist` JSON-LD using supplied business details only.

## Git and GitHub

```bash
git init
git add .
git commit -m "Build Smile Signature Dental Clinic website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/smile-signature-dental.git
git push -u origin main
```

Create the repository on GitHub first, then replace the example remote URL with your repository URL.

## Deploy with Vercel

1. Push the project to GitHub.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the `smile-signature-dental` repository.
4. Keep the framework preset as **Other**.
5. Leave build command and output directory empty/default for this static HTML project.
6. Deploy.
7. Add your real domain in the project's domain settings, then update canonical metadata and sitemap.

## Deploy with Netlify

1. Push the project to GitHub.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Connect GitHub and select this repository.
4. Leave the build command blank and set the publish directory to `.`.
5. Deploy the site.
6. Add the custom domain in site settings and update canonical metadata and sitemap.

You can also drag the extracted project folder into Netlify's manual deploy area.

## Before production launch

- Replace all placeholder SVG images with real, approved clinic photography.
- Add actual patient reviews only after receiving the source reviews and verifying names/ratings and permission to publish.
- Confirm clinic opening hours directly with the clinic before adding them; no hours are currently displayed.
- Replace the canonical URL and sitemap domain after domain purchase.
- Test WhatsApp on Android, iPhone and desktop browsers.
- Check the final site on real devices and verify all contact details.

## Future improvements

- Add an approved clinic logo and favicon.
- Add real, consented patient testimonials.
- Add an embedded map after confirming the exact Google Business Profile pin.
- Consider a secure backend or clinic-approved scheduling integration if live slot availability and booking management are required.


## Clinic photographs
Actual clinic photographs supplied for this project are stored in `assets/images/` and used in the hero, about and gallery sections.
