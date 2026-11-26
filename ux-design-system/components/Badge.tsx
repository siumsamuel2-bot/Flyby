/**
 * Firstweeks Design System — Badge Component
 * Status and category badges
 * Implements design system specifications from figma-file-structure.md
 * React Native + Expo + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { theme } from '@/theme';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'custom';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps {
  /** Badge label */
  label: string;
  /** Badge variant */
  variant?: BadgeVariant;
  /** Badge size */
  size?: BadgeSize;
  /** Custom background color (for custom variant) */
  backgroundColor?: string;
  /** Custom text color */
  textColor?: string;
  /** Custom styles */
  style?: ViewStyle;
  /** Text styles */
  textStyle?: TextStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const SIZE_CONFIG = {
  sm: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    fontSize: 11,
    lineHeight: 14,
    borderRadius: 4,
  },
  md: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    fontSize: 12,
    lineHeight: 16,
    borderRadius: 6,
  },
  lg: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    fontSize: 13,
    lineHeight: 18,
    borderRadius: 8,
  },
};

const VARIANT_COLORS = {
  default: {
    backgroundColor: theme.colors.warm[100],
    color: theme.colors.warm[700],
  },
  success: {
    backgroundColor: theme.colors.semantic.success + '15',
    color: theme.colors.semantic.success,
  },
  warning: {
    backgroundColor: theme.colors.semantic.warning + '15',
    color: theme.colors.semantic.warning,
  },
  error: {
    backgroundColor: theme.colors.semantic.error + '15',
    color: theme.colors.semantic.error,
  },
  info: {
    backgroundColor: theme.colors.semantic.info + '15',
    color: theme.colors.semantic.info,
  },
  custom: {
    backgroundColor: 'transparent',
    color: 'transparent',
  },
};

const STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '500',
    textAlign: 'center',
  },
}

export const Badge = forwardRef<View, BadgeProps>(
  (
    {
      label,
      variant = 'default',
      size = 'md',
      backgroundColor,
      textColor,
      style,
      textStyle,
      testID,
      accessibilityLabel,
    } = {} as BadgeProps,
    ref
  ) => {
    const sizeConfig = SIZE_CONFIG[size];
    const variantColors = variant === 'custom' ? {} : VARIANT_COLORS[variant];
    
    const bgColor = backgroundColor || variantColors.backgroundColor || theme.colors.warm[100];
    const txtColor = textColor || variantColors.color || theme.colors.warm[700];

    return (
      <View
        ref={ref}
        style={[
          STYLES.container,
          {
            backgroundColor: bgColor,
            paddingHorizontal: sizeConfig.paddingHorizontal,
            paddingVertical: sizeConfig.paddingVertical,
            borderRadius: sizeConfig.borderRadius,
          },
          style,
        ]}
        testID={testID}
        accessibilityLabel={accessibilityLabel || label}
        accessibilityRole="label"
      >
        <Text
          style={[
            STYLES.text,
            {
              color: textColor,
              fontSize: sizeConfig.fontSize,
              lineHeight: sizeConfig.lineHeight,
            },
            textStyle,
          ]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </View>
    );
  }
);

Badge.displayName = 'Badge';

const SIZE_CONFIG = {
  sm: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    fontSize: 11,
    lineHeight: 14,
    borderRadius: 4,
  },
  md: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    fontSize: 12,
    lineHeight: 16,
    borderRadius: 6,
  },
  lg: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    fontSize: 13,
    lineHeight: 18,
    borderRadius: 8,
  },
};

const VARIANT_COLORS = {
  default: {
    backgroundColor: '#fdf6ee', // warm-100
    color: '#6b4831', // warm-700
  },
  success: {
    backgroundColor: '#10b981', // success-500 with 15% opacity
    color: '#10b981',
  },
  warning: {
    backgroundColor: '#f59e0b', // warning-500 with 15% opacity
    color: '#f59e0b',
  },
  error: {
    backgroundColor: '#ef4444', // error-500 with 15% opacity
    color: '#ef4444',
  },
  info: {
    backgroundColor: '#0ea5e9', // info-500 with 15% opacity
    color: '#0ea5e9',
  },
  custom: {
    backgroundColor: 'transparent',
    color: 'transparent',
  },
};

const STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '500',
    textAlign: 'center',
  },
}

export default Badge;