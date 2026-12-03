<script>
  import Profile from '$lib/components/Portfolio/Profile.svelte';
  import ContactSection from '$lib/components/Portfolio/ContactSection.svelte';

  let { data } = $props();
  const content = data.content;
</script>

<div class="home-page">
  <div class="container wide profile-container">
    <Profile
      name={content.profile.name}
      tagline={content.profile.tagline}
      photo={content.profile.photo}
      photoAlt={content.profile.photoAlt}
    />
  </div>
  <ContactSection
    email={content.profile.email}
    github={content.profile.github}
    linkedin={content.profile.linkedin}
    instagram={content.profile.instagram}
  />
</div>

<style lang="scss">
  .home-page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  .profile-container {
    flex: 1;
  }
</style>
