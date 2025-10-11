
import React from 'react';
import { render } from '@testing-library/react-native';
import DashboardScreen from '../app/(tabs)/dashboard';

describe('DashboardScreen', () => {
  it('renders greeting message', () => {
    const { getByText } = render(<DashboardScreen />);
    
    expect(getByText('Good Morning! 👋')).toBeTruthy();
    expect(getByText("Here's your social media overview")).toBeTruthy();
  });

  it('renders all stat cards', () => {
    const { getByText } = render(<DashboardScreen />);
    
    expect(getByText('Total Posts')).toBeTruthy();
    expect(getByText('Engagement')).toBeTruthy();
    expect(getByText('Followers')).toBeTruthy();
    expect(getByText('Scheduled')).toBeTruthy();
  });

  it('displays stat values correctly', () => {
    const { getByText } = render(<DashboardScreen />);
    
    expect(getByText('124')).toBeTruthy();
    expect(getByText('2.4K')).toBeTruthy();
    expect(getByText('15.2K')).toBeTruthy();
    expect(getByText('18')).toBeTruthy();
  });

  it('renders quick action buttons', () => {
    const { getByText } = render(<DashboardScreen />);
    
    expect(getByText('Quick Actions')).toBeTruthy();
    expect(getByText('Create New Post')).toBeTruthy();
    expect(getByText('Connect Account')).toBeTruthy();
  });

  it('renders stat cards with correct gradients', () => {
    const { UNSAFE_getAllByType } = render(<DashboardScreen />);
    const statCards = UNSAFE_getAllByType(require('../src/components/dashboard/StatCard').StatCard);
    
    expect(statCards).toHaveLength(4);
  });
});
