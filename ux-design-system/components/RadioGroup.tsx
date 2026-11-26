/**
 * Firstweeks Design System — RadioGroup Component
 * Single selection from multiple options
 * React Native + Expo + TypeScript
 */

import React, { forwardRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';

export interface RadioOption {
  value: string;
  label: string;
  emoji?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** Options to choose from */
  options: RadioOption[];
  /** Currently selected value */
  value: string;
  /** Change handler */
  onChange: (value: string) => void;
  /** Layout direction */
  layout?: 'horizontal' | 'vertical';
  /** Label for the group */
  label?: string;
  /** Helper text */
  helperText?: string;
  /** Error message */
  error?: string;
  /** Required indicator */
  required?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const STYLES = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
  },
  requiredMark: {
    color: '#ef4444',
    marginLeft: 2,
  },
  helperText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#a6784d',
    marginTop: 4,
  },
  errorText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#ef4444',
    marginTop: 4,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verticalOption: {
    width: '100%',
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d4a87a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  radioButtonSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',
  },
  radioButtonDisabled: {
    borderColor: '#f5ddc0',
    backgroundColor: 'transparent',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
  labelText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    fontWeight: '400',
  },
  labelDisabled: {
    color: '#a6784d',
  },
  emoji: {
    fontSize: 20,
    marginRight: 8,
  },
}

export const RadioGroup = ({
  options,
  value,
  onChange,
  layout = 'vertical',
  label,
  helperText,
  error,
  required = false,
  disabled = false,
  style,
  testID,
  accessibilityLabel,
} = {} as RadioGroupProps) => {
  const handlePress = (optionValue: string) => {
    if (disabled) return;
    const option = options.find(o => o.value === optionValue);
    if (option?.disabled) return;
    onChange(optionValue);
  };

  return (
    <View style={[styles.container, style]} testID={testID}>
      {label && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>
            {label}
            {required && <Text style={styles.requiredMark}>*</Text>}
          </Text>
        </View>
      )}
      
      <View style={[styles.optionsContainer, { flexDirection: layout === 'horizontal' ? 'row' : 'column' }]}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.optionContainer,
              layout === 'vertical' && styles.verticalOption,
            ]}
            onPress={() => handlePress(option.value)}
            disabled={disabled || option.disabled}
            activeOpacity={0.8}
            accessibilityRole="radio"
            accessibilityChecked={value === option.value}
            accessibilityLabel={`${option.label}${option.disabled ? ', disabled' : ''}`}
            accessibilityState={{ selected: value === option.value, disabled: disabled || option.disabled }}
          >
            <Animated.View
              style={[
                styles.radioButton,
                value === option.value && styles.radioButtonSelected,
                (disabled || option.disabled) && styles.radioButtonDisabled,
              ]}
            >
              {value === option.value && (
                <View style={styles.radioInner} />
              )}
            </Animated.View>
            
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              {option.emoji && <Text style={styles.emoji}>{option.emoji}</Text>}
              <Text style={[
                styles.labelText,
                (disabled || option.disabled) && styles.labelDisabled,
              ]}>
                {option.label}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
      
      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

RadioGroup.displayName = 'RadioGroup';

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
  },
  requiredMark: {
    color: '#ef4444',
    marginLeft: 2,
  },
  helperText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#a6784d',
    marginTop: 4,
  },
  errorText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#ef4444',
    marginTop: 4,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verticalOption: {
    width: '100%',
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d4a87a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  radioButtonSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',
  },
  radioButtonDisabled: {
    borderColor: '#f5ddc0',
    backgroundColor: 'transparent',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
  labelText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    fontWeight: '400',
  },
  labelDisabled: {
    color: '#a6784d',
  },
  emoji: {
    fontSize: 20,
    marginRight: 8,
  },
}

export default RadioGroup;