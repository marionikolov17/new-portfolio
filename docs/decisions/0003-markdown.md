# 3. Store posts as Markdown

**Decision:** Store posts as Markdown, and write them in a plain text editor with
a live preview.

**Why:** Markdown is portable, handles code well and is quick to build an editor
for. This is the hardest choice to change later, because it affects every post.

**Alternatives:**

- **Rich-text editor.** More comfortable for layout, but it could take up most of
  the v1 work and ties posts to the editor's own format.
- **MDX.** Allows components inside posts, but it runs content as code, which is
  a poor fit for text stored in a database.

**Cost:** Special layouts, such as callouts or embeds, each need a small renderer
extension.

**Revisit if:** people who don't know Markdown start writing here.
