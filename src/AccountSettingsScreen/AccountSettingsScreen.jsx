import React from 'react';

const AccountSettingsScreen = ({ userData }) => {
  return (
    <div style={{
      padding: '25px',
      // backgroundColor: '#f9f9f9',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
        padding: '20px 25px',
      }}>
        <h2 style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: '#333',
          marginBottom: '20px'
        }}>
          Account Settings
        </h2>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          paddingBottom: '20px',
          borderBottom: '1px solid #eee'
        }}>
          <div style={{ position: 'relative' }}>
            <img 
              src={userData.profileImage || "https://via.placeholder.com/60"} 
              alt="Profile" 
              style={{
                borderRadius: '50%',
                width: '60px',
                height: '60px',
                objectFit: 'cover'
              }} 
            />
            <div style={{
              position: 'absolute',
              bottom: '0',
              right: '0',
              backgroundColor: '#5D3FD3',
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              border: '2px solid #fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ color: 'white', fontSize: '10px' }}>&#x270E;</span>
            </div>
          </div>
          <div>
            <p style={{ margin: '0', fontWeight: 'bold', fontSize: '16px', color: '#333' }}>
              {userData.fullName || 'Marry Doe'}
            </p>
            <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>
              {userData.email || 'Marry@Gmail.Com'}
            </p>
          </div>
        </div>
        <p style={{
          margin: '20px 0',
          fontSize: '14px',
          lineHeight: '1.6',
          color: '#888'
        }}>
          Lorem ipsum dolor sit amet, consectetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
      <div style={{ borderBottom: '2px dashed #ddd', margin: '40px 0' }}></div>
    </div>
  );
};

export default AccountSettingsScreen;