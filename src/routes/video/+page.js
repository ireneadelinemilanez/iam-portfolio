import content from '$lib/data/content.yaml';

export const load = () => ({
  showFooter: false,
  videos: content.video.items,
});
