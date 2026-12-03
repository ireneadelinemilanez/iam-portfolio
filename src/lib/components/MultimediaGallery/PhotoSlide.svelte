<!--
@component
PhotoSlide.svelte — A photo slide with an optional caption-below layout.

By default, displays a story image with a gradient overlay. Set captionBelow
for an uncropped image with its caption below it.

USAGE EXAMPLE:
<PhotoSlide photo={{
  filename: 'subway-platform.jpg',
  title: 'Waiting for the L',
  caption: 'Commuters line the platform at Bedford Avenue during morning rush.',
  credit: 'Photo by Jane Doe'
}} />
-->
<script>
  import { base } from '$app/paths';

  let {
    photo, // Object with filename, title, caption, and credit
    captionBelow = false,
  } = $props();
</script>

<div class="slide" class:caption-below={captionBelow} data-slide data-photo>
  <img src="{base}/photos/{photo.filename}" alt={photo.title} />
  <div class="caption">
    <div class="caption-inner">
      {#if !captionBelow}
        <h2>{photo.title}</h2>
      {/if}
      {#if photo.caption}
        <p>{photo.caption}</p>
      {/if}
      {#if !captionBelow && photo.credit}
        <span class="credit">{photo.credit}</span>
      {/if}
    </div>
  </div>
</div>

<style lang="scss">
  .slide {
    height: 100%;
    flex: 0 0 100%;
    position: relative;
    background: black;

    @container (min-width: 768px) {
      display: flex;
    }
  }

  .slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;

    @container (min-width: 768px) {
      width: 60%;
      flex-shrink: 0;
    }
  }

  .caption {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 2rem 1.5rem 3.5rem;
    background: linear-gradient(
      to top,
      rgba(0, 0, 0, 0.85) 0%,
      rgba(0, 0, 0, 0.4) 70%,
      transparent 100%
    );
    color: white;

    @container (min-width: 768px) {
      position: static;
      width: 40%;
      background: black;
      display: flex;
      align-items: center;
      padding: 3rem;
    }
  }

  .caption-inner {
    max-width: 600px;
  }

  .caption h2 {
    margin: 0 0 0.5rem;
    font-size: 1.25rem;
    line-height: 1.3;
    color: white;

    @container (min-width: 768px) {
      font-size: 1.75rem;
      margin-bottom: 1rem;
    }
  }

  .caption p {
    margin: 0 0 0.5rem;
    font-size: 0.9375rem;
    line-height: 1.5;
    opacity: 0.9;

    @container (min-width: 768px) {
      font-size: 1.0625rem;
      line-height: 1.7;
      margin-bottom: 1.5rem;
    }
  }

  .caption .credit {
    font-size: 0.75rem;
    opacity: 0.6;

    @container (min-width: 768px) {
      font-size: 0.8125rem;
    }
  }

  .slide.caption-below {
    display: flex;
    height: auto;
    flex-direction: column;
    background: var(--color-white);
  }

  .slide.caption-below img {
    width: 100%;
    height: auto;
    flex: 0 0 auto;
    object-fit: contain;
  }

  .slide.caption-below .caption {
    position: static;
    width: 100%;
    padding: var(--spacing-sm) var(--spacing-md);
    background: var(--color-white);
    color: var(--color-text);
  }

  .slide.caption-below .caption-inner {
    max-width: none;
  }

  .slide.caption-below .caption p {
    margin: 0;
    font-size: var(--font-size-base);
    line-height: var(--leading-relaxed);
    opacity: 1;
  }
</style>
