# Image-host root redirect

This tiny Worker redirects only the bare `https://images.onlyhers.in/` URL
to the main storefront. It does not intercept image object paths such as
`/products/...` or `/fabrics/...`, which remain served by the existing R2
custom domain.

## Deploy

From this directory, deploy with Wrangler:

```sh
npx wrangler deploy --config wrangler.jsonc
```

The Cloudflare account must have the `onlyhers.in` zone and permission to
create Workers and routes. The route is intentionally exact:
`images.onlyhers.in/` (no wildcard).
After deployment, verify the root returns a 301 to `https://onlyhers.in/`
and confirm existing product/fabric image URLs still load.
