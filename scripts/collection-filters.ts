function registerCollectionFilters() {
  window.Alpine.data('collectionFilters', () => ({
    loading: false,
    loadingMore: false,
    mobileOpen: false,
    viewMode: ((): 'grid' | 'list' => {
      try {
        return localStorage.getItem('apex-collection-view') === 'list' ? 'list' : 'grid';
      } catch {
        return 'grid';
      }
    })(),

    init() {
      window.addEventListener('popstate', () => {
        void this.fetchCollection(window.location.href);
      });
    },

    setViewMode(mode: 'grid' | 'list'): void {
      this.viewMode = mode;
      try {
        localStorage.setItem('apex-collection-view', mode);
      } catch {
        // Ignore storage errors
      }
    },

    toggleMobileFilters(): void {
      this.mobileOpen = !this.mobileOpen;
    },

    async onSortChange(sortValue: string): Promise<void> {
      const url = new URL(window.location.href);
      url.searchParams.set('sort_by', sortValue);
      history.pushState({}, '', url.toString());
      this.loading = true;
      await this.fetchCollection(url.toString());
    },

    async applyFilters(form: HTMLFormElement): Promise<void> {
      this.loading = true;
      this.mobileOpen = false;
      const params = new URLSearchParams(new FormData(form) as unknown as Record<string, string>);
      const url = `${window.location.pathname}?${params.toString()}`;
      history.pushState({}, '', url);
      await this.fetchCollection(url);
    },

    async clearFilters(): Promise<void> {
      this.loading = true;
      history.pushState({}, '', window.location.pathname);
      await this.fetchCollection(window.location.pathname);
    },

    async loadMore(nextUrl: string): Promise<void> {
      if (!nextUrl || this.loadingMore) return;
      this.loadingMore = true;
      try {
        const res = await fetch(nextUrl);
        const html = await res.text();
        if (!html) return;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const nextCards = doc.querySelectorAll('#main-collection-content > *');
        const currentGrid = document.getElementById('main-collection-content');
        if (currentGrid) {
          nextCards.forEach(node => currentGrid.appendChild(node));
        }
        const nextPag = doc.getElementById('pagination-load-more');
        const curPag = document.getElementById('pagination-load-more');
        if (curPag) {
          if (nextPag) curPag.replaceWith(nextPag);
          else curPag.remove();
        }
      } finally {
        this.loadingMore = false;
      }
    },

    async fetchCollection(url: string): Promise<void> {
      try {
        const res = await fetch(url);
        const html = await res.text();
        if (!html) return;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const newWrapper = doc.getElementById('main-collection-wrapper');
        const currentWrapper = document.getElementById('main-collection-wrapper');
        if (newWrapper && currentWrapper) {
          currentWrapper.innerHTML = newWrapper.innerHTML;
        }
        const newCount = doc.querySelector('.collection-header__count');
        const currentCount = document.querySelector('.collection-header__count');
        if (newCount && currentCount) {
          currentCount.textContent = newCount.textContent;
        }
      } finally {
        this.loading = false;
      }
    },
  }));
}

if (window.Alpine) {
  registerCollectionFilters();
} else {
  document.addEventListener('alpine:init', registerCollectionFilters);
}
