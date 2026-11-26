/**
 * Firstweeks Design System — Switch Component
 * Toggle switch for boolean values
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring,
  Easing 
} from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';

export interface SwitchProps {
  /** Current value */
  value: boolean;
  /** Change handler */
  onChange: (value: boolean) => void;
  /** Disabled state */
  disabled?: boolean;
  /** Label */
  label?: string;
  /** Helper text */
  helperText?: string;
  /** Error message */
  error?: string;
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
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
    marginBottom: 8,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  track: {
    width: 52,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f5ddc0',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  trackActive: {
    backgroundColor: '#3b82f6',
  },
  trackDisabled: {
    backgroundColor: '#f5ddc0',
    opacity: 0.5,
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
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

export const Switch = ({
  value,
  onChange,
  disabled = false,
  label,
  helperText,
  error,
  required = false,
  style,
  testID,
  accessibilityLabel,
} = {} as SwitchProps) => {
  const reduceMotion = useReducedMotion();
  const translateX = useSharedValue(0);
  
  // Animation
  React.useEffect(() => {
    if (reduceMotion) {
      translateX.value = value ? 26 : 0;
    } else {
      translateX.value = withSpring(value ? 26 : 0, { damping: 20, stiffness: 150 });
    }
  }, [value, reduceMotion]);

  const thumbAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }), [translateX]);

  const handlePress = () => {
    if (!disabled) {
      onChange(!value);
    }
  };

  return (
    <View style={style} testID={testID} accessibilityLabel={accessibilityLabel}>
      <TouchableOpacity
        style={styles.container}
        onPress={() => !disabled && onChange(!value)}
        disabled={disabled}
        activeOpacity={0.8}
        accessibilityRole="switch"
        accessibilityChecked={value}
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ checked: value, disabled }}
        onPress={handlePress}
      >
        {/* Switch Track */}
        <Animated.View
          style={[
            styles.track,
            value && styles.trackActive,
            disabled && styles.trackDisabled,
          ]}
        >
          <Animated.View
            style={[
              styles.thumb,
              thumbAnimatedStyle,
            ]}
          />
        </Animated.View>
        
        {/* Label */}
        <Text style={[
          styles.label,
          disabled && styles.labelDisabled,
        ]}>
          {label}
          {required && <Text style={{ color: '#ef4444' }}> *</Text>}
        </Text>
      </TouchableOpacity>
      
      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

Switch.displayName = 'Switch';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  track: {
    width: 52,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f5ddc0',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  trackActive: {
    backgroundColor: '#3b82f6',
  },
  trackDisabled: {
    backgroundColor: '#f5ddc0',
    opacity: 0.5,
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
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

export default Switch;