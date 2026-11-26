/**
 * Firstweeks Design System — Button Component
 * Implements design system specifications from figma-file-structure.md
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { forwardRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ActivityIndicator, 
  StyleSheet, 
  ViewStyle, 
  TextStyle,
  AccessibilityProps 
} from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring,
  Easing 
} from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';

export type ButtonVariant = 'primary' | 'primary-subtle' | 'secondary' | 'outline' | 'ghost' | 'crisis';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ButtonState = 'default' | 'hover' | 'active' | 'focus' | 'disabled' | 'loading';

export interface ButtonProps extends AccessibilityProps {
  /** Button variant — determines color scheme */
  variant?: ButtonVariant;
  /** Button size — determines height, padding, font size */
  size?: ButtonSize;
  /** Button content */
  children: React.ReactNode;
  /** Icon before label */
  leftIcon?: React.ReactNode;
  /** Icon after label */
  rightIcon?: React.ReactNode;
  /** Full width button */
  fullWidth?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Press handler */
  onPress?: () => void;
  /** Long press handler */
  onLongPress?: () => void;
  /** Test ID for testing */
  testID?: string;
  /** Custom styles */
  style?: ViewStyle | ViewStyle[];
}

const SIZE_CONFIG = {
  xs: { height: 32, paddingHorizontal: 8, fontSize: 11, iconSize: 14, gap: 4 },
  sm: { height: 36, paddingHorizontal: 12, fontSize: 13, iconSize: 16, gap: 6 },
  md: { height: 44, paddingHorizontal: 16, fontSize: 16, iconSize: 20, gap: 8 },
  lg: { height: 48, paddingHorizontal: 24, fontSize: 16, iconSize: 24, gap: 8 },
  xl: { height: 56, paddingHorizontal: 32, fontSize: 18, iconSize: 28, gap: 10 },
};

const VARIANT_STYLES = {
  primary: {
    backgroundColor: theme.colors.primary[600],
    borderColor: theme.colors.primary[600],
    borderWidth: 0,
    textColor: theme.colors.text.inverse,
    hoverBg: theme.colors.primary[700],
    activeBg: theme.colors.primary[800],
    focusRing: theme.colors.primary[200],
    disabledOpacity: 0.4,
  },
  'primary-subtle': {
    backgroundColor: theme.colors.primary[50],
    borderColor: theme.colors.primary[200],
    borderWidth: 1,
    textColor: theme.colors.primary[700],
    hoverBg: theme.colors.primary[100],
    activeBg: theme.colors.primary[200],
    focusRing: theme.colors.primary[200],
    disabledOpacity: 0.4,
  },
  secondary: {
    backgroundColor: theme.colors.warm[100],
    borderColor: theme.colors.warm[200],
    borderWidth: 1,
    textColor: theme.colors.text.primary,
    hoverBg: theme.colors.warm[200],
    activeBg: theme.colors.warm[300],
    focusRing: theme.colors.primary[200],
    disabledOpacity: 0.4,
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.primary[600],
    borderWidth: 2,
    textColor: theme.colors.primary[600],
    hoverBg: theme.colors.primary[50],
    activeBg: theme.colors.primary[100],
    focusRing: theme.colors.primary[200],
    disabledOpacity: 0.4,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    borderWidth: 0,
    textColor: theme.colors.primary[600],
    hoverBg: theme.colors.primary[50],
    activeBg: theme.colors.primary[100],
    focusRing: theme.colors.primary[200],
    disabledOpacity: 0.4,
  },
  crisis: {
    backgroundColor: theme.colors.crisis,
    borderColor: theme.colors.crisis,
    borderWidth: 0,
    textColor: theme.colors.text.inverse,
    hoverBg: '#b91c1c', // red-700
    activeBg: '#991b1b', // red-800
    focusRing: theme.colors.semantic.error + '80', // 50% opacity
    disabledOpacity: 0.4,
  },
};

const BUTTON_STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.md,
    minHeight: 44, // Minimum touch target
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginHorizontal: 0, // Handled by gap in content
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
    textAlign: 'center',
    includeFontPadding: false,
  },
  focusRing: {
    position: 'absolute',
    top: -3,
    left: -3,
    right: -3,
    bottom: -3,
    borderRadius: theme.radius.md + 3,
    borderWidth: 3,
  },
});

export const Button = forwardRef<typeof TouchableOpacity, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      children,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled = false,
      loading = false,
      onPress,
      onLongPress,
      testID,
      style,
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole = 'button',
      accessibilityState,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const sizeConfig = SIZE_CONFIG[size];
    const variantStyles = VARIANT_STYLES[variant];
    
    // Animation values
    const pressScale = useSharedValue(1);
    const opacity = useSharedValue(1);
    const focusVisible = useSharedValue(false);

    const containerStyle = useAnimatedStyle(() => {
      const scale = reduceMotion ? 1 : pressScale.value;
      return {
        transform: [{ scale }],
        opacity: opacity.value,
      };
    }, [reduceMotion, pressScale, opacity]);

    const focusRingStyle = useAnimatedStyle(() => {
      return {
        opacity: focusVisible.value ? 1 : 0,
        borderColor: variantStyles.focusRing,
      };
    }, [focusVisible]);

    const handlePressIn = () => {
      if (disabled || loading) return;
      if (!reduceMotion) {
        pressScale.value = withSpring(0.98, { damping: 20, stiffness: 150 });
      }
      opacity.value = withTiming(0.8, { duration: reduceMotion ? 0 : 50 });
    };

    const handlePressOut = () => {
      if (disabled || loading) return;
      if (!reduceMotion) {
        pressScale.value = withSpring(1, { damping: 20, stiffness: 150 });
      }
      opacity.value = withTiming(1, { duration: reduceMotion ? 0 : 100 });
    };

    const handleFocus = () => {
      focusVisible.value = true;
    };

    const handleBlur = () => {
      focusVisible.value = false;
    };

    const handlePress = () => {
      if (disabled || loading) return;
      onPress?.();
    };

    const handleLongPress = () => {
      if (disabled || loading) return;
      onLongPress?.();
    };

    // Determine current visual state
    const isActive = disabled || loading;
    const currentBg = isActive 
      ? (disabled ? `${variantStyles.backgroundColor}AA` : variantStyles.activeBg) // 40% opacity for disabled
      : variantStyles.backgroundColor;
    const currentBorder = isActive ? variantStyles.activeBg : variantStyles.borderColor;

    return (
      <View
        style={[
          BUTTON_STYLES.container,
          {
            height: sizeConfig.height,
            paddingHorizontal: sizeConfig.paddingHorizontal,
            backgroundColor: currentBg,
            borderColor: currentBorder,
            borderWidth: variantStyles.borderWidth,
            width: fullWidth ? '100%' : undefined,
            opacity: isActive ? variantStyles.disabledOpacity : 1,
          },
          style,
        ]}
        ref={ref}
        accessibilityRole={accessibilityRole}
        accessibilityLabel={accessibilityLabel || (typeof children === 'string' ? children : undefined)}
        accessibilityHint={accessibilityHint}
        accessibilityState={{
          disabled: isActive,
          busy: loading,
          ...accessibilityState,
        }}
        accessibilityLiveRegion="polite"
        onFocus={handleFocus}
        onBlur={handleBlur}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        onLongPress={handleLongPress}
        testID={testID}
        {...props}
      >
        {/* Focus ring for keyboard navigation */}
        <Animated.View style={[BUTTON_STYLES.focusRing, focusRingStyle]} pointerEvents="none" />
        
        {/* Button content */}
        <View style={[
          BUTTON_STYLES.content,
          { gap: sizeConfig.gap },
        ]}>
          {/* Left icon */}
          {leftIcon && (
            <View style={[BUTTON_STYLES.icon, { width: sizeConfig.iconSize, height: sizeConfig.iconSize }]}>
              {React.isValidElement(leftIcon) 
                ? React.cloneElement(leftIcon as React.ReactElement<any>, { 
                    width: sizeConfig.iconSize, 
                    height: sizeConfig.iconSize,
                    color: variantStyles.textColor,
                  })
                : leftIcon}
            </View>
          )}
          
          {/* Label or loading spinner */}
          {loading ? (
            <View style={BUTTON_STYLES.loadingContainer}>
              <ActivityIndicator
                size="small"
                color={variantStyles.textColor}
                animating={true}
              />
            </View>
          ) : (
            <Text
              style={[
                BUTTON_STYLES.text,
                {
                  fontSize: sizeConfig.fontSize,
                  color: isActive 
                    ? `${variantStyles.textColor}AA` // 40% opacity for disabled
                    : variantStyles.textColor,
                },
              ]}
              numberOfLines={1}
            >
              {children}
            </Text>
          )}
          
          {/* Right icon */}
          {rightIcon && !loading && (
            <View style={[BUTTON_STYLES.icon, { width: sizeConfig.iconSize, height: sizeConfig.iconSize }]}>
              {React.isValidElement(rightIcon)
                ? React.cloneElement(rightIcon as React.ReactElement<any>, {
                    width: sizeConfig.iconSize,
                    height: sizeConfig.iconSize,
                    color: variantStyles.textColor,
                  })
                : rightIcon}
            </View>
          )}
        </View>
      </View>
    );
  }
);

Button.displayName = 'Button';

export default Button;