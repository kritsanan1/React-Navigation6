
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
    const { getByText } = render(<LoginScreen />);
    
    const toggleButton = getByText('Sign Up');
    fireEvent.press(toggleButton);
    
    expect(getByText('Create Account')).toBeTruthy();
    expect(getByText('Join us to manage your social media')).toBeTruthy();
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

  it('shows loading state when authenticating', async () => {
    const { getByText } = render(<LoginScreen />);
    
    const signInButton = getByText('Sign In');
    fireEvent.press(signInButton);
    
    await waitFor(() => {
      expect(getByText('Loading...')).toBeTruthy();
    });
  });
});
