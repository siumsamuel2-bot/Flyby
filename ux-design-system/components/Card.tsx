/**
 * Firstweeks Design System — Card Component
 * Implements design system specifications from figma-file-structure.md
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity, Text, TextStyle } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  Easing 
} from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';

export type CardVariant = 'default' | 'elevated' | 'inset' | 'alert';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl';

export interface CardProps {
  /** Card variant */
  variant?: CardVariant;
  /** Padding size */
  padding?: CardPadding;
  /** Children content */
  children: React.ReactNode;
  /** Press handler (makes card pressable) */
  onPress?: () => void;
  /** Long press handler */
  onLongPress?: () => void;
  /** Disabled state */
  disabled?: boolean;
  /** Custom styles */
  style?: ViewStyle | ViewStyle[];
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
  /** Accessibility hint */
  accessibilityHint?: string;
}

const PADDING_SIZES = {
  none: 0,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
};

const VARIANT_STYLES = {
  default: {
    backgroundColor: theme.colors.background.surface,
    borderColor: theme.colors.border.default,
    borderWidth: 1,
    shadow: theme.shadows.sm,
  },
  elevated: {
    backgroundColor: theme.colors.background.surface,
    borderColor: 'transparent',
    borderWidth: 0,
    shadow: theme.shadows.md,
  },
  inset: {
    backgroundColor: theme.colors.background.secondary,
    borderColor: theme.colors.border.default,
    borderWidth: 1,
    shadow: theme.shadows.none,
  },
  alert: {
    backgroundColor: theme.colors.semantic.error + '10',
    borderColor: theme.colors.border.error,
    borderWidth: 1,
    shadow: theme.shadows.sm,
  },
};

const STYLES = StyleSheet.create({
  container: {
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
  },
  pressable: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});

export const Card = forwardRef<typeof View, CardProps>(
  (
    {
      variant = 'default',
      padding = 'md',
      children,
      onPress,
      onLongPress,
      disabled = false,
      style,
      testID,
      accessibilityLabel,
      accessibilityHint,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const variantStyles = VARIANT_STYLES[variant];
    const paddingValue = PADDING_SIZES[padding];

    const pressScale = useSharedValue(1);
    const opacity = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => {
      const scale = reduceMotion ? 1 : pressScale.value;
      return {
        transform: [{ scale }],
        opacity: opacity.value,
      };
    }, [reduceMotion, pressScale, opacity]);

    const handlePressIn = () => {
      if (disabled || !onPress) return;
      pressScale.value = withTiming(0.98, { duration: 100, easing: Easing.out(Easing.cubic) });
    };

    const handlePressOut = () => {
      if (disabled || !onPress) return;
      pressScale.value = withSpring(1, { damping: 20, stiffness: 150 });
    };

    const handlePress = () => {
      if (disabled) return;
      onPress?.();
    };

    const handleLongPress = () => {
      if (disabled) return;
      onLongPress?.();
    };

    const containerStyle = {
      borderRadius: theme.radius.lg,
      backgroundColor: variantStyles.backgroundColor,
      borderColor: variantStyles.borderColor,
      borderWidth: variantStyles.borderWidth,
      ...variantStyles.shadow,
      overflow: 'hidden',
    };

    const contentStyle = {
      padding: paddingValue,
    };

    const PressableComponent = onPress ? TouchableOpacity : View;

    return (
      <Animated.View
        ref={ref}
        style={[
          STYLES.container,
          containerStyle,
          { opacity: disabled ? 0.6 : 1 },
          style,
        ]}
        testID={testID}
        accessibilityRole={onPress ? 'button' : 'none'}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled: !!disabled }}
        accessible={!!onPress}
      >
        <Animated.View style={animatedStyle}>
          <PressableComponent
            onPress={onPress}
            onLongPress={onLongPress}
            onPressIn={onPress && !disabled ? () => {
              pressScale.value = 0.98;
            } : undefined
            onPressOut={onPress && !disabled ? () => {
              pressScale.value = withSpring(1, { damping: 20, stiffness: 150 });
            } : undefined
            activeOpacity={1}
            disabled={disabled}
            style={STYLES.pressable}
            accessibilityRole={onPress ? 'button' : 'none'}
            accessibilityLabel={accessibilityLabel}
            accessibilityHint={accessibilityHint}
            accessibilityState={{ disabled: !!disabled }}
            onPress={onPress}
            onLongPress={onLongPress}
          >
            <View style={[STYLES.content, contentStyle]} pointerEvents="none">
              {children}
            </View>
          </PressableComponent>
        </Animated.View>
      </Animated.View>
    );
  }
);

Card.displayName = 'Card';

const STYLES = StyleSheet.create({
  container: {},
  pressable: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});

export default Card;