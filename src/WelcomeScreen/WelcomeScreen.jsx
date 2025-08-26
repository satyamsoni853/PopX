import React from 'react';

const WelcomeScreen = ({ onNavigate }) => {
  return (
    <div style={{ position: 'relative', height: '100vh', display: 'flex', flexDirection: 'column', padding: '20px', boxSizing: 'border-box' }}>
      
      {/* Container for the coin icons */}
      <div style={{ position: 'absolute', top: '25%', width: '100%', left: '0', display: 'flex', justifyContent: 'center' }}>
        <div 
          style={{ 
            position: 'absolute',
            top: '50px',
            backgroundColor: '#FFC107', 
            color: 'white', 
            fontWeight: 'bold', 
            borderRadius: '50%', 
            width: '30px', 
            height: '30px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            left: '48%', 
            transform: 'translateX(-50%)'
          }}>
          1
        </div>
        <div 
          style={{ 
            position: 'absolute',
            top: '100px',
            backgroundColor: '#FFC107', 
            color: 'white', 
            fontWeight: 'bold', 
            borderRadius: '50%', 
            width: '30px', 
            height: '30px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            left: '52%',
            transform: 'translateX(-50%)'
          }}>
          2
        </div>
      </div>

      {/* Main content at the bottom */}
      <div style={{ marginTop: 'auto' }}>
        <h1 style={{ fontSize: '2em', fontWeight: 'bold', marginBottom: '10px' }}>Welcome to PopX</h1>
        <p style={{ color: '#555', marginBottom: '20px' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <button 
          style={{ width: '100%', padding: '15px', backgroundColor: '#5D3FD3', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', marginBottom: '10px' }}
          onClick={() => onNavigate('createAccount')}
        >
          Create Account
        </button>
        <button 
          style={{ width: '100%', padding: '15px', backgroundColor: '#E0E0E0', color: '#5D3FD3', border: '1px solid #5D3FD3', borderRadius: '8px', cursor: 'pointer' }}
          onClick={() => onNavigate('login')}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;