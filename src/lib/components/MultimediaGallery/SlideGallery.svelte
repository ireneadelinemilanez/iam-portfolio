<!--
@component
SlideGallery.svelte — A horizontal, tap-navigated gallery container for
Instagram Stories-style multimedia presentations.

Displays one slide at a time with tap-to-advance navigation (tap right
two-thirds to go forward, left third to go back) and dot indicators at
the bottom showing the current position.

On desktop viewports (768px+), the gallery is constrained to a phone-like
aspect ratio (9:16) and centered on a dark background, similar to how
Instagram displays Stories on the web.

USAGE EXAMPLE:
<SlideGallery>
  <TitleSlide headline="My Story" intro="A photo essay." byline="Jane Doe" />
  <PhotoSlide photo={{ filename: 'hero.jpg', title: 'The Scene', caption: '...', credit: 'Jane Doe' }} />
  <TextSlide slide={{ headline: 'Context', body: 'Some background...' }} />
  <CreditsSlide><h2>Credits</h2><p>Thanks to...</p></CreditsSlide>
</SlideGallery>
-->
<script>
  let {
    children,
    height = '100dvh',
    width = '100%',
    label = 'Slide gallery',
    background = 'black',
    controlsBelow = false,
  } = $props();

  let currentSlide = $state(0);
  let totalSlides = $state(0);
  let galleryEl;

  $effect(() => {
    if (!galleryEl) {
      return;
    }

    totalSlides = galleryEl.querySelectorAll('[data-slide]').length;
  });

  function goNext() {
    if (currentSlide < totalSlides - 1) {
      currentSlide++;
    }
  }

  function goPrev() {
    if (currentSlide > 0) {
      currentSlide--;
    }
  }
</script>

<div
  class="gallery-wrapper"
  class:light={background !== 'black'}
  style:height
  style:width
  style:background
>
  <div
    class="gallery"
    class:controls-below={controlsBelow}
    bind:this={galleryEl}
    role="region"
    aria-label={label}
  >
    <div class="slides-viewport">
      <div
        class="slides-track"
        style="transform: translateX(-{currentSlide * 100}%)"
      >
        {@render children()}
      </div>

      <button
        class="tap-zone tap-prev"
        onclick={goPrev}
        aria-label="Previous slide"
      >
        <span class="arrow-hint">‹</span>
      </button>
      <button
        class="tap-zone tap-next"
        onclick={goNext}
        aria-label="Next slide"
      >
        <span class="arrow-hint">›</span>
      </button>
    </div>

    {#if totalSlides > 1}
      <div class="dots" aria-label="Slide indicators">
        {#each Array.from({ length: totalSlides }, (_, i) => i) as i (i)}
          <span
            class="dot"
            class:active={i === currentSlide}
            aria-label="Slide {i + 1}"
            aria-current={i === currentSlide ? 'true' : undefined}
          ></span>
        {/each}
      </div>
    {/if}
  </div>
</div>

<style lang="scss">
  @use '../../styles' as *;

  .gallery-wrapper {
    max-width: 100%;
    container-type: inline-size;
    overflow: hidden;
  }

  .gallery {
    position: relative;
    height: 100%;
    overflow: hidden;
  }

  .slides-viewport {
    position: relative;
    height: 100%;
    overflow: hidden;
  }

  .slides-track {
    display: flex;
    height: 100%;
    transition: transform 0.3s ease;
  }

  @media (prefers-reduced-motion: reduce) {
    .slides-track {
      transition: none;
    }
  }

  .tap-zone {
    position: absolute;
    top: 0;
    bottom: 0;
    background: none;
    border: none;
    cursor: pointer;
    z-index: 5;
    -webkit-tap-highlight-color: transparent;
    display: flex;
    align-items: center;
  }

  .tap-prev {
    left: 0;
    width: 33.333%;
    justify-content: flex-start;
    padding-left: 0.5rem;
  }

  .tap-next {
    right: 0;
    width: 66.667%;
    justify-content: flex-end;
    padding-right: 0.5rem;
  }

  .arrow-hint {
    display: none;
    font-size: 2rem;
    color: white;
    opacity: 100;
    transition: opacity 0.2s ease;
    text-shadow: 0 1px 4px rgba(255, 255, 255, 0.6);
    pointer-events: none;
    user-select: none;

    @include tablet {
      display: block;
    }
  }

  .tap-zone:focus-visible {
    outline: 2px solid var(--color-white);
    outline-offset: -2px;
  }

  .tap-zone:hover .arrow-hint,
  .tap-zone:focus-visible .arrow-hint {
    opacity: 0.7;
  }

  .dots {
    position: absolute;
    bottom: 1.5rem;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    z-index: 5;
  }

  .gallery.controls-below {
    height: auto;
    overflow: visible;
  }

  .controls-below .slides-viewport,
  .controls-below .slides-track {
    height: auto;
  }

  .controls-below .dots {
    position: static;
    padding: var(--spacing-sm) 0;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: white;
    opacity: 0.4;
    transition: opacity 0.2s ease;
  }

  .dot.active {
    opacity: 1;
    background: var(--color-accent);
  }

  .gallery-wrapper.light .arrow-hint {
    color: var(--color-dark);
    text-shadow: none;
  }

  .gallery-wrapper.light .dot {
    background: var(--color-medium-gray);
  }

  .gallery-wrapper.light .dot.active {
    background: var(--color-accent);
  }
</style>
