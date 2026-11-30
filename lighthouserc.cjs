// Lighthouse CI — deux cibles, mêmes seuils :
//   - sans LHCI_URL : le build local `dist/client`, servi par lhci (prod, indexable) ;
//   - avec LHCI_URL : une URL réelle (par exemple la production).
const url = process.env.LHCI_URL;

module.exports = {
  ci: {
    collect: url
      ? {
          url: [url],
          numberOfRuns: 3,
        }
      : {
          staticDistDir: './dist/client',
          url: ['http://localhost/'],
          numberOfRuns: 3,
        },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9, aggregationMethod: 'median-run' }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 0.95 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
