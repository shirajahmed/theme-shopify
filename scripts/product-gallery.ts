document.addEventListener('alpine:init', () => {
  window.Alpine.data('productGallery', () => ({
    activeIndex: 0,
    totalImages: 0,
    touchStartX: 0,

    init() {
      this.totalImages = (this.$el as HTMLElement).querySelectorAll(
        '.product-gallery__slide'
      ).length;
      window.addEventListener('variant-changed', (e: Event) => {
        const detail = (e as CustomEvent<{ imageIndex?: number }>).detail;
        if (typeof detail.imageIndex === 'number') this.setActive(detail.imageIndex);
      });
    },

    setActive(index: number): void {
      this.activeIndex = Math.max(0, Math.min(index, this.totalImages - 1));
    },

    next(): void {
      this.setActive(this.activeIndex + 1 < this.totalImages ? this.activeIndex + 1 : 0);
    },

    prev(): void {
      this.setActive(this.activeIndex - 1 >= 0 ? this.activeIndex - 1 : this.totalImages - 1);
    },

    onTouchStart(e: TouchEvent): void {
      this.touchStartX = e.touches[0].clientX;
    },

    onTouchEnd(e: TouchEvent): void {
      const diff = this.touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) diff > 0 ? this.next() : this.prev();
    },
  }));
});
