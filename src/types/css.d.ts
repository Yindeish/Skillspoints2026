// Allow side-effect imports of plain stylesheets (e.g. `import "./globals.css"`).
// Next.js only declares `*.module.css`, and TypeScript 6+ enables
// `noUncheckedSideEffectImports` by default, which reports TS2882 without this.
declare module "*.css";
