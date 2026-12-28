export function registerCollectionFilters(AlpineInstance = window.Alpine) {
  AlpineInstance.data('collectionFilters', () => ({
    loading: false,
    loadingMore: false,
    mobileOpen: false,
    fetchToken: 0,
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
      document.body.style.overflow = this.mobileOpen ? 'hidden' : '';
    },

    closeMobileFilters(): void {
      this.mobileOpen = false;
      document.body.style.overflow = '';
    },

    async onSortChange(sortValue: string): Promise<void> {
      const url = new URL(window.location.href);
      url.searchParams.set('sort_by', sortValue);
      url.searchParams.delete('page');
      history.pushState({}, '', url.toString());
      this.loading = true;
      await this.fetchCollection(url.toString());
    },

    async applyFilters(form: HTMLFormElement | null): Promise<void> {
      if (!form) return;
      this.loading = true;
      this.closeMobileFilters();
      const params = new URLSearchParams();
      const current = new URL(window.location.href);
      const sortBy = current.searchParams.get('sort_by');
      if (sortBy) params.set('sort_by', sortBy);

      new FormData(form).forEach((val, key) => {
        const str = String(val).trim();
        if (str !== '') params.append(key, str);
      });

      const query = params.toString();
      const url = query ? `${window.location.pathname}?${query}` : window.location.pathname;
      history.pushState({}, '', url);
      await this.fetchCollection(url);
    },

    async removeFilterUrl(targetUrl: string): Promise<void> {
      if (!targetUrl) return;
      const cleaned = new URL(targetUrl, window.location.origin);
      cleaned.searchParams.delete('page');
      const finalUrl = `${cleaned.pathname}${cleaned.search}`;
      this.loading = true;
      this.closeMobileFilters();
      history.pushState({}, '', finalUrl);
      await this.fetchCollection(finalUrl);
    },

    async goToPage(targetUrl: string): Promise<void> {
      if (!targetUrl) return;
      this.loading = true;
      history.pushState({}, '', targetUrl);
      await this.fetchCollection(targetUrl);
      document
        .getElementById('main-collection-wrapper')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },

    async clearFilters(): Promise<void> {
      const current = new URL(window.location.href);
      const sortBy = current.searchParams.get('sort_by');
      const nextUrl = sortBy
        ? `${window.location.pathname}?sort_by=${encodeURIComponent(sortBy)}`
        : window.location.pathname;
      this.loading = true;
      this.closeMobileFilters();
      history.pushState({}, '', nextUrl);
      await this.fetchCollection(nextUrl);
    },

    async loadMore(nextUrl: string): Promise<void> {
      if (!nextUrl || this.loadingMore || this.loading) return;
      const token = this.fetchToken;
      this.loadingMore = true;
      try {
        const res = await fetch(nextUrl);
        if (!res.ok || token !== this.fetchToken) return;
        const html = await res.text();
        if (!html || token !== this.fetchToken) return;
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
        if (token === this.fetchToken) {
          this.loadingMore = false;
        }
      }
    },

    async fetchCollection(url: string): Promise<void> {
      const token = ++this.fetchToken;
      this.loadingMore = false;
      try {
        const res = await fetch(url);
        if (!res.ok || token !== this.fetchToken) return;
        const html = await res.text();
        if (!html || token !== this.fetchToken) return;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        [
          'main-collection-wrapper',
          'collection-sidebar-filters',
          'collection-mobile-filters',
        ].forEach(id => {
          const nextEl = doc.getElementById(id);
          const curEl = document.getElementById(id);
          if (nextEl && curEl) curEl.innerHTML = nextEl.innerHTML;
        });
        const newCount = doc.querySelector('.collection-header__count');
        const currentCount = document.querySelector('.collection-header__count');
        if (newCount && currentCount) {
          currentCount.textContent = newCount.textContent;
        }
      } finally {
        if (token === this.fetchToken) {
          this.loading = false;
        }
      }
    },
  }));
}
