/**
 * Firstweeks Design System — Checkbox Component
 * Multiple selection or single toggle
 * React Native + Expo + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSpring, Easing } from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';

export interface CheckboxProps {
  /** Checkbox label */
  label: string;
  /** Current checked state */
  checked: boolean;
  /** Change handler */
  onChange: (checked: boolean) => void;
  /** Disabled state */
  disabled?: boolean;
  /** Error state */
  error?: boolean;
  /** Helper text */
  helperText?: string;
  /** Required indicator */
  required?: boolean;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#d4a87a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  checkboxError: {
    borderColor: '#ef4444',
  },
  checkboxDisabled: {
    borderColor: '#f5ddc0',
    backgroundColor: 'transparent',
  },
  checkmark: {
    width: 14,
    height: 14,
  },
  label: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    fontWeight: '400',
    flex: 1,
  },
  labelDisabled: {
    color: '#a6784d',
  },
}

export const Checkbox = ({
  label,
  checked,
  onChange,
  disabled = false,
  error = false,
  helperText,
  required = false,
  style,
  testID,
  accessibilityLabel,
} = {} as CheckboxProps) => {
  const handlePress = () => {
    if (!disabled) {
      onChange(!checked);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={() => !disabled && onChange(!checked)}
      disabled={disabled}
      activeOpacity={0.8}
      accessibilityRole="checkbox"
      accessibilityChecked={checked}
      accessibilityLabel={accessibilityLabel || label}
      accessibilityState={{ checked, disabled }}
      testID={testID}
    >
      <Animated.View
        style={[
          styles.checkbox,
          checked && styles.checkboxChecked,
          error && styles.checkboxError,
          disabled && styles.checkboxDisabled,
        ]}
      >
        {checked && (
          <View style={styles.checkmark}>
            <Text style={{ color: '#ffffff', fontSize: 14, fontWeight: 'bold', textAlign: 'center', lineHeight: 14 }}>✓</Text>
          </View>
        )}
      </View>
      
      <Text style={[
        styles.label,
        disabled && { color: '#a6784d' },
      ]}>
        {label}
        {required && <Text style={{ color: '#ef4444' }}> *</Text>}
      </Text>
    </TouchableOpacity>
  );
};

Checkbox.displayName = 'Checkbox';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#d4a87a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  checkboxError: {
    borderColor: '#ef4444',
  },
  checkboxDisabled: {
    borderColor: '#f5ddc0',
    backgroundColor: 'transparent',
  },
  label: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    fontWeight: '400',
    flex: 1,
  },
}

export default Checkbox;