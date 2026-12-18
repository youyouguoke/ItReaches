# Verification / Last reviewed duplicate meta row — root cause & fix

Date: 2026-12-18
Scope: shared article components only (no page-level changes)

## Symptom

Article pages such as `/walkthrough/the-sewer` and `/walkthrough/the-basement` rendered the Verification / Last reviewed meta information more than once: a verification badge appeared twice, and a "Last reviewed: <date>" line appeared twice.

## Root cause

`ArticleTemplate` mounts `ArticleHeader` and `TrustBlock` back-to-back for every article (both in the hero branch and the non-hero branch):

- `components/article/ArticleHeader.tsx` renders `<VerificationBadge status={verification} />` in its meta row **and** a trailing block `Last reviewed: {lastReviewed}` when `lastReviewed` is set.
- `components/article/TrustBlock.tsx` renders the same `<VerificationBadge status={verification} />` **and** a `<Badge variant="updated">Last reviewed: {lastReviewed}</Badge>`.

So the duplication is inherent to the shared template pair, not to any individual page. Fixing it per page would be wrong.

## Fix

Removed the trailing `Last reviewed:` row from `ArticleHeader`. `ArticleHeader` keeps the verification badge in its meta row; the date-only "Last reviewed" presentation now comes from `TrustBlock` exactly once, since `ArticleTemplate` always mounts `TrustBlock` immediately after `ArticleHeader` on every article page.

## Result

- Every page using `ArticleTemplate` (including `/walkthrough/the-sewer` and `/walkthrough/the-basement`) shows the Verification / Last reviewed meta exactly once.
- No per-page logic, routes, language, or analytics were changed.
