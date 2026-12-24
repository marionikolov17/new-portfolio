// Next only declares `*.module.css`. Newer TypeScript versions also check
// side-effect imports, so the global stylesheet needs a declaration.
// Kept narrower than `*.css` so it can't shadow Next's CSS Modules types.
declare module '*/globals.css' {}
