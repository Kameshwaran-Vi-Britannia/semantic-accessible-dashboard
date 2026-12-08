# Semantic HTML5 and Accessible Component Architecture

Multi-page enterprise dashboard foundation built with strict HTML5 semantics
and WCAG 2.1 accessibility practices. No frameworks, no build step.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Dashboard: summary cards, recent activity, modal dialog |
| `reports.html` | Accessible data table (caption, scoped headers) and confirm dialog |
| `settings.html` | Accessible form: fieldset, legend, label, aria-describedby, validation |

## Structure

```
.
├── index.html
├── reports.html
├── settings.html
├── css/styles.css
├── components/
│   ├── modal.js            native <dialog> open/close
│   └── form-feedback.js    accessible form status message
└── README.md
```

## Semantic tags used

`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, plus `table`
(`caption`, `thead`, `tbody`, `tfoot`, `th scope`), `form`, `fieldset`, `legend`, `dialog`.

## Accessibility features

- Skip-to-content link on every page
- One `h1` per page and a logical heading order
- Landmarks labelled where more than one of a kind exists (two `nav` elements)
- `aria-current="page"` on the active link
- Visible `:focus-visible` outlines on all interactive elements
- Every input has a `label`, hints are linked via `aria-describedby`
- Validation attributes: `required`, `type=email`, `pattern`, `minlength`, `maxlength`
- Native `<dialog>` modals: focus is trapped, Esc closes, focus returns to the opener
- Text and background colors meet a 4.5:1 contrast ratio
- `lang` attribute on `html`, `prefers-reduced-motion` respected

## Validation

Each page was checked at https://validator.w3.org/nu/ using Direct Input.
Result: Result: **0 errors on index.html, reports.html and settings.html.** Screenshots are in docs/screenshots/.

## Run locally

Open `index.html` in any browser. No install needed.
