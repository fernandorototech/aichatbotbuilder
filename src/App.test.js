// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders aichatbotbuilder title', () => {
    render(<App />);
    const titleElement = screen.getByText(/aichatbotbuilder/i);
    expect(titleElement).toBeInTheDocument();
});
