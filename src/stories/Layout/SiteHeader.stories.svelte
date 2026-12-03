<!--
  SiteHeader.stories.svelte

  Stories for the SiteHeader component.
  SiteHeader displays the portfolio masthead and section navigation.

  Props:
  - navLinks: Array of { href, label } objects for navigation items
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import SiteHeader from '$lib/components/Layout/SiteHeader.svelte';

  const { Story } = defineMeta({
    title: 'Layout/SiteHeader',
    component: SiteHeader,
    tags: ['autodocs'],
    parameters: {
      // Use fullscreen layout so the header spans the full story width
      layout: 'fullscreen',
    },
    argTypes: {
      navLinks: {
        control: 'object',
        description:
          'Array of navigation link objects with href and label properties',
      },
    },
  });
</script>

<!-- Default: header with the standard navigation links -->
<Story name="Default" />

<!-- No Navigation: header with nav links removed -->
<Story name="No Navigation" args={{ navLinks: [] }} />

<!-- Single Link: header with just one navigation item -->
<Story
  name="Single Link"
  args={{
    navLinks: [
      {
        href: '/articles',
        label: 'Articles',
      },
    ],
  }}
/>
