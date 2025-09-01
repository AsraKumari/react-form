import React, { useState, useEffect } from 'react';

// A mock API call function that simulates a network request
const mockApiCall = (email) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'fail@example.com') {
        reject({ message: 'This email is already subscribed.' });
      } else {
        resolve({ message: `Thank you for subscribing, ${email}!` });
      }
    }, 1000); // 1-second delay
  });
};

const Form = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Injecting styles into the document head for a better look
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
      
      body {
        background-color: #f0f2f5;
        font-family: 'Inter', sans-serif;
      }

      .form-container {
        background: #ffffff;
        padding: 40px;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;
        max-width: 400px;
        margin: 40px auto;
      }

      .form-title {
        text-align: center;
        margin-bottom: 25px;
        font-size: 1.8rem;
        font-weight: 600;
        color: #333;
      }
      
      .form-group {
          margin-bottom: 20px;
      }

      .form-label {
        display: block;
        margin-bottom: 8px;
        font-weight: 500;
        color: #555;
      }

      .form-input {
        width: 100%;
        padding: 12px;
        box-sizing: border-box;
        border-radius: 8px;
        border: 1px solid #ccc;
        transition: border-color 0.3s ease, box-shadow 0.3s ease;
        font-size: 1rem;
      }

      .form-input:focus {
        outline: none;
        border-color: #007bff;
        box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.2);
      }

      .form-button {
        width: 100%;
        padding: 12px;
        background: linear-gradient(90deg, #007bff, #0056b3);
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: 1rem;
        font-weight: 600;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }

      .form-button:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
      }

      .form-button:disabled {
        background: #aab8c2;
        cursor: not-allowed;
      }
      
      .form-message {
          font-size: 14px;
          text-align: center;
          margin-top: -10px;
          margin-bottom: 15px;
          min-height: 20px; /* Prevents layout shift */
      }
      
      .form-message.error { color: #d93025; }
      .form-message.success { color: #1a73e8; }
    `;
    document.head.appendChild(style);
    
    // Cleanup function to remove the style when the component unmounts
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const validateEmail = (email) => {
    if (!email) return 'Email is required';
    if (!/\S+@\S+\.\S+/.test(email)) return 'Email is not in a valid format';
    return null;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);

    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await mockApiCall(email);
      setSuccessMessage(response.message);
      setEmail('');
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Subscribe to Newsletter</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="email" className="form-label">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@example.com"
            className="form-input"
          />
        </div>

        <div className="form-message">
            {error && <p className="form-message error">{error}</p>}
            {successMessage && <p className="form-message success">{successMessage}</p>}
        </div>

        <button type="submit" disabled={isSubmitting} className="form-button">
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};

export default Form;

