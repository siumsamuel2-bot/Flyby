/**
 * Firstweeks Design System — InputField Component
 * Implements design system specifications from figma-file-structure.md
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { forwardRef, useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
  AccessibilityProps,
  Platform,
} from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  Easing 
} from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';
import { Icon } from './Icon';
import { Button } from './Button';

export type InputVariant = 'text' | 'numeric' | 'phone' | 'email' | 'multiline' | 'otp';
export type InputState = 'default' | 'hover' | 'focus' | 'filled' | 'error' | 'disabled' | 'success';

export interface InputFieldProps extends Omit<TextInputProps, 'onChangeText' | 'value' | 'style'>, AccessibilityProps {
  /** Input label */
  label: string;
  /** Current value */
  value: string;
  /** Change handler */
  onChangeText: (text: string) => void;
  /** Input variant */
  variant?: InputVariant;
  /** Placeholder text */
  placeholder?: string;
  /** Helper text below input */
  helperText?: string;
  /** Error message (shows error state) */
  error?: string;
  /** Prefix element (e.g., "$") */
  prefix?: React.ReactNode;
  /** Suffix element (e.g., "hrs") */
  suffix?: React.ReactNode;
  /** Left icon */
  leftIcon?: React.ReactNode;
  /** Right icon (e.g., eye for password) */
  rightIcon?: React.ReactNode;
  /** Clear button */
  clearable?: boolean;
  /** Required indicator */
  required?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Maximum length */
  maxLength?: number;
  /** Auto-complete type */
  autoComplete?: string;
  /** Input mode for virtual keyboard */
  inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url';
  /** Custom styles */
  style?: ViewStyle | ViewStyle[];
  /** Label styles */
  labelStyle?: TextStyle;
  /** Input container styles */
  inputContainerStyle?: ViewStyle;
  /** Input text styles */
  inputStyle?: TextStyle;
  /** Helper/error text styles */
  helperStyle?: TextStyle;
  /** On blur handler */
  onBlur?: () => void;
  /** On focus handler */
  onFocus?: () => void;
  /** Test ID */
  testID?: string;
}

const STATE_COLORS = {
  default: {
    border: theme.colors.border.default,
    label: theme.colors.text.secondary,
    helper: theme.colors.text.tertiary,
    background: theme.colors.background.surface,
  },
  hover: {
    border: theme.colors.border.default,
    label: theme.colors.text.secondary,
    helper: theme.colors.text.tertiary,
    background: theme.colors.background.surface,
  },
  focus: {
    border: theme.colors.border.focus,
    label: theme.colors.primary[600],
    helper: theme.colors.text.tertiary,
    background: theme.colors.background.surface,
  },
  filled: {
    border: theme.colors.border.default,
    label: theme.colors.text.secondary,
    helper: theme.colors.text.tertiary,
    background: theme.colors.background.surface,
  },
  error: {
    border: theme.colors.border.error,
    label: theme.colors.semantic.error,
    helper: theme.colors.semantic.error,
    background: theme.colors.semantic.error + '10', // 10% opacity
  },
  disabled: {
    border: theme.colors.warm[200],
    label: theme.colors.text.tertiary,
    helper: theme.colors.text.tertiary,
    background: theme.colors.warm[50],
  },
  success: {
    border: theme.colors.semantic.success,
    label: theme.colors.semantic.success,
    helper: theme.colors.semantic.success,
    background: theme.colors.semantic.success + '10',
  },
};

const VARIANT_CONFIG = {
  text: {
    keyboardType: 'default',
    autoCapitalize: 'sentences',
    autoCorrect: true,
  },
  numeric: {
    keyboardType: 'numeric',
    autoCapitalize: 'none',
    autoCorrect: false,
  },
  phone: {
    keyboardType: 'phone-pad',
    autoCapitalize: 'none',
    autoCorrect: false,
  },
  email: {
    keyboardType: 'email-address',
    autoCapitalize: 'none',
    autoCorrect: false,
  },
  multiline: {
    keyboardType: 'default',
    autoCapitalize: 'sentences',
    autoCorrect: true,
  },
  otp: {
    keyboardType: 'numeric',
    autoCapitalize: 'none',
    autoCorrect: false,
    maxLength: 6,
  },
};

const STYLES = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.space[2],
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    flex: 1,
  },
  requiredMark: {
    color: theme.colors.semantic.error,
    marginLeft: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: theme.radius.md,
    borderWidth: 1,
    paddingHorizontal: theme.space[3],
    backgroundColor: theme.colors.background.surface,
    minHeight: 48,
  },
  inputContainerMultiline: {
    minHeight: 100,
    paddingTop: theme.space[3],
    paddingBottom: theme.space[3],
    alignItems: 'flex-start',
  },
  prefix: {
    marginRight: theme.space[2],
    color: theme.colors.text.tertiary,
  },
  suffix: {
    marginLeft: theme.space[2],
    color: theme.colors.text.tertiary,
  },
  input: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.text.primary,
    paddingVertical: 0,
    paddingHorizontal: 0,
    minHeight: 24,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  inputMultiline: {
    paddingTop: 0,
    paddingBottom: 0,
    textAlignVertical: 'top',
  },
  rightIconContainer: {
    marginLeft: theme.space[2],
    padding: 4,
  },
  helperContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: theme.space[1],
    marginHorizontal: theme.space[1],
  },
  helperText: {
    fontSize: 12,
    lineHeight: 16,
    flex: 1,
  },
  clearButton: {
    padding: 4,
    marginLeft: theme.space[1],
  },
});

export const InputField = forwardRef<TextInput, InputFieldProps>(
  (
    {
      label,
      value,
      onChangeText,
      variant = 'text',
      placeholder,
      helperText,
      error,
      prefix,
      suffix,
      leftIcon,
      rightIcon,
      clearable = false,
      required = false,
      disabled = false,
      maxLength,
      autoComplete,
      inputMode,
      style,
      labelStyle,
      inputContainerStyle,
      inputStyle,
      helperStyle,
      onBlur,
      onFocus,
      testID,
      accessibilityLabel,
      accessibilityHint,
      accessibilityState,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [isFocused, setIsFocused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    
    // Determine current state
    let currentState: InputState = 'default';
    if (disabled) currentState = 'disabled';
    else if (error) currentState = 'error';
    else if (isFocused) currentState = 'focus';
    else if (isHovered) currentState = 'hover';
    else if (value.length > 0) currentState = 'filled';
    else currentState = 'default';

    const stateColors = STATE_COLORS[currentState];
    const variantConfig = VARIANT_CONFIG[variant];
    const isMultiline = variant === 'multiline';
    const isPassword = variant === 'text' && (autoComplete === 'current-password' || autoComplete === 'new-password');
    const secureTextEntry = isPassword && !showPassword;

    // Animation for border color transition
    const reduceMotion = useReducedMotion();
    const borderColor = useSharedValue(stateColors.border);
    
    useEffect(() => {
      borderColor.value = withTiming(stateColors.border, {
        duration: reduceMotion ? 0 : 150,
        easing: Easing.out(Easing.cubic),
      });
    }, [stateColors.border, reduceMotion]);

    const animatedBorderStyle = useAnimatedStyle(() => ({
      borderColor: borderColor.value,
    }), [borderColor]);

    const handleChangeText = (text: string) => {
      // Apply maxLength for OTP
      if (variant === 'otp' && text.length > 6) return;
      if (maxLength && text.length > maxLength) return;
      
      // Filter for numeric variant
      if (variant === 'numeric' || variant === 'phone' || variant === 'otp') {
        const filtered = text.replace(/[^0-9]/g, '');
        if (filtered !== text) {
          onChangeText(filtered);
          return;
        }
      }
      
      onChangeText(text);
    };

    const handleBlur = () => {
      setIsFocused(false);
      setIsHovered(false);
      onBlur?.();
    };

    const handleFocus = () => {
      setIsFocused(true);
      setIsHovered(false);
      onFocus?.();
    };

    const handleMouseEnter = () => {
      if (!disabled && !isFocused) setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
    };

    const handleClear = () => {
      onChangeText('');
    };

    const handleTogglePassword = () => {
      setShowPassword(!showPassword);
    };

    const isRequired = required && !disabled;
    const showError = !!error;
    const showHelper = helperText && !error;

    const rightIconElement = (
      <>
        {rightIcon && !isPassword && (
          <View style={STYLES.rightIconContainer}>
            {rightIcon}
          </View>
        )}
        {isPassword && (
          <TouchableOpacity
            onPress={handleTogglePassword}
            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
            accessibilityRole="button"
            style={{ padding: 8, marginLeft: 8 }}
          >
            <Icon name={showPassword ? 'eye-off' : 'eye'} size={20} color={theme.colors.text.tertiary} />
          </TouchableOpacity>
        )}
        {clearable && value && !disabled && !isPassword && (
          <TouchableOpacity
            onPress={handleClear}
            accessibilityLabel="Clear input"
            accessibilityRole="button"
            style={STYLES.clearButton}
          >
            <Icon name="x" size={18} color={theme.colors.text.tertiary} />
          </TouchableOpacity>
        )}
      </>
    );

    const leftIconElement = leftIcon ? (
      <View style={{ marginRight: 8 }}>
        {React.isValidElement(leftIcon)
          ? React.cloneElement(leftIcon as React.ReactElement<any>, {
              width: 20,
              height: 20,
              color: theme.colors.text.tertiary,
            })
          : leftIcon}
      </View>
    ) : null;

    return (
      <View style={[STYLES.container, style]} testID={testID}>
        {/* Label */}
        <View style={[STYLES.labelContainer, labelStyle]}>
          <Text style={[STYLES.label, { color: stateColors.label }, labelStyle]}>
            {label}
            {required && <Text style={STYLES.requiredMark}>*</Text>}
          </Text>
        </View>

        {/* Input Container */}
        <View
          style={[
            STYLES.inputContainer,
            isMultiline && STYLES.inputContainerMultiline,
            {
              borderColor: borderColor,
              backgroundColor: stateColors.background,
            },
            inputContainerStyle,
          ]}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Left Icon */}
          {leftIconElement}

          {/* Prefix */}
          {prefix && <Text style={STYLES.prefix}>{prefix}</Text>}

          {/* Input */}
          <TextInput
            ref={ref}
            value={value}
            onChangeText={handleChangeText}
            onBlur={handleBlur}
            onFocus={handleFocus}
            placeholder={placeholder}
            placeholderTextColor={theme.colors.text.tertiary}
            disabled={disabled}
            editable={!disabled}
            secureTextEntry={secureTextEntry}
            multiline={isMultiline}
            numberOfLines={isMultiline ? 4 : 1}
            maxLength={maxLength || (variant === 'otp' ? 6 : undefined)}
            autoComplete={autoComplete}
            autoCapitalize={variantConfig.autoCapitalize}
            autoCorrect={variantConfig.autoCorrect}
            keyboardType={variantConfig.keyboardType}
            inputMode={inputMode || (variant === 'numeric' ? 'numeric' : undefined)}
            autoCompleteType={autoComplete}
            maxLength={maxLength || (variant === 'otp' ? 6 : undefined)}
            style={[
              STYLES.input,
              isMultiline && STYLES.inputMultiline,
              { color: theme.colors.text.primary },
              inputStyle,
            ]}
            accessibilityLabel={accessibilityLabel || label}
            accessibilityHint={accessibilityHint}
            accessibilityState={{
              disabled,
              invalid: !!error,
              required,
              ...accessibilityState,
            }}
            accessibilityInvalid={!!error}
            accessibilityRequired={required}
            accessibilityDescribedBy={error ? 'error' : helperText ? 'helper' : undefined}
            testID={testID}
            {...props}
          />

          {/* Right Icon / Password Toggle / Clear Button */}
          {rightIconElement}
        </View>

        {/* Helper / Error Text */}
        {(showError || showHelper) && (
          <View style={[STYLES.helperContainer, helperStyle]}>
            <Text
              style={[
                STYLES.helperText,
                { color: showError ? stateColors.helper : theme.colors.text.tertiary },
                helperStyle,
              ]}
              accessibilityLiveRegion={showError ? 'assertive' : 'polite'}
              id={showError ? 'error' : 'helper'}
            >
              {error || helperText}
            </Text>
          </View>
        )}
    );
  }
);

InputField.displayName = 'InputField';

export default InputField;