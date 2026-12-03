<script>
  import { asset } from '$app/paths';

  let { data } = $props();
  const leadArticle = $derived(data.featuredArticles[0]);
  const secondaryFeatured = $derived(data.featuredArticles.slice(1));
  const formatSlug = (slug) => slug.replace(/-/g, ' ');
</script>

<div class="articles-page">
  <h1>ARTICLES</h1>
  <h2>FEATURED</h2>

  {#if leadArticle}
    <section class="featured-layout" aria-label="FEATURED ARTICLES">
      <a
        class="lead-story"
        href={leadArticle.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div class="lead-image">
          <img
            src={asset(leadArticle.image)}
            alt={leadArticle.imageAlt || leadArticle.title}
          />
        </div>
        <div class="lead-copy">
          <span class="story-label">{formatSlug(leadArticle.slug)}</span>
          <h2>{leadArticle.title}</h2>
          <p>{leadArticle.description}</p>
        </div>
      </a>

      {#if secondaryFeatured.length}
        <div class="secondary-featured">
          {#each secondaryFeatured as article (article.slug)}
            <a
              class="secondary-story"
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div class="secondary-image">
                <img
                  src={asset(article.image)}
                  alt={article.imageAlt || article.title}
                  loading="lazy"
                />
              </div>
              <div class="secondary-copy">
                <span class="story-label">{formatSlug(article.slug)}</span>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
              </div>
            </a>
          {/each}
        </div>
      {/if}
    </section>
  {/if}

  {#if data.remainingArticles.length}
    <section class="more-articles" aria-labelledby="more-articles-heading">
      <h2 id="more-articles-heading">MORE ARTICLES</h2>
      <div class="article-list">
        {#each data.remainingArticles as article (article.slug)}
          <a
            class="article-row"
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {#if article.image}
              <div class="article-row-image">
                <img
                  src={asset(article.image)}
                  alt={article.imageAlt || article.title}
                  loading="lazy"
                />
              </div>
            {/if}
            <div class="article-row-copy">
              <span class="story-label">{formatSlug(article.slug)}</span>
              <h3>{article.title}</h3>
              {#if article.description}
                <p>{article.description}</p>
              {/if}
            </div>
          </a>
        {/each}
      </div>
    </section>
  {/if}
</div>

<style lang="scss">
  @use '$lib/styles' as *;

  .articles-page {
    width: 100%;
    max-width: none;
    margin: 0 auto;
    padding: calc(var(--spacing-lg) + var(--spacing-xs)) var(--spacing-xl);
    text-align: left;
  }

  .articles-page h1 {
    margin-bottom: var(--spacing-lg);
  }

  .featured-layout {
    display: grid;
    gap: 0;
    margin: 0 auto var(--spacing-md);
    padding-bottom: var(--spacing-lg);

    @include desktop {
      grid-template-columns: minmax(0, 2.3fr) minmax(0, 1fr);
      align-items: stretch;

      .lead-story {
        display: flex;
        height: 100%;
        flex-direction: column;
        padding-right: calc(var(--spacing-md) + var(--spacing-xxs));
      }

      .lead-image {
        flex: 1;
        height: 100%;
        min-height: 0;
        aspect-ratio: auto;
      }

      .lead-copy {
        padding-top: var(--spacing-sm);
        text-align: left;
      }
    }
  }

  .lead-story,
  .secondary-story,
  .article-row {
    color: var(--color-text);
    text-decoration: none;
  }

  .lead-story {
    display: flex;
    flex-direction: column;
  }

  .lead-story:hover,
  .secondary-story:hover,
  .article-row:hover {
    color: var(--color-text);
  }

  .lead-image,
  .secondary-image,
  .article-row-image {
    overflow: hidden;
    background-color: var(--color-light-gray);
  }

  .lead-image {
    aspect-ratio: 16 / 9;
  }

  .lead-image img,
  .secondary-image img,
  .article-row-image img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .lead-copy {
    padding-top: var(--spacing-sm);
  }

  .story-label {
    display: inline-block;
    margin-bottom: var(--spacing-xs);
    color: var(--color-accent);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-bold);
    letter-spacing: var(--letter-spacing-wide);
    text-transform: uppercase;
  }

  .lead-copy h2 {
    margin-bottom: var(--spacing-xs);
    font-size: var(--font-size-3xl);
  }

  .lead-copy p,
  .secondary-copy p,
  .article-row-copy p {
    margin-bottom: var(--spacing-xs);
  }

  .secondary-featured {
    display: grid;
    gap: 0;
  }

  .secondary-story {
    display: flex;
    flex-direction: column;
    padding-bottom: var(--spacing-md);
    border-bottom: var(--border-width-thin) solid var(--color-border);
  }

  .secondary-story + .secondary-story {
    padding-top: var(--spacing-md);
  }

  .secondary-copy {
    padding-top: var(--spacing-sm);
  }

  .secondary-image {
    aspect-ratio: 16 / 9;
  }

  .secondary-copy h3,
  .article-row-copy h3 {
    margin-bottom: var(--spacing-xs);
    font-size: var(--font-size-xl);
  }

  .secondary-copy h3,
  .secondary-copy p {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
  }

  .secondary-copy h3 {
    -webkit-line-clamp: 2;
  }

  .secondary-copy p {
    font-size: var(--font-size-sm);
    -webkit-line-clamp: 3;
  }

  .more-articles {
    max-width: none;
    margin: 0 auto;
  }

  .more-articles > h2 {
    margin-bottom: var(--spacing-md);
  }

  .article-list {
    display: grid;
    gap: var(--spacing-md);

    @include tablet {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .article-row {
    display: flex;
    flex-direction: column;
    padding: var(--spacing-md) 0;
    border-top: var(--border-width-thin) solid var(--color-border);
  }

  .article-row-copy {
    padding-top: var(--spacing-sm);
  }

  .article-row-image {
    aspect-ratio: 16 / 9;
  }

  .lead-story:focus-visible,
  .secondary-story:focus-visible,
  .article-row:focus-visible {
    outline: var(--border-width-accent) solid var(--color-accent);
    outline-offset: var(--spacing-xxs);
  }
</style>
