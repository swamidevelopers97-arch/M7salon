# M7 Salon & Academy

Public React and TypeScript website built with Vite and Tailwind CSS.

## Local development

Use Node.js 24 and npm. Run `npm ci` followed by `npm run dev`. Open the local URL Vite prints.

Run `npx tsc --noEmit` to check types and `npm run build` to build the site. Run `npm run preview` to preview the build. Deploy the entire dist directory so the images are included.

## Authentication and enquiries

The site has no account system, private routes, backend, database or application tokens. No credentials are needed to run it. Keep secrets out of the client bundle.

1. src/main.tsx renders the public sections in src/App.tsx.
2. src/components/Contact.tsx holds the visitor's details in React state. It checks for at least two characters in the trimmed name and at least ten digits in the phone number. This does not verify ownership.
3. The form opens a wa.me link containing the name, phone, service and optional message. URL encoding does not hide these details from WhatsApp or browser history. Avoid sensitive information.
4. WhatsApp handles sign-in. The visitor must press Send. The site cannot confirm whether the window opened or the message arrived.

When changing the booking number, check src/data.ts, src/components/Services.tsx, src/components/Contact.tsx and index.html.

## Media still needed

The three service photos are included. Add the following client media before launch.

- public/videos/m7-hero.mp4
- public/images/hero-poster.jpg
- public/images/about-01.jpg and about-02.jpg
- public/images/academy-01.jpg
- public/images/work-01.jpg through work-06.jpg
- public/images/certificate-01.jpg through certificate-03.jpg
