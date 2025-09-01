import React, { useEffect } from 'react';
import Form from './components/Form';

function App() {
  // Inject global styles for the page from the top-level component.
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
      
      body {
        background-color: #f0f2f5;
        font-family: 'Inter', sans-serif;
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <main>
      <Form />
    </main>
  );
}

export default App;

