/**
 * Firstweeks Design System — CrisisButton Component
 * Critical safety component — always visible, never dismissed
 * Implements design system specifications from figma-file-structure.md
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity, Platform, AccessibilityProps } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring,
  Easing 
} from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';
import { Icon } from './Icon';
import { BottomSheet } from './BottomSheet';

export interface CrisisButtonProps {
  /** Position on screen */
  position?: 'fixed-bottom-right' | 'fixed-bottom' | 'fixed-top-right';
  /** Button label */
  label?: string;
  /** Press handler */
  onPress: () => void;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
  /** Accessibility hint */
  accessibilityHint?: string;
}

const STYLES = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    right: 16,
    zIndex: 1000,
  },
  containerBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 8,
  },
  containerTopRight: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1000,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ef4444', // red-500
    borderRadius: 28,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 48,
    minWidth: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 0,
  },
  buttonBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ef4444',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 16,
    minHeight: 56,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  icon: {
    marginRight: 8,
  },
  label: {
    color: '#ffffff',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
    letterSpacing: 0.25,
  },
  pulseRing: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#ef4444',
  },
  pulseRingBottom: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#ef4444',
  },
}

export const CrisisButton = ({
  position = 'fixed-bottom-right',
  label = 'Need help now?',
  onPress,
  style,
  testID = 'crisis-button',
  accessibilityLabel = 'Emergency resources and crisis support',
  accessibilityHint = 'Opens crisis resources including 988, Crisis Text Line, and local emergency numbers',
} = {} as CrisisButtonProps) => {
  const reduceMotion = useReducedMotion();
  const pulseAnim = useSharedValue(0);
  const pressScale = useSharedValue(1);
  const mounted = useRef(true);

  // Pulse animation (respects reduced motion)
  useEffect(() => {
    if (!reduceMotion) {
      pulseAnim.value = withTiming(1, { duration: 1500, easing: Easing.out(Easing.cubic) });
    }
    return () => {
      mounted.current = false;
    };
  }, [reduceMotion]);

  // Pulse animation loop
  useEffect(() => {
    if (!reduceMotion && mounted.current) {
      const pulse = () => {
        pulseAnim.value = withTiming(1, { duration: 1500, easing: Easing.out(Easing.cubic) }, () => {
          if (mounted.current) {
            pulseAnim.value = withTiming(0, { duration: 1500, easing: Easing.in(Easing.cubic) }, () => {
              if (mounted.current) pulse();
            });
          }
        });
      };
      pulse();
    }, [reduceMotion]);

  // Press animation
  const pressScale = useSharedValue(1);
  const pressOpacity = useSharedValue(1);

  const handlePressIn = () => {
    pressScale.value = withSpring(0.96, { damping: 20, stiffness: 150 });
    pressOpacity.value = withTiming(0.8, { duration: 50 });
  };

  const handlePressOut = () => {
    pressScale.value = withSpring(1, { damping: 20, stiffness: 150 });
    pressOpacity.value = withTiming(1, { duration: 100 });
  };

  // Press handler
  const handlePress = () => {
    onPress?.();
  };

  // Determine container style based on position
  const getContainerStyle = () => {
    switch (position) {
      case 'fixed-bottom':
        return STYLES.containerBottom;
      case 'fixed-top-right':
        return STYLES.containerTopRight;
      case 'fixed-bottom-right':
      default:
        return STYLES.container;
    }
  };

  const getButtonStyle = () => {
    switch (position) {
      case 'fixed-bottom':
        return STYLES.buttonBottom;
      default:
        return STYLES.button;
    }
  };

  const getPulseRingStyle = () => {
    switch (position) {
      case 'fixed-bottom':
        return STYLES.pulseRingBottom;
      default:
        return STYLES.pulseRing;
    }
  };

  return (
    <View
      style={[getContainerStyle(), style]}
      testID={testID}
      pointerEvents="box-none"
    >
      {/* Pulse ring animation */}
      <Animated.View
        style={[
          getPulseRingStyle(),
          {
            opacity: pulseAnim.value,
            transform: [{ scale: 1 + pulseAnim.value * 0.15 }],
          },
        ]}
        pointerEvents="none"
      />

      {/* Main button */}
      <TouchableOpacity
        style={[getButtonStyle(), { opacity: 1 }]}
        onPress={handlePress}
        onPressIn={() => { pressScale.value = withSpring(0.96, { damping: 20, stiffness: 150 }); }}
        onPressOut={() => { pressScale.value = withSpring(1, { damping: 20, stiffness: 150 }); }}
        activeOpacity={1}
        accessibilityRole="button"
        accessibilityLabel="Emergency resources and crisis support"
        accessibilityHint="Opens crisis resources including 988, Crisis Text Line, and local emergency numbers"
        accessibilityLiveRegion="assertive"
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
        testID="crisis-button"
      >
        <Animated.View
          style={{
            transform: [{ scale: pressScale.value }],
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="alert-circle" size={24} color="#ffffff" style={STYLES.icon} />
          <Text style={STYLES.label}>{label}</Text>
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};

export default CrisisButton;

const STYLES = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    right: 16,
    zIndex: 1000,
  },
  containerBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 8,
  },
  containerTopRight: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1000,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ef4444',
    borderRadius: 28,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 48,
    minWidth: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 0,
  },
  buttonBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ef4444',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 16,
    minHeight: 56,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  icon: {
    marginRight: 8,
  },
  label: {
    color: '#ffffff',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
    letterSpacing: 0.25,
  },
  pulseRing: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#ef4444',
  },
  pulseRingBottom: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#ef4444',
  },
};

export default CrisisButton;