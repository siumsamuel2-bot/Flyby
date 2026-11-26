/**
 * Firstweeks Design System — Modal Component
 * Full-screen modal dialog
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle, Platform, Keyboard } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSpring, Easing, runOnJS } from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';
import { Button } from './Button';
import { Icon } from './Icon';

export interface ModalProps {
  /** Modal visibility */
  visible: boolean;
  /** Close handler */
  onClose: () => void;
  /** Modal title */
  title?: string;
  /** Modal content */
  children: React.ReactNode;
  /** Close on backdrop press */
  closeOnBackdrop?: boolean;
  /** Show close button */
  showCloseButton?: boolean;
  /** Modal size */
  size?: 'sm' | 'md' | 'lg' | 'full';
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const SIZE_CONFIG = {
  sm: { width: '85%', maxHeight: '70%' },
  md: { width: '90%', maxHeight: '80%' },
  lg: { width: '95%', maxHeight: '90%' },
  full: { width: '100%', maxHeight: '100%' },
};

const STYLES = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modal: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    maxWidth: '90%',
    width: '90%',
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5ddc0',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#6b4831',
  },
  closeButton: {
    padding: 8,
  },
  content: {
    maxHeight: '70%',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f5ddc0',
  },
}

export const Modal = ({
  visible,
  onClose,
  title,
  children,
  closeOnBackdrop = true,
  showCloseButton = true,
  size = 'md',
  style,
  testID,
  accessibilityLabel,
} = {} as ModalProps) => {
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.9);
  
  useEffect(() => {
    if (visible) {
      if (reduceMotion) {
        opacity.value = 1;
        scale.value = 1;
      } else {
        opacity.value = withTiming(1, { duration: 200, easing: Easing.out(Easing.cubic) });
        scale.value = withSpring(1, { damping: 20, stiffness: 150 });
      }
      Keyboard.dismiss();
    } else {
      if (reduceMotion) {
        opacity.value = 0;
        scale.value = 0.9;
      } else {
        opacity.value = withTiming(0, { duration: 150, easing: Easing.in(Easing.cubic) });
        scale.value = withSpring(0.9, { damping: 20, stiffness: 150 });
      }
    }
  }, [visible, reduceMotion]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }), [opacity, scale]);

  const handleBackdropPress = () => {
    if (closeOnBackdrop) {
      onClose();
    }
  };

  const handleBackButton = () => {
    if (visible) {
      onClose();
      return true;
    }
    return false;
  };

  useEffect(() => {
    const subscription = Keyboard.addListener('keyboardDidShow', () => {});
    return () => subscription.remove();
  }, []);

  if (!visible && opacity.value === 0 && scale.value === 0.9) {
    return null;
  }

  const sizeConfig = {
    sm: { width: '85%', maxHeight: '70%' },
    md: { width: '90%', maxHeight: '80%' },
    lg: { width: '95%', maxHeight: '90%' },
    full: { width: '100%', maxHeight: '100%' },
  }[size];

  return (
    <Animated.View
      style={[STYLES.container, style]}
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      accessibilityModal={visible}
      accessibilityViewIsModal={visible}
    >
      <TouchableOpacity
        style={STYLES.container}
        onPress={handleBackdropPress}
        activeOpacity={1}
        pointerEvents="box-none"
      >
        <Animated.View
          style={[
            STYLES.modal,
            {
              width: sizeConfig.width,
              maxHeight: sizeConfig.maxHeight,
            },
            style,
            animatedStyle,
          ]}
          testID={testID}
          accessibilityLabel={accessibilityLabel}
          accessibilityModal={visible}
          accessibilityViewIsModal={visible}
        >
          {title && (
            <View style={STYLES.header}>
              <Text style={STYLES.title}>{title}</Text>
              {showCloseButton && (
                <TouchableOpacity
                  style={STYLES.closeButton}
                  onPress={onClose}
                  accessibilityLabel="Close modal"
                  testID="modal-close"
                >
                  <Icon name="x" size={24} color="#6b4831" />
                </TouchableOpacity>
              )}
            </View>
          )}
          
          <View style={STYLES.content}>
            {children}
          </View>
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
};

Modal.displayName = 'Modal';

const STYLES = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 16,
  },
  modal: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    maxWidth: '90%',
    width: '90%',
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5ddc0',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#6b4831',
  },
  closeButton: {
    padding: 8,
  },
  content: {
    maxHeight: '70%',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f5ddc0',
  },
}

export default Modal;