// esbuild.config.js
// Per-entry bundle splitting: each section loads only its own JS.
// Why esbuild: native TS support, 10-100x faster than webpack.

const esbuild = require('esbuild');

const isWatch = process.argv.includes('--watch');

const entries = {
  theme: './scripts/theme.ts',
  'alpine-init': './scripts/alpine-init.ts',
  'cart-drawer': './scripts/cart-drawer.ts',
  'predictive-search': './scripts/predictive-search.ts',
  'product-gallery': './scripts/product-gallery.ts',
  'collection-filters': './scripts/collection-filters.ts',
  'quick-view': './scripts/quick-view.ts',
};

const buildOptions = {
  entryPoints: entries,
  bundle: true,
  minify: true,
  sourcemap: false,
  target: ['es2017'],
  outdir: './assets',
  format: 'esm',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
};

if (isWatch) {
  esbuild.context(buildOptions).then(ctx => ctx.watch());
} else {
  esbuild.build(buildOptions).catch(() => process.exit(1));
}
