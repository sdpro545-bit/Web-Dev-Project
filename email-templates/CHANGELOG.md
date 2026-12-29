# Email Templates Changelog

## Rebuilt from Scratch (Corporate Email Architecture)

### Removed
- **Website-style UI patterns:** Removed the floating pill header (`border-radius: 999px`), header "Visit Website" button, double-bezel rounded cards (`20px`), numbered `01–04` 2x2 feature-card grids, glowing/pill badges, and dual side-by-side hero buttons.
- **Unsupported / fragile email CSS:** Removed all `box-shadow`, `rgba()`, `opacity`, `border-radius` above `8px`, `border-top` on rounded cells, web-font dependencies (`Plus Jakarta Sans`, `Manrope`), `flex`, `grid`, and `position:`.
- **Dark theme in `index.html`:** Replaced the dark previewer UI with a clean light-grey (`#F2F5F7`) viewer.

### Added & Fixed
- **Pure table-based layout & Outlook MSO support:** All 4 templates use `role="presentation" cellpadding="0" cellspacing="0" border="0"` tables with centered `600px` `<!--[if mso]>` ghost tables and VML `v:roundrect` bulletproof buttons (`>= 44px` height, `6px` radius).
- **Real 2x PNG logos & 1200x440 JPG heroes:** Exported opaque-white-backed `logo.png` (`2x`) and compressed `hero.jpg` (`1200x440`, under `120KB`) from the real Afroportico and Meddy Global website assets.
- **Mobile & Dark-Mode safety:** Added a single `<style>` block with `@media only screen and (max-width: 620px)` responsive stacking/padding rules and `@media (prefers-color-scheme: dark)` + `color-scheme` meta tags. Logos sit on `#FFFFFF` backgrounds so they never invert into invisibility.
- **Corporate letter structure:** Replaced card grids with clean `What we do` bulleted rows and Ballpark-style `Our details` key/value rows in the Welcome templates, and a clean letterhead + meta block + editable body + signature block in the Official Correspondence templates.
- **Upgraded `index.html`:** Added Desktop (`600px`) / Mobile (`375px`) width toggle, **View plain-text version** toggle, and **Copy HTML for Zoho**.
