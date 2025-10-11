# Overview

This is a React Native mobile application built with Expo, featuring a modern onboarding/landing screen with gradient effects and smooth animations. The project uses file-based routing via Expo Router and supports iOS, Android, and web platforms. The application implements a "Build Brilliance" onboarding screen with decorative blur effects and gradient styling based on a Figma design specification.

## Recent Changes (October 11, 2025)

- Implemented landing/onboarding screen with "Build Brilliance" design from Figma specifications
- Converted web-based React design (CSS modules) to React Native native components
- Added SafeAreaView for proper device notch/status bar handling
- Integrated LinearGradient for purple gradient backgrounds (#8B78FF to #5451D6)
- Created pagination indicator using SVG with gradient fills
- Set up Expo workflow to run on port 5000 with web support
- Updated Expo packages to v54.0.13 for compatibility

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework Choice: React Native with Expo**
- **Problem**: Need to build a cross-platform mobile application that works on iOS, Android, and web
- **Solution**: Expo framework (v54) with React Native (v0.81.4)
- **Rationale**: Expo provides a unified development experience with pre-configured tooling, eliminating complex native setup while maintaining ability to run on multiple platforms
- **Pros**: Faster development, built-in tooling, easy deployment, web support via react-native-web
- **Cons**: Some limitations with native modules (though mitigated with Expo's extensive plugin ecosystem)

**Navigation: File-Based Routing**
- **Problem**: Need intuitive navigation structure for mobile app
- **Solution**: Expo Router (v6) with file-based routing system
- **Rationale**: Routing based on file structure (`app/` directory) provides clear organization and type-safe routes
- **Features**: TypedRoutes enabled for compile-time route validation, Stack navigation as base layout

**UI Component Strategy: Custom Components with Native Elements**
- **Problem**: Need polished, design-specific UI matching Figma specifications
- **Solution**: Custom React Native components with gradient effects and SVG graphics
- **Key Libraries**:
  - `expo-linear-gradient`: Gradient backgrounds and buttons
  - `react-native-svg`: Vector graphics and decorative elements
  - `@expo/vector-icons`: Icon support
  - `expo-blur`: Blur effects for decorative elements
- **Rationale**: Combination provides pixel-perfect implementation of design mockups while maintaining native performance

## Design System Implementation

**Visual Effects Architecture**
- **Problem**: Implement complex visual effects (blurs, gradients) from Figma design
- **Solution**: Layered approach with absolute positioning and multiple gradient/blur components
- **Implementation**: 
  - Background gradients using LinearGradient component
  - Decorative blur circles positioned absolutely
  - SVG for pagination dots with gradient fills
- **Rationale**: Achieves design fidelity while maintaining React Native performance constraints

**Responsive Design**
- **Solution**: Dimensions API for dynamic sizing
- **Implementation**: Uses `Dimensions.get('window')` for viewport-aware layouts
- **Rationale**: Ensures consistent appearance across different device sizes

## Animation & Interaction

**Animation Libraries**
- **Dependencies**: 
  - `react-native-reanimated` (v4.1.1): High-performance animations
  - `react-native-gesture-handler` (v2.28): Touch gesture handling
  - `expo-haptics`: Tactile feedback
- **Rationale**: Reanimated provides 60fps animations by running on UI thread, essential for smooth mobile experience

## Platform Support

**Multi-Platform Strategy**
- **iOS**: Native support with tablet optimization enabled
- **Android**: Edge-to-edge display, adaptive icons
- **Web**: Metro bundler with static output
- **Rationale**: Single codebase with platform-specific optimizations where needed

**Configuration Approach**
- **File**: app.json contains all Expo configuration
- **Features**:
  - Adaptive icons for Android
  - Custom splash screen with branding
  - URL scheme support for deep linking
  - New Architecture enabled for React Native performance improvements

## Development Tools

**Type Safety: TypeScript**
- **Configuration**: Strict mode enabled with path aliases (`@/*`)
- **Rationale**: Catch errors at compile time, better IDE support, self-documenting code

**Code Quality**
- **Linting**: ESLint with expo configuration
- **Testing**: Jest with jest-expo preset configured
- **Rationale**: Maintain code quality and enable test-driven development

# External Dependencies

## Core Framework Dependencies

- **expo** (v54.0.13): Core framework providing native module access and build tooling
- **react** (v19.1.0) / **react-native** (v0.81.4): Base framework for mobile development
- **react-dom** (v19.1.0): Enables web platform support
- **react-native-web** (v0.21.0): Web compatibility layer for React Native components

## Navigation & Routing

- **expo-router** (v6.0.12): File-based routing system for app navigation
- **@react-navigation/native** (v7.1.6): Navigation primitives
- **@react-navigation/bottom-tabs** (v7.3.10): Tab navigation component
- **react-native-screens** (v4.16.0): Native screen optimization
- **react-native-safe-area-context** (v5.6.0): Safe area handling for notched devices

## UI & Visual Libraries

- **expo-linear-gradient** (v15.0.7): Gradient effects for backgrounds and buttons
- **react-native-svg** (v15.12.1): SVG rendering for vector graphics
- **expo-blur** (v15.0.7): Blur effects for decorative elements
- **@expo/vector-icons** (v15.0.2): Icon library
- **expo-symbols** (v1.0.7): SF Symbols for iOS
- **expo-image** (v3.0.9): Optimized image component

## Animation & Interaction

- **react-native-reanimated** (v4.1.1): High-performance animations running on UI thread
- **react-native-gesture-handler** (v2.28.0): Advanced gesture recognition
- **react-native-worklets** (v0.5.1): JavaScript worklets for animation
- **expo-haptics** (v15.0.7): Haptic feedback for touch interactions

## System Integration

- **expo-splash-screen** (v31.0.10): Splash screen management
- **expo-status-bar** (v3.0.8): Status bar styling
- **expo-system-ui** (v6.0.7): System UI configuration
- **expo-constants** (v18.0.9): App constants and environment variables
- **expo-linking** (v8.0.8): Deep linking support
- **expo-web-browser** (v15.0.8): In-app browser functionality

## Additional Utilities

- **expo-font** (v14.0.8): Custom font loading
- **react-native-webview** (v13.15.0): WebView component for embedded web content

## Development Dependencies

- **TypeScript** (v5.9.2): Type checking and enhanced IDE support
- **ESLint** (v9.25.0) with **eslint-config-expo**: Code linting and style enforcement
- **Jest** (v29.2.1) with **jest-expo**: Testing framework
- **@babel/core** (v7.25.2): JavaScript transpilation

## Build & Deployment

- **@expo/metro-runtime** (v6.1.2): Metro bundler runtime for Expo
- Metro bundler configured for web with static output generation
- EAS CLI integration for cloud builds (configured in .config)