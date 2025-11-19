import React, { useState } from 'react';

const NameForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: ''
  });
  const [errors, setErrors] = useState({
    firstName: '',
    lastName: ''
  });
  const [fullName, setFullName] = useState('');

  // Inline CSS Styles - Screenshot jaisa
  const containerStyle = {
    backgroundColor: 'white',
    padding: '20px',
    width: '100%',
    maxWidth: '400px',
    margin: '0 auto'
  };

  const titleStyle = {
    color: '#333',
    textAlign: 'center',
    marginBottom: '20px',
    fontWeight: 'bold',
    fontSize: '20px'
  };

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  };

  const formGroupStyle = {
    display: 'flex',
    flexDirection: 'column'
  };

  const labelStyle = {
    fontWeight: '500',
    color: '#333',
    fontSize: '16px',
    marginBottom: '5px'
  };

  const inputStyle = {
    padding: '8px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '16px',
    width: '100%'
  };

  const errorInputStyle = {
    ...inputStyle,
    border: '2px solid #333'
  };

  const errorMessageStyle = {
    color: '#333',
    fontSize: '14px',
    marginTop: '3px'
  };

  const buttonStyle = {
    backgroundColor: '#f0f0f0',
    color: '#333',
    border: '1px solid #ccc',
    borderRadius: '4px',
    padding: '8px 16px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '10px',
    width: '100px'
  };

  const disabledButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#f5f5f5',
    color: '#999',
    cursor: 'not-allowed'
  };

  const fullNameDisplayStyle = {
    marginTop: '20px',
    padding: '10px',
    backgroundColor: '#f9f9f9',
    borderRadius: '4px',
    textAlign: 'center',
    fontSize: '16px',
    color: '#333'
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (value.trim() && errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!value.trim()) {
      setErrors(prev => ({
        ...prev,
        [name]: 'Please fill out this field.'
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      firstName: '',
      lastName: ''
    };
    let isValid = true;

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Please fill out this field.';
      isValid = false;
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Please fill out this field.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setFullName(`${formData.firstName} ${formData.lastName}`);
    }
  };

  const isFormValid = formData.firstName.trim() && formData.lastName.trim();

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Full Name Display</h1>
      
      <form onSubmit={handleSubmit} style={formStyle}>
        <div style={formGroupStyle}>
          <label htmlFor="firstName" style={labelStyle}>
            First Name:
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            onBlur={handleBlur}
            style={errors.firstName ? errorInputStyle : inputStyle}
          />
          {errors.firstName && (
            <div style={errorMessageStyle}>{errors.firstName}</div>
          )}
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="lastName" style={labelStyle}>
            Last Name:
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            onBlur={handleBlur}
            style={errors.lastName ? errorInputStyle : inputStyle}
          />
          {errors.lastName && (
            <div style={errorMessageStyle}>{errors.lastName}</div>
          )}
        </div>

        <button 
          type="submit" 
          style={isFormValid ? buttonStyle : disabledButtonStyle}
          data-testid="submit-button"
        >
          Submit
        </button>
      </form>

      {fullName && (
        <div 
          style={fullNameDisplayStyle} 
          data-testid="full-name-display"
          id="fullName" 
        >
          <strong>Full Name: {fullName}</strong>
        </div>
      )}
    </div>
  );
};

export default NameForm;