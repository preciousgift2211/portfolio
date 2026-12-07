# Precious Gift Portfolio

A responsive personal developer portfolio using separate HTML, CSS, and JavaScript files.

## Folder contents

- `index.html` — page structure and content
- `style.css` — Burgundy & Rose Gold design, layout, animations, and responsive styles
- `script.js` — mobile navigation, rotating hero text, scroll reveals, project filters, and project detail popups
- `assets/` — place your portrait image here

## Run the website

1. Extract the ZIP folder.
2. Open the folder in VS Code.
3. Open `index.html` in your browser, or use the VS Code Live Server extension.

The Google Fonts and Font Awesome icons load from their CDNs, so an internet connection is needed for those resources.

## Configure contact email

The contact form sends email through EmailJS (without opening the visitor's email app). To enable it:

1. Create an EmailJS account, connect an email service, and note its Service ID.
2. Create an email template addressed to `{{to_email}}` and use `{{from_email}}` and `{{message}}` in the template. The recipient address is set to `digitallydiamond@gmail.com`.
3. In `script.js`, replace `YOUR_EMAILJS_SERVICE_ID`, `YOUR_EMAILJS_TEMPLATE_ID`, and `YOUR_EMAILJS_PUBLIC_KEY` in `emailJsConfig` with the values from your EmailJS account.

Only the EmailJS public key belongs in this browser-side configuration. "Open prepared email" opens Gmail in a new browser tab with the recipient, subject, and editable message prefilled; it works independently of EmailJS. The WhatsApp button opens a chat with a preset greeting in the message box; the visitor must choose to send it.

## Add your portrait

The hero currently uses a designed placeholder so the page works immediately.

1. Add your professional portrait to the `assets` folder.
2. Name it `profile.jpg`.
3. In `index.html`, find the comment inside `.portrait-inner`.
4. Replace the `<div class="portrait-placeholder"> ... </div>` with:

```html
<img src="assets/profile.jpg" alt="Portrait of Precious Gift Nnonyelu">
```

5. Add this CSS rule to `style.css`:

```css
.portrait-inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}
```

## Before publishing

- Add live demo links and individual GitHub repository links to projects where available.
- Check that each project status is accurate.
- Consider using a dedicated professional email address and review which contact details you want publicly visible.
- The WhatsApp link uses the international Nigeria format for the number supplied.
