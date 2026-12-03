<!--
@component
ContactSection.svelte — Email copy action and portfolio social links.
-->
<script>
  import IconGitHub from '$lib/components/Icons/IconGitHub.svelte';
  import IconInstagram from '$lib/components/Icons/IconInstagram.svelte';
  import IconLinkedIn from '$lib/components/Icons/IconLinkedIn.svelte';
  import ProfileContactLink from './ProfileContactLink.svelte';

  let { email = '', github = '', linkedin = '', instagram = '' } = $props();
  let copyStatus = $state('');

  const socials = $derived(
    [
      instagram
        ? {
            href: `https://www.instagram.com/${instagram}`,
            label: 'Instagram',
            icon: IconInstagram,
          }
        : null,
      linkedin
        ? {
            href: `https://linkedin.com/in/${linkedin}`,
            label: 'LinkedIn',
            icon: IconLinkedIn,
          }
        : null,
      github
        ? {
            href: `https://github.com/${github}`,
            label: 'GitHub',
            icon: IconGitHub,
          }
        : null,
    ].filter(Boolean)
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      copyStatus = 'Email copied to clipboard.';
    } catch {
      copyStatus =
        'Could not copy the email. Select the address above to copy it manually.';
    }
  }
</script>

{#if email || socials.length}
  <section class="contact-section" aria-labelledby="contact-heading">
    <div class="contact-content">
      <h2 id="contact-heading">CONTACT ME!</h2>

      {#if socials.length}
        <ul class="social-links">
          {#each socials as social (social.label)}
            <ProfileContactLink
              href={social.href}
              label={social.label}
              external={true}
              icon={social.icon}
              iconOnly={true}
            />
          {/each}
        </ul>
      {/if}

      {#if email}
        <div class="email-row">
          <a class="email-address" href="mailto:{email}">{email}</a>
          <button type="button" onclick={copyEmail}>Copy email</button>
        </div>
        <p class="copy-status" role="status" aria-live="polite">{copyStatus}</p>
      {/if}
    </div>
  </section>
{/if}

<style lang="scss">
  @use '$lib/styles' as *;

  .contact-section {
    width: 100%;
    background-color: var(--color-accent);
    color: var(--color-white);
  }

  .contact-content {
    max-width: var(--max-width-wide);
    margin: 0 auto;
    padding: var(--spacing-lg) var(--spacing-md);
  }

  h2 {
    color: var(--color-white);
  }

  .email-address {
    color: var(--color-white);
    overflow-wrap: anywhere;

    &:hover {
      color: var(--color-white);
    }
  }

  .email-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-sm);
  }

  button {
    border: var(--border-width-thin) solid var(--color-white);
    background: transparent;
    color: var(--color-white);
    cursor: pointer;
    font: inherit;
    padding: var(--spacing-xxs) var(--spacing-xs);
    transition: var(--transition-color);

    &:hover {
      background: var(--color-white);
      color: var(--color-accent);
      border-color: var(--color-white);
    }
  }

  .copy-status {
    min-height: 1.5em;
    margin: var(--spacing-xs) 0 var(--spacing-sm);
    font-size: var(--font-size-sm);
    color: var(--color-white);
  }

  .social-links {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-xxs);
    list-style: none;
    margin: 0 0 var(--spacing-sm);
    padding: 0;

    :global(svg) {
      width: 28px;
      height: 28px;
    }
  }
</style>
