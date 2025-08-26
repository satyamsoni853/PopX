import React, { useState } from 'react';

// Reusable component for the input fields with the floating label effect
const FloatingLabelInput = ({ label, type, name, value, onChange, placeholder, isRequired = false }) => {
  return (
    <div style={{ position: 'relative', marginTop: '25px' }}>
      <label
        htmlFor={name}
        style={{
          position: 'absolute',
          top: '-12px',
          left: '10px',
          backgroundColor: '#fff',
          padding: '0 5px',
          fontSize: '14px',
          color: '#888',
        }}
      >
        {label}{isRequired && '*'}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={isRequired}
        style={{
          width: '100%',
          padding: '12px 15px',
          border: '1px solid #ccc',
          borderRadius: '5px',
          fontSize: '16px',
        }}
      />
    </div>
  );
};

const CreateAccountScreen = ({ userData, onInputChange, onAccountCreate }) => {
  const [profileImage, setProfileImage] = useState(null);

  const handleImageChange = (e) => {
    setProfileImage(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const reader = new FileReader();
    reader.onloadend = () => {
      const newUser = {
        ...userData,
        profileImage: reader.result,
      };
      onAccountCreate(newUser);
    };

    if (profileImage) {
      reader.readAsDataURL(profileImage);
    } else {
      const newUser = {
        ...userData,
        profileImage: null,
      };
      onAccountCreate(newUser);
    }
  };

  return (
    <div style={{
      padding: '20px',
      // backgroundColor: '#f5f5f5',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      <div style={{
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        maxWidth: '450px',
        width: '100%',
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '30px' }}>
          Create your PopX account
        </h2>
        <form onSubmit={handleSubmit}>
          <FloatingLabelInput
            label="Full Name"
            type="text"
            name="fullName"
            value={userData.fullName}
            onChange={onInputChange}
            placeholder="Marry Doe"
            isRequired
          />
          <FloatingLabelInput
            label="Phone number"
            type="text"
            name="phone"
            value={userData.phone}
            onChange={onInputChange}
            placeholder="Marry Doe"
            isRequired
          />
          <FloatingLabelInput
            label="Email address"
            type="email"
            name="email"
            value={userData.email}
            onChange={onInputChange}
            placeholder="Marry Doe"
            isRequired
          />
          <FloatingLabelInput
            label="Password"
            type="password"
            name="password"
            value={userData.password}
            onChange={onInputChange}
            placeholder="Marry Doe"
            isRequired
          />
          <FloatingLabelInput
            label="Company name"
            type="text"
            name="companyName"
            value={userData.companyName}
            onChange={onInputChange}
            placeholder="Marry Doe"
          />
            <div style={{ position: 'relative', marginTop: '25px' }}>
                <label
                    htmlFor="profileImage"
                    style={{
                        position: 'absolute',
                        top: '-12px',
                        left: '10px',
                        backgroundColor: '#fff',
                        padding: '0 5px',
                        fontSize: '14px',
                        color: '#888',
                    }}
                >
                    Profile Image
                </label>
                <input
                    type="file"
                    id="profileImage"
                    name="profileImage"
                    onChange={handleImageChange}
                    style={{
                        width: '100%',
                        padding: '12px 15px',
                        border: '1px solid #ccc',
                        borderRadius: '5px',
                        fontSize: '16px',
                    }}
                />
            </div>
          <div style={{ marginTop: '30px' }}>
            <label style={{ fontSize: '16px', color: '#333' }}>
              Are you an Agency?*
            </label>
            <div style={{ display: 'flex', gap: '20px', marginTop: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <input
                  type="radio"
                  id="yes"
                  name="isAgency"
                  checked={userData.isAgency === true}
                  onChange={() => onInputChange({ target: { name: 'isAgency', value: true } })}
                  style={{ marginRight: '5px' }}
                />
                <label htmlFor="yes">Yes</label>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <input
                  type="radio"
                  id="no"
                  name="isAgency"
                  checked={userData.isAgency === false}
                  onChange={() => onInputChange({ target: { name: 'isAgency', value: false } })}
                  style={{ marginRight: '5px' }}
                />
                <label htmlFor="no">No</label>
              </div>
            </div>
          </div>
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#5D3FD3',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              marginTop: '40px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateAccountScreen;

