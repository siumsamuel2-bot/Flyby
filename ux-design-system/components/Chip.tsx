/**
 * Firstweeks Design System — Chip Component
 * Filter and category chips
 * React Native + Expo + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';

export type ChipVariant = 'filter' | 'category' | 'tag' | 'input';
export type ChipSize = 'sm' | 'md' | 'lg';

export interface ChipProps {
  /** Chip label */
  label: string;
  /** Chip variant */
  variant?: 'filter' | 'category' | 'tag' | 'input';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Selected state */
  selected?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Press handler */
  onPress?: () => void;
  /** Close handler (for input chips) */
  onClose?: () => void;
  /** Leading icon */
  leftIcon?: React.ReactNode;
  /** Trailing icon */
  rightIcon?: React.ReactNode;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const SIZE_CONFIG = {
  sm: { height: 28, paddingHorizontal: 10, fontSize: 11, iconSize: 14, gap: 4 },
  md: { height: 32, paddingHorizontal: 12, fontSize: 12, iconSize: 16, gap: 6 },
  lg: { height: 36, paddingHorizontal: 16, fontSize: 14, iconSize: 18, gap: 8 },
};

const VARIANT_CONFIG = {
  filter: {
    selected: { bg: '#eff6ff', border: '#3b82f6', text: '#3b82f6' },
    unselected: { bg: '#fefaf6', border: '#f5ddc0', text: '#6b4831' },
  },
  category: {
    selected: { bg: '#dbeafe', border: '#3b82f6', text: '#3b82f6' },
    unselected: { bg: '#fefaf6', border: '#f5ddc0', text: '#6b4831' },
  },
  tag: {
    selected: { bg: '#fef3c7', border: '#f59e0b', text: '#f59e0b' },
    unselected: { bg: '#fefaf6', border: '#f5ddc0', text: '#6b4831' },
  },
  input: {
    selected: { bg: '#dbeafe', border: '#3b82f6', text: '#3b82f6' },
    unselected: { bg: '#fefaf6', border: '#f5ddc0', text: '#6b4831' },
  },
};

const STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '500',
    textAlign: 'center',
  },
  icon: {
    marginRight: 4,
  },
  closeIcon: {
    marginLeft: 4,
  },
}

export const Chip = forwardRef<TouchableOpacity, ChipProps>(
  (
    {
      label,
      variant = 'filter',
      size = 'md',
      selected = false,
      disabled = false,
      onPress,
      onClose,
      leftIcon,
      rightIcon,
      style,
      testID,
      accessibilityLabel,
    } = {} as ChipProps,
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const sizeConfig = SIZE_CONFIG[size];
    const variantConfig = VARIANT_CONFIG[variant];
    
    const colors = selected ? variantConfig.selected : variantConfig.unselected;
    const isDisabled = disabled || (!onPress && !onClose);
    
    const pressScale = useSharedValue(1);
    const pressOpacity = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: pressScale.value }],
      opacity: pressOpacity.value,
    }), [pressScale, pressOpacity]);

    const handlePressIn = () => {
      if (isDisabled) return;
      pressScale.value = withTiming(0.96, { duration: 50 });
    };

    const handlePressOut = () => {
      pressScale.value = withSpring(1, { damping: 20, stiffness: 150 });
    };

    const handlePress = () => {
      if (isDisabled) return;
      onPress?.();
    };

    const handleClose = (e: any) => {
      e.stopPropagation();
      onClose?.();
    };

    return (
      <TouchableOpacity
        ref={ref}
        style={[
          STYLES.container,
          {
            height: sizeConfig.height,
            paddingHorizontal: sizeConfig.paddingHorizontal,
            backgroundColor: disabled ? '#f5ddc0' : colors.bg,
            borderColor: disabled ? '#f5ddc0' : colors.border,
            opacity: disabled ? 0.6 : 1,
          },
          style,
        ]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        disabled={disabled}
        onLongPress={onPress}
        activeOpacity={1}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel || label}
        accessibilityState={{ selected, disabled }}
        testID={testID}
      >
        <Animated.View style={[STYLES.content, animatedStyle]}>
          {leftIcon && (
            <View style={STYLES.icon}>
              {React.isValidElement(leftIcon)
                ? React.cloneElement(leftIcon as React.ReactElement<any>, { width: sizeConfig.iconSize, height: sizeConfig.iconSize, color: colors.text })
                : leftIcon}
            </View>
          )}
          
          <Text style={[
            STYLES.text,
            { color: colors.text, fontSize: sizeConfig.fontSize },
            textStyle,
          ]}>
            {label}
          </Text>
          
          {onClose && (
            <TouchableOpacity
              onPress={handleClose}
              accessibilityLabel="Remove filter"
              accessibilityRole="button"
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              style={STYLES.closeIcon}
            >
              <Icon name="x" size={sizeConfig.iconSize} color={colors.text} />
            </TouchableOpacity>
          )}
          
          {rightIcon && !onClose && (
            <View style={STYLES.icon}>
              {React.isValidElement(rightIcon)
                ? React.cloneElement(rightIcon as React.ReactElement<any>, { width: sizeConfig.iconSize, height: sizeConfig.iconSize, color: colors.text })
                : rightIcon}
            </View>
          )}
        </Animated.View>
      </TouchableOpacity>
    );
  }
);

Chip.displayName = 'Chip';

const STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '500',
    textAlign: 'center',
  },
  icon: {
    marginRight: 4,
  },
  closeIcon: {
    marginLeft: 4,
  },
}

export default Chip;