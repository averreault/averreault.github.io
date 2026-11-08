**Website:** [https://averreault.github.io/YOUR-REPO-NAME/](https://averreault.github.io/YOUR-REPO-NAME/)

**Styling & Customizations:**

1. **Custom fonts/typography:** I loaded two Google Fonts. Headings use *Bitter* (a serif font) and body text uses *Source Sans 3* (a sans-serif font). I also set a type scale so the home page `h1` (2.6rem) is larger than the `h2` on the Projects page (1.8rem) and the `h3` section headings (1.3rem).
2. **Cohesive color scheme:** The whole site uses one palette: dark navy (#1f2a44) for text, the nav bar, and the footer; red (#c8102e) for links, the current-page underline in the nav, and section accent borders; a pale blue-grey (#f2f5fa) page background; and white content sections. The D3 chart reuses the same colors (grey-blue, navy, and red) so it matches the rest of the site.
3. **Custom margins, padding, and layout:** Content is centered in a `main` container with a max width of 800px and auto margins so lines stay readable. Each section is a white block with 24px/32px padding, 30px of space between sections, and a 6px red left border. The nav bar uses flexbox with a 24px gap between links, and images are centered and scale down on small screens (`max-width: 100%`). The profile photo is made circular with `border-radius: 50%`.
4. **Extra:** The navigation bar highlights the page you are currently on, and the D3 chart shows a tooltip with the exact price when you hover over a bar.
