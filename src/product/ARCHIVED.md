# ACE MEN product page (archived 2026-11-09)

This folder is the full ACE MEN testosterone product page. It used to live at
`/products/mitopure-softgels-vegan` and is kept here for possible later use.
It is no longer routed or linked, because lighthealth.co sells LIGHT only.

To bring it back, add these two lines to `src/App.tsx`:

```tsx
import FullProductPage from './product/FullProductPage.tsx'
<Route path="/ace-men" element={<FullProductPage />} />
```

Put the route above the `/products/*` redirect. Pick a path that does not
start with `/products/`, or remove that path from the redirect list.

`src/product2/` is an earlier variant of the same page, archived the same way.
