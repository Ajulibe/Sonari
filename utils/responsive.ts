import { Dimensions, PixelRatio } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

/**
 * Responsive utility functions for React Native sizing
 * 
 * Use these functions when you need components to adapt to different screen sizes.
 * For fixed sizes that should remain consistent across devices, use raw values instead.
 */

/**
 * Get responsive width based on screen width percentage
 * 
 * ✅ BEST FOR:
 * - Component widths (buttons, cards, containers)
 * - Margins and padding that should scale with screen
 * - Layout proportions that need to adapt
 * 
 * ❌ NOT FOR:
 * - Touch targets (use minimum 44px for accessibility)
 * - Border radius (use fixed values like 8, 12, 16)
 * - Font sizes (use fixed values or scale factors)
 * - Shadows and borders (use fixed values)
 * 
 * @param percentage - Percentage of screen width (0-100)
 * @param min - Minimum width in pixels (optional)
 * @param max - Maximum width in pixels (optional)
 * @returns Responsive width in pixels
 * 
 * @example
 * // Button that's 80% of screen width, minimum 200px
 * const buttonWidth = wp(80, 200);
 * 
 * // Container that's 90% of screen width
 * const containerWidth = wp(90);
 */
export const wp = (percentage: number, min?: number, max?: number): number => {
  const value = (screenWidth * percentage) / 100;
  
  if (min && value < min) return min;
  if (max && value > max) return max;
  
  return value;
};

/**
 * Get responsive height based on screen height percentage
 * 
 * ✅ BEST FOR:
 * - Component heights (modals, sections, containers)
 * - Spacing that should scale with screen height
 * - Layout proportions that need to adapt
 * 
 * ❌ NOT FOR:
 * - Touch targets (use minimum 44px for accessibility)
 * - Icon sizes (use fixed values like 24, 32, 48)
 * - Border thickness (use fixed values like 1, 2)
 * - Shadow offsets (use fixed values)
 * 
 * @param percentage - Percentage of screen height (0-100)
 * @param min - Minimum height in pixels (optional)
 * @param max - Maximum height in pixels (optional)
 * @returns Responsive height in pixels
 * 
 * @example
 * // Modal that's 70% of screen height, maximum 600px
 * const modalHeight = hp(70, undefined, 600);
 * 
 * // Section that's 50% of screen height
 * const sectionHeight = hp(50);
 */
export const hp = (percentage: number, min?: number, max?: number): number => {
  const value = (screenHeight * percentage) / 100;
  
  if (min && value < min) return min;
  if (max && value > max) return max;
  
  return value;
};

/**
 * Get responsive size based on screen width (for square elements)
 * 
 * ✅ BEST FOR:
 * - Avatar sizes
 * - Icon containers
 * - Square cards or tiles
 * - Profile pictures
 * 
 * ❌ NOT FOR:
 * - Touch targets (use minimum 44px for accessibility)
 * - Border radius (use fixed values)
 * - Shadows (use fixed values)
 * 
 * @param percentage - Percentage of screen width (0-100)
 * @param min - Minimum size in pixels (optional)
 * @param max - Maximum size in pixels (optional)
 * @returns Responsive size in pixels
 * 
 * @example
 * // Avatar that's 15% of screen width, minimum 60px
 * const avatarSize = rs(15, 60);
 */
export const rs = (percentage: number, min?: number, max?: number): number => {
  return wp(percentage, min, max);
};

/**
 * Get responsive padding/margin based on screen width
 * 
 * ✅ BEST FOR:
 * - Container padding and margins
 * - Spacing between elements
 * - Layout gutters
 * - Section margins
 * 
 * ❌ NOT FOR:
 * - Touch target spacing (use fixed values like 8, 16)
 * - Border spacing (use fixed values)
 * - Shadow offsets (use fixed values)
 * 
 * @param percentage - Percentage of screen width (0-100)
 * @param min - Minimum spacing in pixels (optional)
 * @param max - Maximum spacing in pixels (optional)
 * @returns Responsive spacing in pixels
 * 
 * @example
 * // Container padding that's 5% of screen width, minimum 16px
 * const padding = rp(5, 16);
 */
export const rp = (percentage: number, min?: number, max?: number): number => {
  return wp(percentage, min, max);
};

/**
 * Get responsive font size based on screen width
 * 
 * ✅ BEST FOR:
 * - Headings and titles
 * - Body text that should scale
 * - Large text elements
 * 
 * ❌ NOT FOR:
 * - Small text (use fixed values like 12, 14, 16)
 * - Caption text (use fixed values)
 * - Button text (use fixed values)
 * 
 * @param baseSize - Base font size in pixels
 * @param min - Minimum font size (optional)
 * @param max - Maximum font size (optional)
 * @returns Responsive font size in pixels
 * 
 * @example
 * // Heading that scales with screen, minimum 24px, maximum 48px
 * const headingSize = rf(32, 24, 48);
 */
export const rf = (baseSize: number, min?: number, max?: number): number => {
  const scale = screenWidth / 375; // Base scale on iPhone SE width
  const value = baseSize * scale;
  
  if (min && value < min) return min;
  if (max && value > max) return max;
  
  return value;
};

/**
 * Check if device is a tablet based on screen width
 * 
 * ✅ BEST FOR:
 * - Layout decisions
 * - Component sizing logic
 * - Navigation patterns
 * 
 * @returns True if device is tablet-sized
 * 
 * @example
 * if (isTablet()) {
 *   // Use tablet-specific layout
 *   return <TabletLayout />;
 * }
 */
export const isTablet = (): boolean => {
  return screenWidth >= 768;
};

/**
 * Check if device is small (iPhone SE, etc.)
 * 
 * ✅ BEST FOR:
 * - Compact layouts
 * - Reduced spacing
 * - Smaller component sizes
 * 
 * @returns True if device has small screen
 * 
 * @example
 * if (isSmallDevice()) {
 *   // Use compact spacing
 *   const spacing = rp(3, 8); // 3% of width, minimum 8px
 * }
 */
export const isSmallDevice = (): boolean => {
  return screenWidth <= 375;
};

/**
 * Get device pixel density for high-DPI considerations
 * 
 * ✅ BEST FOR:
 * - Image scaling decisions
 * - High-DPI asset loading
 * - Quality adjustments
 * 
 * @returns Pixel density ratio
 * 
 * @example
 * if (getPixelDensity() >= 3) {
 *   // Load high-DPI images
 * }
 */
export const getPixelDensity = (): number => {
  return PixelRatio.get();
};

/**
 * Convert pixels to device-independent pixels
 * 
 * ✅ BEST FOR:
 * - Consistent sizing across devices
 * - Design system tokens
 * - Platform-agnostic measurements
 * 
 * @param pixels - Pixels to convert
 * @returns Device-independent pixels
 * 
 * @example
 * const buttonHeight = normalize(44); // Consistent across devices
 */
export const normalize = (pixels: number): number => {
  return PixelRatio.roundToNearestPixel(pixels);
};

/**
 * Get screen dimensions object for complex calculations
 * 
 * ✅ BEST FOR:
 * - Complex layout logic
 * - Multiple dimension calculations
 * - When you need both width and height
 * 
 * @returns Object with width, height, and scale
 * 
 * @example
 * const { width, height, scale } = getScreenDimensions();
 * const aspectRatio = width / height;
 */
export const getScreenDimensions = () => {
  return {
    width: screenWidth,
    height: screenHeight,
    scale: PixelRatio.get(),
    isTablet: screenWidth >= 768,
    isSmallDevice: screenWidth <= 375,
  };
};

/**
 * WHEN TO USE RAW VALUES INSTEAD:
 * 
 * ✅ Use raw values for:
 * - Touch targets: 44, 48, 56 (accessibility requirements)
 * - Border radius: 4, 8, 12, 16, 24 (consistent design)
 * - Shadows: 2, 4, 8, 16 (visual consistency)
 * - Font sizes: 12, 14, 16, 18, 24, 32 (typography scale)
 * - Border thickness: 1, 2, 3 (visual consistency)
 * - Icon sizes: 16, 24, 32, 48 (standard sizes)
 * - Spacing: 4, 8, 12, 16, 24, 32 (design system)
 * 
 * ❌ Don't use raw values for:
 * - Component widths/heights that should adapt
 * - Margins/padding that should scale with screen
 * - Layout proportions that need to be responsive
 * - Container sizes that should fill available space
 */
