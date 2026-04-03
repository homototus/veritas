# Factcheck Protocol — Technical Specification

## Discovery

Add to your site's `<head>`:
```html
<link rel="factcheck" href="/factcheck.json" type="application/json" />
```

## Machine-Readable Format (`/factcheck.json`)

```json
{
  "@context": "https://schema.org",
  "@type": "ClaimReviewCollection",
  "url": "https://yoursite.com/factcheck",
  "datePublished": "2026-04-03",
  "author": {
    "@type": "Organization",
    "name": "Your Organization"
  },
  "claims": [
    {
      "@type": "ClaimReview",
      "claimReviewed": "The exact text of the claim",
      "url": "https://yoursite.com/page-where-claim-appears",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": 5,
        "bestRating": 5,
        "alternateName": "VERIFIED"
      },
      "itemReviewed": {
        "@type": "Claim",
        "datePublished": "2026-04-01",
        "appearance": { "@type": "WebPage", "url": "https://yoursite.com/page" }
      },
      "reviewBody": "Source: [URL]. Checked against primary data.",
      "datePublished": "2026-04-03"
    }
  ]
}
```

## Status Values

| Status | Rating | Meaning |
|--------|--------|---------|
| VERIFIED | 5/5 | Confirmed against primary source |
| SUPPORTED | 4/5 | Confirmed against secondary source |
| QUALIFIED | 3/5 | True with caveats noted |
| UNVERIFIED | 2/5 | No source found; stated as unverified |
| DISPUTED | 1/5 | Contradicted by credible evidence |

## Claim Types

| Type | Description |
|------|-------------|
| `fact` | Verifiable data point (numbers, dates, measurements) |
| `argument` | Logical reasoning (if X then Y) |
| `projection` | Future-facing estimate or prediction |
| `opinion` | Value judgment or subjective assessment |

## Human-Readable Page (`/factcheck`)

Must include:
1. Methodology description
2. Claims table with status badges
3. Known limitations
4. Source links
5. Last updated date
6. Version history (or link to git log)

## Adoption

Add to your CI/CD:
```yaml
- name: Validate factcheck.json
  run: npx ajv validate -s factcheck-schema.json -d factcheck.json
```

## License

This specification is released under CC0 (public domain). Use it however you want.
