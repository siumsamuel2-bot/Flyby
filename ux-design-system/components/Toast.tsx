/**
 * Firstweeks Design System — Toast Component
 * Temporary notification messages
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing, runOnJS } from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';
import { Icon } from './Icon';

export type ToastType = 'success' | 'error' | 'warning' | 'info';
export type ToastPosition = 'top' | 'bottom' | 'center';

export interface ToastProps {
  /** Toast message */
  message: string;
  /** Toast type */
  type?: ToastType;
  /** Position on screen */
  position?: ToastPosition;
  /** Duration in ms (0 = persistent) */
  duration?: number;
  /** Action button */
  action?: {
    label: string;
    onPress: () => void;
  };
  /** Visible state */
  visible: boolean;
  /** Dismiss handler */
  onDismiss: () => void;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
}

const TYPE_CONFIG = {
  success: { bg: '#10b981', icon: 'check-circle', color: '#ffffff' },
  error: { bg: '#ef4444', icon: 'alert-circle', color: '#ffffff' },
  warning: { bg: '#f59e0b', icon: 'alert-triangle', color: '#ffffff' },
  info: { bg: '#3b82f6', icon: 'info', color: '#ffffff' },
};

const POSITION_STYLES = {
  top: { top: 50, left: 16, right: 16, alignSelf: 'center' },
  bottom: { bottom: 100, left: 16, right: 16, alignSelf: 'center' },
  center: { top: '50%', left: 16, right: 16, transform: [{ translateY: -50 }] },
};

const STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    maxWidth: '90%',
    minWidth: 280,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  icon: {
    marginRight: 8,
  },
  content: {
    flex: 1,
  },
  message: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '400',
    color: '#ffffff',
  },
  action: {
    marginLeft: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  actionText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#ffffff',
  },
}

export const Toast = ({
  message,
  type = 'info',
  position = 'bottom',
  duration = 4000,
  action,
  visible,
  onDismiss,
  style,
  testID,
} = {} as ToastProps) => {
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(50);
  const dismissTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const config = TYPE_CONFIG[type];
  const positionStyle = POSITION_STYLES[position];

  useEffect(() => {
    if (visible) {
      if (reduceMotion) {
        opacity.value = 1;
        translateY.value = 0;
      } else {
        opacity.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) });
        translateY.value = withSpring(0, { damping: 20, stiffness: 150 });
      }

      if (duration > 0) {
        dismissTimeoutRef.current = setTimeout(() => {
          onDismiss();
        }, duration);
      }
    } else {
      if (reduceMotion) {
        opacity.value = 0;
        translateY.value = 50;
      } else {
        opacity.value = withTiming(0, { duration: 200, easing: Easing.in(Easing.cubic) });
        translateY.value = withSpring(-50, { damping: 20, stiffness: 150 });
      }
      
      if (dismissTimeoutRef.current) {
        clearTimeout(dismissTimeoutRef.current);
      }
    }
  }, [visible, duration, reduceMotion]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }), [opacity, translateY]);

  return (
    <Animated.View
      style={[
        STYLES.container,
        positionStyle,
        { backgroundColor: config.bg },
        style,
      ]}
      style={animatedStyle}
      testID={testID}
      pointerEvents="box-none"
    >
      <Icon name={config.icon} size={20} color={config.color} style={STYLES.icon} />
      
      <View style={STYLES.content}>
        <Text style={STYLES.message}>{message}</Text>
      </View>
      
      {action && (
        <TouchableOpacity
          style={STYLES.action}
          onPress={() => {
            action.onPress();
            onDismiss();
          }}
          accessibilityRole="button"
        >
          <Text style={STYLES.actionText}>{action.label}</Text>
        </TouchableOpacity>
      )}
    </Animated.View>
  );
};

Toast.displayName = 'Toast';

const STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    maxWidth: '90%',
    minWidth: 280,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  icon: {
    marginRight: 8,
  },
  content: {
    flex: 1,
  },
  message: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '400',
    color: '#ffffff',
  },
  action: {
    marginLeft: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  actionText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#ffffff',
  },
}

export default Toast;