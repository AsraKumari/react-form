// Import necessary functions from the testing library
import { render, screen } from '@testing-library/react';
// Import the App component that we want to test
import App from './App';

// Define a single test case with a descriptive name.
// This is the ONLY test that should be in this file.
test('renders the main heading', () => {
  // Step 1: Render the App component into a virtual DOM
  render(<App />);
  
  // Step 2: Find an element by its text content. 
  // We are looking for the h1 element containing "React Form Testing Example".
  // The 'i' makes the search case-insensitive.
  const headingElement = screen.getByText(/React Form Testing Example/i);
  
  // Step 3: Assert that the element was successfully found in the document.
  // If the element is not found, this test will fail.
  expect(headingElement).toBeInTheDocument();
});

