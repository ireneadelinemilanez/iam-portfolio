<!--
@component
Profile.svelte — A personal portfolio profile card.

Displays a headshot, name, tagline, contact links, and an optional
"now / next" bio section. Intended as the hero block of a portfolio page.

USAGE EXAMPLE:
<Profile
  name="Jane Smith"
  tagline="Data journalist covering housing and inequality"
  photo="/photos/jane-smith.jpg"
  email="jane@example.com"
  github="janesmith"
  linkedin="janesmith"
  instagram="janesmith"
  bio="Currently reporting on evictions for The City.

Next, I'm exploring machine learning tools for document analysis."
/>
-->
<script>
  import { base } from '$app/paths';
  import Image from '$lib/components/Media/Image.svelte';
  import IconEmail from '$lib/components/Icons/IconEmail.svelte';
  import IconGitHub from '$lib/components/Icons/IconGitHub.svelte';
  import IconLinkedIn from '$lib/components/Icons/IconLinkedIn.svelte';
  import IconInstagram from '$lib/components/Icons/IconInstagram.svelte';
  import ProfileContactLink from './ProfileContactLink.svelte';
  import ProfileBio from './ProfileBio.svelte';

  let {
    name,
    tagline,
    photo,
    photoAlt,
    email,
    github,
    linkedin,
    instagram,
    bio,
  } = $props();

  const contacts = $derived(
    [
      instagram
        ? {
            href: `https://www.instagram.com/${instagram}`,
            label: 'Instagram',
            external: true,
            icon: IconInstagram,
          }
        : null,
      linkedin
        ? {
            href: `https://linkedin.com/in/${linkedin}`,
            label: 'LinkedIn',
            external: true,
            icon: IconLinkedIn,
          }
        : null,
      email
        ? {
            href: `mailto:${email}`,
            label: 'Email',
            external: false,
            icon: IconEmail,
          }
        : null,
      github
        ? {
            href: `https://github.com/${github}`,
            label: 'GitHub',
            external: true,
            icon: IconGitHub,
          }
        : null,
    ].filter(Boolean)
  );
</script>

<section class="profile">
  <div class="profile-hero">
    <div class="hero-copy">
      <h1>{name}</h1>
      <nav class="profile-actions" aria-label="Main sections">
        <a class="profile-button" href={`${base}/about`}>ABOUT ME</a>
        <a class="profile-button" href={`${base}/articles`}>MY WORK</a>
      </nav>
      {#if tagline}
        <p class="tagline">{tagline}</p>
      {/if}

      <ul class="contact">
        {#each contacts as contact (contact.label)}
          <ProfileContactLink
            href={contact.href}
            label={contact.label}
            external={contact.external}
            icon={contact.icon}
          />
        {/each}
      </ul>

      <ProfileBio text={bio} />
    </div>

    {#if photo}
      <div class="hero-photo-wrap">
        <Image src={photo} alt={photoAlt ?? name} size="full" />
      </div>
    {/if}
  </div>
</section>

<style lang="scss">
  @use '$lib/styles' as *;

  .profile {
    border-top: calc(var(--border-width-accent) * 0) solid var(--color-accent);
    margin-bottom: var(--spacing-xl);
    padding: var(--spacing-md) 0;
  }

  .profile-hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-md);
    align-items: center;

    @include tablet {
      grid-template-columns: minmax(0, 1fr) var(--max-width-image-small);
    }
  }

  h1 {
    font-size: clamp(2.25rem, 7vw, 3rem);
    margin: 0;
    letter-spacing: var(--letter-spacing-tight);
    margin-bottom: var(--spacing-xxs);

    @include mobile {
      font-size: var(--font-size-display);
    }
  }

  .tagline {
    margin: 0 0 var(--spacing-sm);
    font-size: var(--font-size-xl);
    color: var(--color-accent);
    line-height: var(--leading-caption);
    max-width: 42rem;
    font-family: var(--font-sans);
  }

  .profile-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-sm);
    margin: var(--spacing-sm) 0;
  }

  .profile-button {
    display: inline-block;
    min-width: 8 rem;
    padding: var(--spacing-xs) var(--spacing-md);
    border: var(--border-width-divider) solid var(--color-accent);
    background-color: var(--color-white);
    color: var(--color-accent);
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-semibold);
    text-align: center;
    text-decoration: none;

    &:hover {
      border-color: var(--color-white);
      background-color: var(--color-accent);
      color: var(--color-white);
    }

    &:focus-visible {
      outline: var(--border-width-accent) solid var(--color-accent);
      outline-offset: var(--spacing-xxs);
    }
  }

  .hero-photo-wrap {
    justify-self: center;

    @include mobile {
      max-width: var(--max-width-image-small);
    }

    @include tablet {
      justify-self: end;
    }
  }

  .hero-photo-wrap :global(.image-figure) {
    margin: 0;
  }

  .hero-photo-wrap :global(.image) {
    display: block;
    width: 100%;
    max-width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    margin: 0;
    background: var(--color-light-gray);

    @include mobile {
      max-height: 400px;
    }
  }

  .contact {
    list-style: none;
    padding: 0;
    margin: 0 0 var(--spacing-md);
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-sm);
  }
</style>
