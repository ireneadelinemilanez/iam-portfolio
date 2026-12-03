<!--
  Stories for the PhotoGallery component.
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import PhotoGallery from '$lib/components/Media/PhotoGallery.svelte';

  const photos = [
    {
      src: '/example-photo.gif',
      alt: 'A sample photo',
      caption: 'A sample photo caption.',
      credit: 'Irene Adeline Milanez',
    },
    {
      src: '/example-photo.gif',
      alt: 'A second sample photo',
      caption: 'A second sample photo caption.',
    },
  ];

  const { Story } = defineMeta({
    title: 'Media/PhotoGallery',
    component: PhotoGallery,
    tags: ['autodocs'],
  });
</script>

<Story
  name="Default"
  args={{
    title: 'Food Reporting',
    description: 'Scenes from recent reporting.',
    photos,
  }}
>
  <PhotoGallery
    title="Food Reporting"
    description="Scenes from recent reporting."
    {photos}
  />
</Story>

<Story name="Photos Only" args={{ photos }}>
  <PhotoGallery {photos} />
</Story>
