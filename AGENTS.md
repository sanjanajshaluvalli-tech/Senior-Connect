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

- Keep localization in a shared catalog and translate lesson data at render time so language switches preserve practice and quiz state.
- Tutorial media is configured by lesson ID and step index; absent assets render an honest lesson-specific unavailable state, never invented video URLs.
- Preserve structural lesson fields during recursive localization and keep state keys language-independent so switching languages cannot reset practice or quiz answers.
