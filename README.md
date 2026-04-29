# Ever Ready Pin Website

Public marketing website for Ever Ready Grinding & Pin Manufacturing.

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run build
npm audit --audit-level=moderate
```

## Notes

- Inventory pages are intentionally hidden while the inventory service is paused.
- Contact form submissions post to Formspree form `xjglbkek`, which should be configured in Formspree to notify `sales@everreadypin.com`.
- Static assets, fonts, logo, line card, and web app manifest are hosted locally from `public/`.
