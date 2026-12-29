<p align="center"><img src="assets/f.svg" width="72" alt="Francis Espejo"></p>
<h1 align="center">Francis Espejo · Technical blog</h1>
<p align="center"><a href="https://blog.francisespejo.com/">Read the blog</a> · <a href="https://francisespejo.com/">Personal website</a> · <a href="https://blog.francisespejo.com/rss.xml">RSS</a> · <a href="LICENSE">MIT</a></p>

![Francis Espejo — systems and cybersecurity](assets/blog.jpg)

I write in Spanish about systems administration, security and programming. Each guide starts with a practical question and includes a way to check the result.

## Design and features

A custom Jekyll theme with local Space Grotesk, a dark palette and a red waveform. Markdown posts drive the archive, categories, tag lists, reading times, related articles and RSS. Local search ignores accents and supports multiple terms. Jekyll highlights code with Rouge. JavaScript builds the table of contents and adds copy buttons.

## Run locally

Use Ruby 3.3 and Bundler. From the repository root run

```sh
gem install bundler
bundle install
bundle exec jekyll serve --future
```

Open http://localhost:4000. The optional future flag previews dated drafts. Commit the generated Gemfile.lock after the first successful install to pin dependencies. Review dependency updates before merging.

| Path | Contents |
| --- | --- |
| _posts/ | Spanish Markdown articles |
| _layouts/ and _includes/ | Templates, links and structured data |
| assets/ | Font, artwork, CSS and browser scripts |
| _config.yml | Production domain, permalinks and plugins |
| docs/post.md | Reusable post template, excluded from production |
| _site/ | Generated website, ignored by Git |

## Publish an article

Copy [the template](docs/post.md) to `_posts/YYYY-MM-DD-short-slug.md`. Use a publication date in Madrid time, a unique lowercase slug, one category and at least one tag. Start headings at level two. Use fenced code blocks with a language such as bash. Optional covers should be 1200 × 630 with meaningful alt text. Push to the production branch. Future posts need a new build on or after their date.

Both starter posts have `example: true`. Review before publishing. The restore guide keeps the previous Spanish URL. If you remove a published article, add a relevant redirect where appropriate. Replace the sample-specific terminal illustration by removing the terminal flag.

## Cloudflare deployment

Use a clean branch when migrating from Astro. Remove old build scripts, package manifests, generated output and translation workflows from that branch. Keep a backup of existing posts and review redirects before switching traffic.

1. Connect the GitHub repository to Cloudflare Pages. Use the repository root and the production branch main. Choose no framework preset if Jekyll is unavailable.
2. Set RUBY_VERSION to 3.3.6 and JEKYLL_ENV to production. Build with `bundle install && bundle exec jekyll build && bundle exec ruby check.rb`. The output directory is `_site`.
3. Test the preview before attaching blog.francisespejo.com under Custom domains. Keep the existing domain binding if updating the same project.
4. For an existing Workers Builds project instead, use the same build command and `npx wrangler deploy` as deploy command. Copy docs/wrangler.jsonc to the repository root and match its name to the existing Worker before deployment. Cloudflare Pages does not need the Worker configuration.
5. Verify HTTPS, /robots.txt, /sitemap.xml and /rss.xml. Submit the sitemap to Google Search Console and Bing Webmaster Tools. Check the original article and any previously indexed language URLs.

## Translation and privacy

The ES menu requests permission before loading [GTranslate](https://gtranslate.io/website-translator-widget). The widget handles language selection and cookies. The site stores activation in localStorage. Use the footer privacy control to disable loading and return to Spanish. Browser storage restrictions or content blockers may prevent persistence. Add languages in assets/blog.js.

The external script runs with page access. Review [privacy](https://gtranslate.io/privacy-policy) and [terms](https://gtranslate.io/terms) before deployment. Use the free widget only for eligible non-commercial sites. Visitors may send page text and network information to third parties. Code is marked with translate=no and notranslate. Verify technical terms before relying on translated instructions.

Spanish pages are canonical. Client translations do not create indexable language URLs. The included redirects consolidate the old language paths into Spanish. Review them if you want to preserve international search visibility.

## Validation

Run the production build above. The Ruby check tests required output, headings, JSON-LD, local links and cross-page anchors. With the local server running and the two examples in place, optionally run

```sh
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node docs/browser.mjs
```

On a staging domain, enable translation, test each language, follow a link, compare copied commands with the Spanish original, then reset from the footer. Check keyboard navigation, feed validity, Lighthouse and Google Rich Results before launch.

## License

[MIT](LICENSE) for the code. Space Grotesk is distributed under the [SIL Open Font License](assets/space-grotesk-license.txt). Replace personal branding and article content when adapting this site.

*Technology with purpose. Security by design.*
