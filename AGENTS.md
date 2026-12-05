<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep Dex read-only API access and sanitization in server-only helpers, called by public server functions; credentials must never reach browser bundles.
- Cache Dex responses for five minutes per server instance and serve stale successful responses on transient failures; never hide sitemap fetch failures with partial XML.
- Blog routes render published Dex content at /blog and /blog/$slug without local post storage; Dex remains the source of truth.
