import React from 'react';

const LoginScreen = ({ onNavigate }) => {
  const handleLogin = (e) => {
    e.preventDefault();
    // In a real app, you would handle authentication here.
    // For this example, we just navigate to the next screen.
    onNavigate('accountSettings');
  };

  return (
    <div style={{ 
      padding: '40px 25px', 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh', 
     
      boxSizing: 'border-box' 
    }}>
      
      {/* Content */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'start' 
      }}>
        <h2 style={{ 
          fontSize: '32px', 
          fontWeight: 'bold', 
          margin: '0 0 10px 0', 
          color: '#333' 
        }}>
          Signin to your PopX account
        </h2>
        <p style={{ 
          color: '#9E9E9E', 
          fontSize: '16px', 
          margin: '0 0 40px 0', 
          lineHeight: '1.5' 
        }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        
        <form onSubmit={handleLogin}>
          <div style={{ 
            marginBottom: '25px', 
            position: 'relative' 
          }}>
            <label 
              htmlFor="email" 
              style={{ 
                fontSize: '14px', 
                color: '#6A2B8D', 
                position: 'absolute',
                top: '-10px',
                left: '12px',
                backgroundColor: '#fff',
                padding: '0 5px'
              }}>
              Email Address
            </label>
            <input 
              type="email" 
              id="email"
              placeholder="Enter email address" 
              style={{ 
                width: '100%', 
                padding: '16px', 
                borderRadius: '8px', 
                border: '1px solid #ccc', 
                boxSizing: 'border-box' 
              }} 
            />
          </div>
          <div style={{ 
            marginBottom: '40px', 
            position: 'relative' 
          }}>
            <label 
              htmlFor="password"
              style={{ 
                fontSize: '14px', 
                color: '#6A2B8D', 
                position: 'absolute',
                top: '-10px',
                left: '12px',
                backgroundColor: '#fff',
                padding: '0 5px'
              }}>
              Password
            </label>
            <input 
              type="password" 
              id="password"
              placeholder="Enter password" 
              style={{ 
                width: '100%', 
                padding: '16px', 
                borderRadius: '8px', 
                border: '1px solid #ccc', 
                boxSizing: 'border-box' 
              }} 
            />
          </div>
          <button 
            type="submit" 
            style={{ 
              width: '100%', 
              padding: '15px', 
              backgroundColor: '#5D3FD3', 
              color: 'white', 
              fontWeight: 'bold',
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;