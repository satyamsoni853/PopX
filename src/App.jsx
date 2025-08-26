import React, { useState } from 'react';
import WelcomeScreen from './WelcomeScreen/WelcomeScreen';
import CreateAccountScreen from './CreateAccountScreen/CreateAccountScreen';
import LoginScreen from './LoginScreen/LoginScreen';
import AccountSettingsScreen from './AccountSettingsScreen/AccountSettingsScreen';

const App = () => {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [userData, setUserData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    companyName: '',
    isAgency: false,
    profileImage: null,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setUserData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleAccountCreation = (newUserData) => {
    setUserData(newUserData);
    setCurrentStep('accountSettings');
  };

  const renderComponent = () => {
    switch (currentStep) {
      case 'welcome':
        return <WelcomeScreen onNavigate={setCurrentStep} />;
      case 'createAccount':
        return <CreateAccountScreen 
          userData={userData} 
          onInputChange={handleInputChange} 
          onAccountCreate={handleAccountCreation} 
        />;
      case 'login':
        return <LoginScreen onNavigate={setCurrentStep} />;
      case 'accountSettings':
        return <AccountSettingsScreen userData={userData} />;
      default:
        return <WelcomeScreen onNavigate={setCurrentStep} />;
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
      {renderComponent()}
    </div>
  );
};

export default App;