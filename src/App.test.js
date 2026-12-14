// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders BlockMerkleKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/BlockMerkleKit/i);
    expect(titleElement).toBeInTheDocument();
});
