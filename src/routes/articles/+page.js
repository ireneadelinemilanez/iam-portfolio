import content from '$lib/data/content.yaml';

export const load = () => {
  const articles = content.clips.filter((clip) => clip.url);

  return {
    showFooter: false,
    featuredArticles: articles.slice(0, 3),
    remainingArticles: articles.slice(3),
  };
};
