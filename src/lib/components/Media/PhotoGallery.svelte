<!--
@component
PhotoGallery.svelte — A titled collection of photos for use within a page.

Displays photos in a responsive grid with optional gallery heading,
description, and individual captions or credits.

USAGE EXAMPLE:
<PhotoGallery
  title="Food festivals"
  description="Scenes from reporting in New York."
  photos={[
    {
      src: '/photos/festival.jpg',
      alt: 'A vendor at a food festival',
      caption: 'A vendor prepares samples.',
      credit: 'Irene Adeline Milanez',
    },
  ]}
/>
-->
<script>
  import Image from '$lib/components/Media/Image.svelte';

  let { title = '', description = '', photos = [] } = $props();
  const visiblePhotos = $derived(
    photos.filter(
      (photo) => photo && typeof photo.src === 'string' && photo.src
    )
  );
</script>

{#if visiblePhotos.length}
  <section class="photo-gallery" aria-label={title || 'Photo gallery'}>
    {#if title || description}
      <header class="gallery-header">
        {#if title}
          <h2>{title}</h2>
        {/if}
        {#if description}
          <p>{description}</p>
        {/if}
      </header>
    {/if}

    <div class="gallery-grid">
      {#each visiblePhotos as photo, index (`${photo.src}-${index}`)}
        <Image
          src={photo.src}
          alt={photo.alt || ''}
          caption={photo.caption || ''}
          credit={photo.credit || ''}
          size="full"
        />
      {/each}
    </div>
  </section>
{/if}

<style lang="scss">
  @use '$lib/styles' as *;

  .photo-gallery {
    margin: var(--spacing-lg) 0;

    @include tablet {
      margin: var(--spacing-xl) 0;
    }
  }

  .gallery-header {
    margin-bottom: var(--spacing-md);

    h2 {
      margin-bottom: var(--spacing-xs);
    }

    p {
      max-width: var(--max-width);
      color: var(--color-medium-gray);
      line-height: var(--leading-relaxed);
    }
  }

  .gallery-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--spacing-md);

    @include tablet {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .gallery-grid :global(.image-figure) {
    margin: 0;
  }
</style>
