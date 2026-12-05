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

- Keep team-member content in structured data and render it through the reusable `MeetOurTeam`/`TeamCard` pair so future members remain easy to add.
- Keep external TrueNorth destinations in shared structured link data so live URLs and placeholders remain easy to replace consistently.
- Keep fixed navigation, scroll progress, and scroll-to-top visibility in `TrueNorthNavbar`; let `SmoothScroll` handle only desktop Lenis and offset-aware anchors so native mobile progress and chapter states have a single owner.
- Keep the Archipelago at `/islands` with editable island content in structured data and reusable map, marker, and detail components, so its new experience stays separate from the existing home page.
- Keep community stories in structured data and render them through the reusable `CommunityStories`/`StorySpace` pair so future entries remain easy to review and extend.
