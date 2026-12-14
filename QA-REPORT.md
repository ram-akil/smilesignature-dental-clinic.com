# QA report

The project package was checked before delivery.

## Automated checks completed

- Confirmed every local stylesheet, script and image path referenced by `index.html` exists in the project.
- Confirmed JavaScript parses with Node.js (`node --check js/script.js`).
- Checked that local navigation targets exist and that HTML element IDs are unique.
- Confirmed the project has the expected root-level `index.html`, `css/`, `js/` and `assets/` structure.

## Checks to perform after deployment

- Open `/css/style.css` on the deployed domain and confirm the CSS source is returned (not a 404).
- In browser DevTools → Network, reload and confirm `style.css`, `script.js` and all image files return HTTP 200.
- Test the mobile menu at phone width.
- Submit a test appointment and verify WhatsApp opens with the correctly formatted message and clinic number. Do not use real patient data for testing.
- Test the phone link on a mobile device.
- Replace placeholder SVG artwork with clinic-approved photographs before public launch.
- Replace the example canonical domain in `index.html`, `robots.txt` and `sitemap.xml` after the final domain is known.

A static package check cannot guarantee that every device, browser extension, network or third-party CDN will behave identically. The deployed-site checks above are still necessary.
