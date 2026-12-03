<script>
  import { asset } from '$app/paths';

  let { data } = $props();
</script>

<div class="container wide video-page">
  <h1>VIDEO</h1>

  <div class="reel-grid">
    {#each data.videos as video (video.slug)}
      <a
        class="reel"
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch ${video.title} on Instagram (opens in a new tab)`}
      >
        {#if video.poster}
          <img
            src={asset(video.poster)}
            alt={video.posterAlt || video.title}
            loading="lazy"
          />
        {/if}
        <span class="reel-overlay">
          <span class="reel-title">{video.title}</span>
        </span>
      </a>
    {/each}
  </div>
</div>

<style lang="scss">
  @use '$lib/styles' as *;

  .reel-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-xxs);

    @include tablet {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  .reel {
    position: relative;
    display: block;
    overflow: hidden;
    aspect-ratio: 9 / 16;
    background-color: var(--color-light-gray);
    color: var(--color-white);
    text-decoration: none;
  }

  .reel img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: filter 0.2s ease;
  }

  .reel-overlay {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    padding: var(--spacing-xs);
    background-color: color-mix(in srgb, var(--color-dark) 60%, transparent);
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  .reel-title {
    display: -webkit-box;
    overflow: hidden;
    font-size: var(--font-size-xs);
    line-height: var(--leading-snug);
    text-align: center;
    overflow-wrap: anywhere;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 7;
  }

  .reel:hover img,
  .reel:focus-visible img {
    filter: grayscale(1);
  }

  .reel:hover .reel-overlay,
  .reel:focus-visible .reel-overlay {
    opacity: 1;
  }

  .reel:focus-visible {
    outline: var(--border-width-accent) solid var(--color-accent);
    outline-offset: var(--spacing-xxs);
    z-index: 1;
  }
</style>
