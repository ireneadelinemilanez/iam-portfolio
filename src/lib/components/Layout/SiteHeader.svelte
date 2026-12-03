<!--
@component
SiteHeader.svelte —Irene Adeline Milanez Portfolio Header
-->
<script>
  import { base } from '$app/paths';

  let {
    navLinks = [
      {
        label: 'Articles',
        href: `${base}/articles`,
      },
      {
        label: 'Video',
        href: `${base}/video`,
      },
      {
        label: 'Photo',
        href: `${base}/photo`,
      },
      {
        label: 'About',
        href: `${base}/about`,
      },
    ],
  } = $props();
</script>

<header class="site-header">
  <!-- Compact masthead with logo left and nav right -->
  <div class="masthead-wrapper">
    <div class="masthead">
      <a href="{base}/" class="logo" aria-label="IRENE ADELINE MILANEZ">
        <!-- Compact HTML/CSS Logo with thin white border -->
        <span class="logo-text">
          <span class="logo-news-service">IRENE ADELINE MILANEZ</span>
        </span>
      </a>

      <!-- Navigation inline with logo -->
      {#if navLinks.length > 0}
        <nav class="main-nav" aria-label="Main navigation">
          <ul class="nav-list">
            {#each navLinks as link (link.href)}
              <li>
                <a href={link.href} class="nav-link">{link.label}</a>
              </li>
            {/each}
          </ul>
        </nav>
      {/if}
    </div>
  </div>
</header>

<style lang="scss">
  @use '../../styles' as *;

  .site-header {
    border-bottom: 0px solid var(--color-accent);
    box-shadow: 0 2px 4px var(--color-shadow);
  }
  .masthead-wrapper {
    background: var(--color-accent);
  }

  /* Stack the masthead and navigation on small screens. */
  .masthead {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-xxs);
    padding: var(--spacing-xs) var(--spacing-sm);
    max-width: var(--max-width-wide);
    margin: 0 auto;
  }

  .logo {
    display: inline-block;
    text-decoration: none;
  }

  .logo:hover {
    text-decoration: none;
  }

  .logo-text {
    display: inline-flex;
    align-items: stretch;
  }

  .logo-nycity {
    background-color: var(--color-white);
    color: var(--color-accent);
    font-family: var(--font-sans);
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-extrabold);
    padding: var(--logo-padding-mobile);
    letter-spacing: var(--letter-spacing-wide);
    text-transform: uppercase;
    display: flex;
    align-items: center;
  }

  .logo-news-service {
    color: var(--color-white);
    font-family: var(--font-sans);
    font-size: var(--font-size-3xl);
    font-weight: var(--font-weight-extrabold);
    padding: var(--logo-padding-mobile);
    letter-spacing: var(--letter-spacing-tight);
    display: flex;
    align-items: center;
  }

  .main-nav {
    display: flex;
    align-items: center;
  }

  .nav-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    list-style: none;
    gap: var(--spacing-xxs) var(--spacing-xs);
    margin: 0;
    padding: 0;
  }

  .nav-link {
    display: inline-flex;
    min-height: var(--spacing-xl);
    align-items: center;
    padding: 0 var(--spacing-xxs);
    color: var(--color-white);
    text-decoration: none;
    font-family: var(--font-sans);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-semibold);
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-wide);
    white-space: nowrap;
    transition: var(--transition-opacity);
  }

  .nav-link:hover {
    color: var(--color-white);
    opacity: var(--opacity-hover);
    text-decoration: none;
  }

  .nav-link:focus-visible {
    outline: var(--border-width-accent) solid var(--color-white);
    outline-offset: 0;
  }

  /* Desktop styles - place navigation beside the logo. */
  @include desktop {
    .masthead {
      flex-direction: row;
      justify-content: space-between;
      gap: var(--spacing-md);
      padding: var(--font-size-xs) var(--spacing-md);
    }

    .logo-nycity {
      font-size: var(--font-size-base);
      padding: var(--logo-padding-desktop);
    }

    .logo-news-service {
      font-size: var(--font-size-base);
      padding: var(--logo-padding-desktop);
    }

    .nav-list {
      flex-wrap: nowrap;
      gap: var(--spacing-md);
    }
  }
</style>
