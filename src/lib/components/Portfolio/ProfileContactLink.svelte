<!--
@component
ProfileContactLink.svelte — Reusable contact item for Profile.

Renders a single list item with a link, optional external behavior,
and an icon snippet.
-->
<script>
  let {
    href = '',
    label = '',
    external = false,
    icon = null,
    iconOnly = false,
  } = $props();
</script>

<li class="contact-item">
  <a
    {href}
    aria-label={iconOnly ? label : undefined}
    class:icon-only={iconOnly}
    target={external ? '_blank' : undefined}
    rel={external ? 'noopener' : undefined}
  >
    {#if icon}
      {@const Icon = icon}
      <Icon />
    {/if}
    {#if !iconOnly}
      <span>{label}</span>
    {/if}
  </a>
</li>

<style lang="scss">
  .contact-item a {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-xs);
    text-decoration: none;
    color: var(--color-text);
    font-size: var(--font-size-sm);
    background: var(--color-white);
    padding: var(--spacing-xxs) var(--spacing-xs);
    transition: var(--transition-color);

    &:hover {
      color: var(--color-accent);
      border-color: var(--color-accent);
    }
  }

  .contact-item a.icon-only {
    background: transparent;
    color: var(--color-white);
    padding: var(--spacing-xs);

    &:hover {
      background: transparent;
      color: var(--color-white);
    }
  }

  .contact-item :global(svg) {
    width: var(--font-size-lg);
    height: var(--font-size-lg);
    flex-shrink: 0;
  }
</style>
