<script>
  import { asset } from '$app/paths';
  import Image from '$lib/components/Media/Image.svelte';
  import ContactSection from '$lib/components/Portfolio/ContactSection.svelte';

  let { data } = $props();
  const { about, contact } = data;
  const resumeHref = $derived(
    about.resume.startsWith('/') ? asset(about.resume) : about.resume || '#'
  );
</script>

<div class="about-page-shell">
  <div class="container wide about-page">
    <article class="about-content" class:has-photo={about.photo}>
      {#if about.photo}
        <div class="about-photo">
          <Image
            src={about.photo}
            alt={about.photoAlt || about.title}
            size="full"
          />
        </div>
      {/if}
      <div class="about-copy">
        <h1>{about.title}</h1>
        {#if about.introduction}
          <p class="about-introduction">{about.introduction}</p>
        {/if}
        {#each about.paragraphs as paragraph, index (index)}
          <p>{paragraph}</p>
        {/each}
        <nav class="resume-actions" aria-label="RESUME">
          <a
            class="resume-button"
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            RESUME
          </a>
        </nav>
      </div>
    </article>
  </div>

  <div class="about-contact">
    <ContactSection
      email={contact.email}
      github={contact.github}
      linkedin={contact.linkedin}
      instagram={contact.instagram}
    />
  </div>
</div>

<style lang="scss">
  @use '$lib/styles' as *;

  .about-page-shell {
    display: flex;
    min-height: calc(100vh - var(--site-chrome-height));
    flex-direction: column;
  }

  .about-contact {
    margin-top: auto;
  }

  .about-content {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    max-width: var(--max-width-wide);
    margin: 0 auto;
    font-family: var(--font-sans);
  }

  .about-content.has-photo {
    @include tablet {
      grid-template-columns: 300px minmax(0, 700px);
      align-items: center;
      justify-content: center;
      gap: 40px;
    }
  }

  .about-introduction {
    margin-bottom: var(--spacing-md);
    font-size: var(--font-size-3xl);
    font-weight: var(--font-weight-bold);
    line-height: var(--leading-snug);
    color: var(--color-accent);
  }

  .about-photo :global(.image-figure) {
    margin: 0;
  }

  .about-photo :global(.image) {
    width: 300px;
    height: auto;
  }

  .resume-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-sm);
    margin-top: var(--spacing-lg);
  }

  .resume-button {
    display: inline-block;
    padding: var(--spacing-xs) var(--spacing-sm);
    border: var(--border-width-divider) solid var(--color-accent);
    background-color: var(--color-white);
    color: var(--color-accent);
    font-weight: var(--font-weight-semibold);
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
</style>
