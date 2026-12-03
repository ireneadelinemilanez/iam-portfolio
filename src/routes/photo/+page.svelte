<script>
  import PhotoGallery from '$lib/components/Media/PhotoGallery.svelte';
  import SlideGallery from '$lib/components/MultimediaGallery/SlideGallery.svelte';
  import PhotoSlide from '$lib/components/MultimediaGallery/PhotoSlide.svelte';

  let { data } = $props();

  function hasPhotos(gallery) {
    return gallery.photos?.some((photo) => photo?.src);
  }

  function photoFilename(src) {
    return src?.startsWith('/photos/')
      ? src.replace('/photos/', '')
      : src?.replace(/^\/+/, '') || '';
  }
</script>

<div class="container wide photo-page">
  <h1>PHOTO</h1>

  {#each data.photo.galleries as gallery, index (`${gallery.title}-${index}`)}
    {#if gallery.layout === 'slideshow' && hasPhotos(gallery)}
      <section
        class="slideshow-gallery"
        aria-label={gallery.title || 'Photo gallery'}
      >
        {#if gallery.title || gallery.description}
          <header class="gallery-header">
            {#if gallery.title}<h2>{gallery.title}</h2>{/if}
            {#if gallery.description}<p>{gallery.description}</p>{/if}
          </header>
        {/if}
        <SlideGallery
          height="auto"
          width={gallery.width || '100%'}
          label={gallery.title || 'Photo slideshow'}
          background="var(--color-white)"
          controlsBelow={true}
        >
          {#each gallery.photos.filter((photo) => photo?.src) as photo, slideIndex (photo.src)}
            <PhotoSlide
              captionBelow={true}
              photo={{
                filename: photoFilename(photo.src),
                title: photo.alt || `Photo ${slideIndex + 1}`,
                caption: photo.caption || '',
                credit: photo.credit || '',
              }}
            />
          {/each}
        </SlideGallery>
      </section>
    {:else}
      <PhotoGallery
        title={gallery.title}
        description={gallery.description}
        photos={gallery.photos}
      />
    {/if}
  {/each}
</div>

<style lang="scss">
  .slideshow-gallery {
    margin: var(--spacing-xl) 0;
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
</style>
