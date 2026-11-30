<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All photo-essay content (texts, photo/audio paths, EXIF, YouTube IDs) lives in `src/data/essay.ts`; components only render it, so editors change one file.
- Essay media is served from `public/assets/images/` and `public/assets/audio/` by relative URL, because the author wants to swap local files by name.
- Only one audio may play at a time: every player registers with `src/lib/audio-registry.ts` (covered by its test).
- `/` is the aerial-map index of artists; each chapter renders alone at `/artistas/$slug`, so every artist has its own shareable page and the back button returns to the map. Pin positions are % of the map image, so the map canvas must keep the image's aspect ratio.
- Every artist page plays its own background song from `chapter.bgm` through `src/components/essay/BackgroundMusic.tsx`, which must keep registering with the audio registry and retry playback on the first click/keydown when the browser blocks autoplay.
