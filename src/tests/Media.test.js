import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import Image from '$lib/components/Media/Image.svelte';
import PhotoGallery from '$lib/components/Media/PhotoGallery.svelte';

describe('Image', () => {
  it('renders an image with alt text', () => {
    render(Image, { props: { src: '/photo.jpg', alt: 'A test photo' } });
    const img = screen.getByAltText('A test photo');
    expect(img).toBeTruthy();
    expect(img.getAttribute('loading')).toBe('lazy');
  });

  it('renders a caption when provided', () => {
    render(Image, {
      props: {
        src: '/photo.jpg',
        alt: 'A photo',
        caption: 'Downtown Manhattan',
      },
    });
    expect(screen.getByText('Downtown Manhattan')).toBeTruthy();
  });

  it('renders a credit when provided', () => {
    render(Image, {
      props: {
        src: '/photo.jpg',
        alt: 'A photo',
        credit: 'Photo by Jane Doe',
      },
    });
    expect(screen.getByText('Photo by Jane Doe')).toBeTruthy();
  });

  it('does not render figcaption when no caption or credit', () => {
    const { container } = render(Image, {
      props: { src: '/photo.jpg', alt: 'A photo' },
    });
    expect(container.querySelector('figcaption')).toBeNull();
  });

  it('keeps external URLs unchanged', () => {
    render(Image, {
      props: { src: 'https://example.com/photo.jpg', alt: 'External' },
    });
    const img = screen.getByAltText('External');
    expect(img.getAttribute('src')).toBe('https://example.com/photo.jpg');
  });

  it('resolves local paths through asset()', () => {
    render(Image, {
      props: { src: '/images/local.jpg', alt: 'Local' },
    });
    const img = screen.getByAltText('Local');
    // Our mock returns the path unchanged
    expect(img.getAttribute('src')).toBe('/images/local.jpg');
  });
});

describe('PhotoGallery', () => {
  it('renders a gallery title and responsive photo grid', () => {
    const { container } = render(PhotoGallery, {
      props: {
        title: 'Food Reporting',
        photos: [
          { src: '/one.jpg', alt: 'First photo', caption: 'First caption' },
          { src: '/two.jpg', alt: 'Second photo', caption: 'Second caption' },
        ],
      },
    });

    expect(
      screen.getByRole('heading', { name: 'Food Reporting' })
    ).toBeTruthy();
    expect(
      container.querySelectorAll('.gallery-grid .image-figure')
    ).toHaveLength(2);
  });

  it('renders description, captions, and credits', () => {
    render(PhotoGallery, {
      props: {
        title: 'New York',
        description: 'Scenes from several reporting assignments.',
        photos: [
          {
            src: '/one.jpg',
            alt: 'Street scene',
            caption: 'A street market',
            credit: 'Photo by Irene Adeline Milanez',
          },
        ],
      },
    });

    expect(
      screen.getByText('Scenes from several reporting assignments.')
    ).toBeTruthy();
    expect(screen.getByText('A street market')).toBeTruthy();
    expect(screen.getByText('Photo by Irene Adeline Milanez')).toBeTruthy();
  });

  it('does not render entries with blank image paths', () => {
    const { container } = render(PhotoGallery, {
      props: {
        title: 'Coming Soon',
        photos: [
          { src: '', alt: 'Blank photo', caption: 'Not ready yet' },
          { src: '/ready.jpg', alt: 'Ready photo' },
        ],
      },
    });

    expect(container.querySelectorAll('.image-figure')).toHaveLength(1);
  });
});
