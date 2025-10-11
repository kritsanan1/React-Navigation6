
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import LoginScreen from '../app/(auth)/login';

describe('LoginScreen', () => {
  it('renders correctly', () => {
    const { getByText, getByPlaceholderText } = render(<LoginScreen />);
    
    expect(getByText('Welcome Back')).toBeTruthy();
    expect(getByPlaceholderText('Enter your email')).toBeTruthy();
    expect(getByPlaceholderText('Enter your password')).toBeTruthy();
  });

  it('toggles between login and signup mode', () => {
    const { getByText, queryByText } = render(<LoginScreen />);
    
    const toggleButton = getByText('Sign Up');
    fireEvent.press(toggleButton);
    
    expect(queryByText('Create Account')).toBeTruthy();
    expect(queryByText('Join us to manage your social media')).toBeTruthy();
  });

  it('updates email input', () => {
    const { getByPlaceholderText } = render(<LoginScreen />);
    
    const emailInput = getByPlaceholderText('Enter your email');
    fireEvent.changeText(emailInput, 'test@example.com');
    
    expect(emailInput.props.value).toBe('test@example.com');
  });

  it('updates password input', () => {
    const { getByPlaceholderText } = render(<LoginScreen />);
    
    const passwordInput = getByPlaceholderText('Enter your password');
    fireEvent.changeText(passwordInput, 'password123');
    
    expect(passwordInput.props.value).toBe('password123');
  });

  it('shows validation errors for invalid input', () => {
    const { getByText, getByPlaceholderText } = render(<LoginScreen />);
    
    const emailInput = getByPlaceholderText('Enter your email');
    const passwordInput = getByPlaceholderText('Enter your password');
    
    fireEvent.changeText(emailInput, 'invalid-email');
    fireEvent.changeText(passwordInput, '123');
    
    const signInButton = getByText('Sign In');
    fireEvent.press(signInButton);
    
    expect(getByText('Invalid email format')).toBeTruthy();
    expect(getByText('Password must be at least 6 characters')).toBeTruthy();
  });
});
