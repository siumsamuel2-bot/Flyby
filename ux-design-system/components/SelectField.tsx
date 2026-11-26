/**
 * Firstweeks Design System — SelectField Component
 * Native select dropdown
 * React Native + Expo + TypeScript
 */

import React, { forwardRef, useState } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, Picker, TouchableOpacity } from 'react-native';
import { theme } from '@/theme';
import { Icon } from './Icon';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps {
  /** Field label */
  label: string;
  /** Current value */
  value: string;
  /** Change handler */
  onChange: (value: string) => void;
  /** Options */
  options: Array<{ value: string; label: string }>;
  /** Placeholder text */
  placeholder?: string;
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
  selectContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fefaf6',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    minHeight: 48,
  },
  selectContainerFocused: {
    borderColor: '#3b82f6',
    backgroundColor: '#eff6ff',
  },
  selectContainerError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  selectContainerDisabled: {
    backgroundColor: '#f5ddc0',
    borderColor: '#f5ddc0',
  },
  picker: {
    flex: 1,
    color: '#6b4831',
    fontSize: 16,
    lineHeight: 24,
  },
  pickerDisabled: {
    color: '#a6784d',
  },
  arrowIcon: {
    marginLeft: 8,
    color: '#a6784d',
  },
  placeholder: {
    color: '#a6784d',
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
}

export const SelectField = ({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  helperText,
  error,
  required = false,
  disabled = false,
  style,
  testID,
  accessibilityLabel,
} = {} as SelectFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);

  const isError = !!error;
  const isDisabled = disabled;
  const isFocusedState = isFocused;

  return (
    <View style={style} testID={testID}>
      {label && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>
            {label}
            {required && <Text style={styles.requiredMark}>*</Text>}
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.selectContainer,
          isFocusedState && styles.selectContainerFocused,
          isError && styles.selectContainerError,
          isDisabled && styles.selectContainerDisabled,
          style,
        ]}
        onPress={() => !disabled && setIsFocused(true)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        disabled={disabled}
        activeOpacity={0.8}
        accessibilityRole="combobox"
        accessibilityLabel={accessibilityLabel || label}
        accessibilityState={{ disabled: isDisabled, expanded: isFocusedState }}
        testID={testID}
      >
        <Picker
          selectedValue={value}
          onValueChange={(itemValue) => {
            onChange(itemValue);
            setIsFocused(false);
          }}
          enabled={!disabled}
          mode="dropdown"
          style={[
            styles.picker,
            disabled && styles.pickerDisabled,
          ]}
          accessibilityLabel={accessibilityLabel || label}
        >
          {placeholder && (
            <Picker.Item label={placeholder} value="" color="#a6784d" />
          )}
          {options.map((option) => (
            <Picker.Item
              key={option.value}
              label={option.label}
              value={option.value}
            />
          ))}
        </Picker>
        
        <Icon name="chevron-down" size={20} color="#a6784d" style={styles.arrowIcon} />
      </TouchableOpacity>

      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

SelectField.displayName = 'SelectField';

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
  selectContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fefaf6',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    minHeight: 48,
  },
  selectContainerFocused: {
    borderColor: '#3b82f6',
    backgroundColor: '#eff6ff',
  },
  selectContainerError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  selectContainerDisabled: {
    backgroundColor: '#f5ddc0',
    borderColor: '#f5ddc0',
  },
  picker: {
    flex: 1,
    color: '#6b4831',
    fontSize: 16,
    lineHeight: 24,
  },
  pickerDisabled: {
    color: '#a6784d',
  },
  arrowIcon: {
    marginLeft: 8,
    color: '#a6784d',
  },
  placeholder: {
    color: '#a6784d',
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
}

export default SelectField;