<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import ContactSection from '$lib/components/Portfolio/ContactSection.svelte';

  const { Story } = defineMeta({
    title: 'Portfolio/ContactSection',
    component: ContactSection,
    tags: ['autodocs'],
    args: {
      email: 'ireneadeline.milanez@gmail.com',
      github: 'ireneadelinemilanez',
      linkedin: 'irene-adeline-milanez',
      instagram: 'byireneadeline',
    },
  });
</script>

<Story name="Default">
  {#snippet children(args)}
    <div style="max-width: 800px; padding: 2rem;">
      <ContactSection {...args} />
    </div>
  {/snippet}
</Story>
