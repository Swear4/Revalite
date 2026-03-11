import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Footer from '../components/Footer';

const renderWithRouter = (ui) => render(<BrowserRouter>{ui}</BrowserRouter>);

describe('Footer', () => {
  test('renders brand name', () => {
    renderWithRouter(<Footer />);
    const brandElements = screen.getAllByText("Rêv'alité");
    expect(brandElements.length).toBeGreaterThan(0);
  });

  test('renders navigation links', () => {
    renderWithRouter(<Footer />);
    expect(screen.getByText('Accueil')).toBeInTheDocument();
    expect(screen.getByText('Premium')).toBeInTheDocument();
    expect(screen.getByText('À Propos')).toBeInTheDocument();
  });

  test('renders contact link', () => {
    renderWithRouter(<Footer />);
    const contactLink = screen.getByRole('link', { name: /contacter/i });
    expect(contactLink).toHaveAttribute('href', '/contact');
  });

  test('renders current year in copyright', () => {
    renderWithRouter(<Footer />);
    const currentYear = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(currentYear))).toBeInTheDocument();
  });

  test('renders Pornic mention', () => {
    renderWithRouter(<Footer />);
    expect(screen.getByText(/Pornic/)).toBeInTheDocument();
  });

  test('all internal links have correct href attributes', () => {
    renderWithRouter(<Footer />);
    const links = screen.getAllByRole('link');
    const hrefs = links.map(link => link.getAttribute('href'));
    
    expect(hrefs).toContain('/');
    expect(hrefs).toContain('/premium');
    expect(hrefs).toContain('/about');
    expect(hrefs).toContain('/contact');
  });
});
