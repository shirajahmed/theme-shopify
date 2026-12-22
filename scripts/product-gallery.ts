function registerProductGallery() {
  window.Alpine.data('productGallery', () => ({
    activeIndex: 0,
    totalImages: 0,
    touchStartX: 0,
    zoomOpen: false,
    zoomSrc: '',

    init() {
      this.totalImages = (this.$el as HTMLElement).querySelectorAll(
        '.product-gallery__slide'
      ).length;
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

    closeZoom(): void {
      this.zoomOpen = false;
      this.zoomSrc = '';
      document.body.style.overflow = '';
    },

    setActive(index: number): void {
      if (this.totalImages <= 0) return;
      this.activeIndex = Math.max(0, Math.min(index, this.totalImages - 1));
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
      if (Math.abs(diff) > 50) {
        if (diff > 0) this.next();
        else this.prev();
      }
    },
  }));
}

if (window.Alpine) {
  registerProductGallery();
} else {
  document.addEventListener('alpine:init', registerProductGallery);
}
