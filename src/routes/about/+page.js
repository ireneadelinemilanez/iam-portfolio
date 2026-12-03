import content from '$lib/data/content.yaml';

export const load = () => ({
  showFooter: false,
  about: content.about,
  contact: content.profile,
});
