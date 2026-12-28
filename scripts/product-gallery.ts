interface ZoomEntry {
  index: number;
  src: string;
}

export function registerProductGallery(AlpineInstance = window.Alpine) {
  AlpineInstance.data('productGallery', () => ({
    activeIndex: 0,
    totalImages: 0,
    touchStartX: 0,
    zoomOpen: false,
    zoomSrc: '',
    zoomEntries: [] as ZoomEntry[],

    init() {
      const root = this.$el as HTMLElement;
      const slides = Array.from(root.querySelectorAll<HTMLElement>('.product-gallery__slide'));
      this.totalImages = slides.length;
      this.zoomEntries = slides
        .map((slide, idx) => {
          const btn = slide.querySelector<HTMLElement>('[data-zoom-src]');
          return { index: idx, src: btn?.dataset.zoomSrc || '' };
        })
        .filter(e => Boolean(e.src));

      window.addEventListener('variant-changed', (e: Event) => {
        const detail = (e as CustomEvent<{ imageIndex?: number }>).detail;
        if (typeof detail?.imageIndex === 'number' && detail.imageIndex >= 0) {
          this.setActive(detail.imageIndex);
        }
      });
    },

    openZoom(src: string): void {
      if (!src) return;
      this.zoomSrc = src;
      this.zoomOpen = true;
      document.body.style.overflow = 'hidden';
    },

    openZoomAt(index: number): void {
      const entry = this.zoomEntries.find(e => e.index === index);
      if (!entry) return;
      this.setActive(index);
      this.openZoom(entry.src);
    },

    nextZoom(): void {
      if (this.zoomEntries.length <= 1) return;
      const curPos = this.zoomEntries.findIndex(e => e.src === this.zoomSrc);
      const nextPos = curPos + 1 < this.zoomEntries.length ? curPos + 1 : 0;
      const target = this.zoomEntries[nextPos];
      this.zoomSrc = target.src;
      this.setActive(target.index);
    },

    prevZoom(): void {
      if (this.zoomEntries.length <= 1) return;
      const curPos = this.zoomEntries.findIndex(e => e.src === this.zoomSrc);
      const prevPos = curPos - 1 >= 0 ? curPos - 1 : this.zoomEntries.length - 1;
      const target = this.zoomEntries[prevPos];
      this.zoomSrc = target.src;
      this.setActive(target.index);
    },

    closeZoom(): void {
      this.zoomOpen = false;
      this.zoomSrc = '';
      document.body.style.overflow = '';
    },

    setActive(index: number): void {
      if (this.totalImages <= 0) return;
      this.activeIndex = Math.max(0, Math.min(index, this.totalImages - 1));
      this.$nextTick(() => {
        const strip = (this.$refs as Record<string, HTMLElement>).thumbStrip;
        const activeThumb = strip?.children[this.activeIndex] as HTMLElement | undefined;
        activeThumb?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      });
    },

    next(): void {
      if (this.totalImages <= 1) return;
      this.setActive(this.activeIndex + 1 < this.totalImages ? this.activeIndex + 1 : 0);
    },

    prev(): void {
      if (this.totalImages <= 1) return;
      this.setActive(this.activeIndex - 1 >= 0 ? this.activeIndex - 1 : this.totalImages - 1);
    },

    onTouchStart(e: TouchEvent): void {
      this.touchStartX = e.touches[0].clientX;
    },

    onTouchEnd(e: TouchEvent): void {
      const diff = this.touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) this.next();
        else this.prev();
      }
    },
  }));
}
