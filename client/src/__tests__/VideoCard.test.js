import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import VideoCard from '../components/VideoCard';

const renderWithRouter = (ui) => render(<BrowserRouter>{ui}</BrowserRouter>);

describe('VideoCard', () => {
  const freeVideo = {
    _id: 'vid1',
    title: 'Introduction à la nutrition',
    description: 'Une vidéo sur les bases de la nutrition et comment manger sainement au quotidien.',
    thumbnailUrl: 'https://example.com/thumb.jpg',
    category: 'nutrition',
    type: 'free',
    views: 42,
    premium: false,
  };

  const premiumVideo = {
    _id: 'vid2',
    title: 'Méditation avancée',
    description: 'Techniques avancées de manifestation pour atteindre vos objectifs.',
    thumbnailUrl: 'https://example.com/thumb2.jpg',
    category: 'manifestation',
    type: 'premium_monthly',
    views: 128,
    premium: true,
  };

  test('renders video title', () => {
    renderWithRouter(<VideoCard video={freeVideo} />);
    expect(screen.getByText('Introduction à la nutrition')).toBeInTheDocument();
  });

  test('renders video description', () => {
    renderWithRouter(<VideoCard video={freeVideo} />);
    expect(screen.getByText(/bases de la nutrition/)).toBeInTheDocument();
  });

  test('renders view count', () => {
    renderWithRouter(<VideoCard video={freeVideo} />);
    expect(screen.getByText('42 vues')).toBeInTheDocument();
  });

  test('renders "Gratuit" badge for free videos', () => {
    renderWithRouter(<VideoCard video={freeVideo} />);
    expect(screen.getByText('Gratuit')).toBeInTheDocument();
  });

  test('renders "Premium" badge for premium videos', () => {
    renderWithRouter(<VideoCard video={premiumVideo} />);
    expect(screen.getByText('Premium')).toBeInTheDocument();
  });

  test('renders PREMIUM overlay for premium videos', () => {
    renderWithRouter(<VideoCard video={premiumVideo} />);
    expect(screen.getByText(/PREMIUM/)).toBeInTheDocument();
  });

  test('renders category badge for nutrition', () => {
    renderWithRouter(<VideoCard video={freeVideo} />);
    expect(screen.getByText(/Nutrition/)).toBeInTheDocument();
  });

  test('renders category badge for manifestation', () => {
    renderWithRouter(<VideoCard video={premiumVideo} />);
    expect(screen.getByText(/Manifestation/)).toBeInTheDocument();
  });

  test('links to correct video detail page', () => {
    renderWithRouter(<VideoCard video={freeVideo} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/video/vid1');
  });

  test('uses id fallback when _id is not available', () => {
    const legacyVideo = { ...freeVideo, _id: undefined, id: 'legacy-id' };
    renderWithRouter(<VideoCard video={legacyVideo} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/video/legacy-id');
  });

  test('renders thumbnail image with correct alt text', () => {
    renderWithRouter(<VideoCard video={freeVideo} />);
    const img = screen.getByAltText('Introduction à la nutrition');
    expect(img).toHaveAttribute('src', 'https://example.com/thumb.jpg');
  });
});
