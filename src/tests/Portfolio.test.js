import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/svelte';
import ContactSection from '$lib/components/Portfolio/ContactSection.svelte';
import Profile from '$lib/components/Portfolio/Profile.svelte';

describe('ContactSection', () => {
  it('copies the email and displays social links', async () => {
    const originalClipboard = Object.getOwnPropertyDescriptor(
      navigator,
      'clipboard'
    );
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    try {
      render(ContactSection, {
        props: {
          email: 'irene@example.com',
          github: 'irene',
          linkedin: 'irene-milanez',
          instagram: 'byirene',
        },
      });

      const contactHeading = screen.getByRole('heading', {
        name: 'CONTACT ME!',
      });
      expect(
        contactHeading.nextElementSibling.classList.contains('social-links')
      ).toBe(true);

      const instagramLink = screen.getByRole('link', { name: 'Instagram' });
      expect(instagramLink.getAttribute('href')).toBe(
        'https://www.instagram.com/byirene'
      );
      expect(instagramLink.getAttribute('aria-label')).toBe('Instagram');
      expect(instagramLink.querySelector('span')).toBeNull();
      expect(
        screen.getByRole('link', { name: 'LinkedIn' }).getAttribute('href')
      ).toBe('https://linkedin.com/in/irene-milanez');
      expect(
        screen.getByRole('link', { name: 'GitHub' }).getAttribute('href')
      ).toBe('https://github.com/irene');

      await fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));

      expect(writeText).toHaveBeenCalledWith('irene@example.com');
      expect(screen.getByRole('status').textContent).toBe(
        'Email copied to clipboard.'
      );
    } finally {
      if (originalClipboard) {
        Object.defineProperty(navigator, 'clipboard', originalClipboard);
      } else {
        delete navigator.clipboard;
      }
    }
  });

  it('explains how to copy the email when clipboard access fails', async () => {
    const originalClipboard = Object.getOwnPropertyDescriptor(
      navigator,
      'clipboard'
    );
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('Unavailable')) },
    });

    try {
      render(ContactSection, { props: { email: 'irene@example.com' } });

      await fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));

      expect(screen.getByRole('status').textContent).toContain(
        'Select the address above'
      );
    } finally {
      if (originalClipboard) {
        Object.defineProperty(navigator, 'clipboard', originalClipboard);
      } else {
        delete navigator.clipboard;
      }
    }
  });
});

describe('Profile', () => {
  it('renders the name as a heading', () => {
    render(Profile, { props: { name: 'Max Eastman' } });
    expect(screen.getByRole('heading', { name: 'Max Eastman' })).toBeTruthy();
  });

  it('renders links to the About and Articles pages', () => {
    render(Profile, { props: { name: 'Max Eastman' } });

    expect(
      screen.getByRole('link', { name: 'ABOUT ME' }).getAttribute('href')
    ).toBe('/about');
    expect(
      screen.getByRole('link', { name: 'MY WORK' }).getAttribute('href')
    ).toBe('/articles');
  });

  it('renders the tagline when provided', () => {
    render(Profile, {
      props: { name: 'Max Eastman', tagline: 'Editor of The Masses' },
    });
    expect(screen.getByText('Editor of The Masses')).toBeTruthy();
  });

  it('does not render a tagline element when omitted', () => {
    const { container } = render(Profile, { props: { name: 'Max Eastman' } });
    expect(container.querySelector('.tagline')).toBeNull();
  });

  it('renders an email link when provided', () => {
    render(Profile, {
      props: { name: 'Max Eastman', email: 'max@example.com' },
    });
    const link = screen.getByRole('link', { name: /email/i });
    expect(link.getAttribute('href')).toBe('mailto:max@example.com');
  });

  it('renders a GitHub link when provided', () => {
    render(Profile, {
      props: { name: 'Max Eastman', github: 'maxeastman' },
    });
    const link = screen.getByRole('link', { name: /github/i });
    expect(link.getAttribute('href')).toBe('https://github.com/maxeastman');
  });

  it('renders a LinkedIn link when provided', () => {
    render(Profile, {
      props: { name: 'Max Eastman', linkedin: 'maxeastman' },
    });
    const link = screen.getByRole('link', { name: /linkedin/i });
    expect(link.getAttribute('href')).toBe(
      'https://linkedin.com/in/maxeastman'
    );
  });

  it('does not render contact links when none are provided', () => {
    const { container } = render(Profile, { props: { name: 'Max Eastman' } });
    expect(container.querySelectorAll('.contact li')).toHaveLength(0);
  });

  it('renders a photo with the name as default alt text', () => {
    render(Profile, {
      props: { name: 'Max Eastman', photo: '/photos/max.jpg' },
    });
    expect(screen.getByAltText('Max Eastman')).toBeTruthy();
  });

  it('renders a photo with explicit alt text when provided', () => {
    render(Profile, {
      props: {
        name: 'Max Eastman',
        photo: '/photos/max.jpg',
        photoAlt: 'Max Eastman in 1915',
      },
    });
    expect(screen.getByAltText('Max Eastman in 1915')).toBeTruthy();
  });

  it('keeps external photo URLs unchanged', () => {
    render(Profile, {
      props: {
        name: 'Max Eastman',
        photo: 'https://example.com/max.jpg',
        photoAlt: 'External photo',
      },
    });
    const img = screen.getByAltText('External photo');
    expect(img.getAttribute('src')).toBe('https://example.com/max.jpg');
  });

  it('renders bio bio paragraphs', () => {
    render(Profile, {
      props: {
        name: 'Max Eastman',
        bio: 'Currently editing The Masses.\n\nNext, translating Trotsky.',
      },
    });
    expect(screen.getByText('Currently editing The Masses.')).toBeTruthy();
    expect(screen.getByText('Next, translating Trotsky.')).toBeTruthy();
  });

  it('does not render the bio section when bio is omitted', () => {
    const { container } = render(Profile, { props: { name: 'Max Eastman' } });
    expect(container.querySelector('.now-next')).toBeNull();
  });
});
