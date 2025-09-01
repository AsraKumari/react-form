import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Form from './Form';

// Mock the global fetch function before each test
beforeEach(() => {
    global.fetch = jest.fn();
});

// Clean up mocks after all tests are done
afterEach(() => {
    jest.restoreAllMocks();
});

describe('Form Component', () => {
    
    // Snapshot Test: Ensures the UI doesn't change unexpectedly
    test('renders correctly and matches snapshot', () => {
        const { container } = render(<Form />);
        expect(container).toMatchSnapshot();
    });

    // Test 1: Check if input field renders and user can type in it
    test('allows the user to type into the email field', async () => {
        render(<Form />);
        const emailInput = screen.getByPlaceholderText(/your.email@example.com/i);
        await userEvent.type(emailInput, 'test@example.com');
        expect(emailInput).toHaveValue('test@example.com');
    });

    // Test 2: Show validation error if email is not provided
    test('shows a validation error if the email field is empty on submit', async () => {
        render(<Form />);
        const submitButton = screen.getByRole('button', { name: /submit/i });
        await userEvent.click(submitButton);

        // Check for the error message
        const errorMessage = await screen.findByText('Email is required');
        expect(errorMessage).toBeInTheDocument();
    });

    // Test 3: Show validation error for invalid email format
    test('shows a validation error for an invalid email format', async () => {
        render(<Form />);
        const emailInput = screen.getByLabelText(/email address/i);
        const submitButton = screen.getByRole('button', { name: /submit/i });

        await userEvent.type(emailInput, 'invalid-email');
        await userEvent.click(submitButton);

        // Check for the format error message
        const errorMessage = await screen.findByText('Invalid email format');
        expect(errorMessage).toBeInTheDocument();
    });

    // Test 4: Successful form submission with a valid email
    test('submits the form successfully with a valid email', async () => {
        // Mock a successful API response
        global.fetch.mockResolvedValue({
            ok: true,
            json: () => Promise.resolve({ message: 'Subscription successful!' }),
        });

        render(<Form />);
        const emailInput = screen.getByLabelText(/email address/i);
        const submitButton = screen.getByRole('button', { name: /submit/i });

        await userEvent.type(emailInput, 'valid@example.com');
        await userEvent.click(submitButton);
        
        // The submit button should be disabled during submission
        expect(submitButton).toBeDisabled();
        expect(screen.getByText(/submitting.../i)).toBeInTheDocument();

        // Wait for the success message to appear
        const successMessage = await screen.findByText('Subscription successful!');
        expect(successMessage).toBeInTheDocument();

        // The input field should be cleared after successful submission
        expect(emailInput).toHaveValue('');
    });

    // Test 5: Handle API error on submission
    test('handles API error during submission', async () => {
        // Mock a failed API response
        global.fetch.mockResolvedValue({
            ok: false,
            json: () => Promise.resolve({}),
        });
        
        render(<Form />);
        const emailInput = screen.getByLabelText(/email address/i);
        const submitButton = screen.getByRole('button', { name: /submit/i });
        
        await userEvent.type(emailInput, 'test@example.com');
        await userEvent.click(submitButton);
        
        // Wait for the API error message to appear
        const errorMessage = await screen.findByRole('alert');
        expect(errorMessage).toHaveTextContent('Something went wrong. Please try again.');
        
        // Ensure submit button is enabled again
        expect(submitButton).not.toBeDisabled();
    });
});
