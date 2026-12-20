document.addEventListener('alpine:init', () => {
  window.Alpine.data('collectionFilters', () => ({
    loading: false,
    mobileOpen: false,

    init() {
      window.addEventListener('popstate', () => this.fetchCollection(window.location.href));
    },

    toggleMobileFilters(): void {
      this.mobileOpen = !this.mobileOpen;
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

    async fetchCollection(url: string): Promise<void> {
      try {
        const sep = url.includes('?') ? '&' : '?';
        const res = await fetch(`${url}${sep}sections=main-collection`);
        const data = await res.json();
        const html = data['main-collection'];
        if (!html) return;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const newContent = doc.getElementById('main-collection-content');
        const current = document.getElementById('main-collection-content');
        if (newContent && current) current.innerHTML = newContent.innerHTML;
      } finally {
        this.loading = false;
      }
    },
  }));
});
