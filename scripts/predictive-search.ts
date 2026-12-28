interface SearchProduct {
  id: number;
  title: string;
  url: string;
  price_min: number;
  featured_image: { url: string } | null;
}

interface SearchCollection {
  id: number;
  title: string;
  url: string;
  featured_image: { url: string } | null;
}

interface SearchResults {
  products?: SearchProduct[];
  collections?: SearchCollection[];
  pages?: Array<{ id: number; title: string; url: string }>;
  articles?: Array<{ id: number; title: string; url: string }>;
}

function debounce<T extends (...args: Parameters<T>) => void>(fn: T, delay: number): T {
  let timer: ReturnType<typeof setTimeout>;
  return ((...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  }) as T;
}

export function registerPredictiveSearch(AlpineInstance = window.Alpine) {
  AlpineInstance.data('predictiveSearch', () => ({
    open: false,
    query: '',
    activeTab: 'all' as 'all' | 'products' | 'collections' | 'articles' | 'pages',
    results: {} as SearchResults,
    loading: false,

    init() {
      window.addEventListener('search-open', () => {
        this.open = true;
        this.$nextTick(() => (this.$refs as Record<string, HTMLElement>).searchInput?.focus());
      });
      this.$watch(
        'query',
        debounce((q: string) => this.search(q), 300)
      );
    },

    get hasQuery(): boolean {
      return this.query.trim().length > 1;
    },

    get showPopular(): boolean {
      return this.query.trim().length < 2;
    },

    get hasAnyResults(): boolean {
      const r = this.results;
      return Boolean(
        r.products?.length || r.collections?.length || r.articles?.length || r.pages?.length
      );
    },

    get showEmpty(): boolean {
      return this.hasQuery && !this.loading && !this.hasAnyResults;
    },

    get hasProducts(): boolean {
      return (
        (this.activeTab === 'all' || this.activeTab === 'products') &&
        Boolean(this.results.products?.length)
      );
    },

    get hasCollections(): boolean {
      return (
        (this.activeTab === 'all' || this.activeTab === 'collections') &&
        Boolean(this.results.collections?.length)
      );
    },

    get hasArticles(): boolean {
      return (
        (this.activeTab === 'all' || this.activeTab === 'articles') &&
        Boolean(this.results.articles?.length)
      );
    },

    get hasPages(): boolean {
      return (
        (this.activeTab === 'all' || this.activeTab === 'pages') &&
        Boolean(this.results.pages?.length)
      );
    },

    setPopular(term: string): void {
      this.query = term.trim();
      (this.$refs as Record<string, HTMLElement>).searchInput?.focus();
    },

    async search(q: string): Promise<void> {
      if (q.length < 2) {
        this.results = {};
        return;
      }
      this.loading = true;
      try {
        const url = `/search/suggest.json?q=${encodeURIComponent(q)}&resources[type]=product,collection,page,article&resources[limit]=5`;
        const res = await fetch(url);
        const data = await res.json();
        this.results = (data.resources?.results ?? {}) as SearchResults;
      } finally {
        this.loading = false;
      }
    },

    formatPrice(cents: number): string {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: window.Shopify?.currency?.active || 'USD',
      }).format(cents / 100);
    },

    close() {
      this.open = false;
      this.query = '';
      this.activeTab = 'all';
      this.results = {};
    },
  }));
}
