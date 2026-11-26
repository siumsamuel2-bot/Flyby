/**
 * Firstweeks Design System — BottomSheet Component
 * Modal alternative for mobile
 * Implements design system specifications from figma-file-structure.md
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, ViewStyle, TouchableWithoutFeedback, Platform, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring,
  Easing,
  runOnJS 
} from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';
import { Icon } from './Icon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface SnapPoint {
  value: number; // 0-1 fraction of screen height
  label?: string;
}

export interface BottomSheetProps {
  /** Child content */
  children: React.ReactNode;
  /** Snap points as fractions of screen height (0-1) */
  snapPoints?: number[];
  /** Initial snap point index */
  initialSnap?: number;
  /** Show handle indicator */
  handleIndicator?: boolean;
  /** Callback when snap point changes */
  onChange?: (index: number) => void;
  /** Close handler */
  onClose?: () => void;
  /** Enable backdrop press to close */
  backdropDismiss?: boolean;
  /** Custom styles */
  style?: ViewStyle;
  /** Content container style */
  contentStyle?: ViewStyle;
  /** Handle style */
  handleStyle?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const DEFAULT_SNAP_POINTS = [0.25, 0.5, 0.75, 0.95];

const STYLES = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 300,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 299,
  },
  sheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    maxHeight: '95%',
  },
  handleContainer: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 8,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#d4a87a', // warm-500
  },
  content: {
    flex: 1,
    overflow: 'hidden',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    padding: 8,
  },
}

interface BottomSheetProps {
  children: React.ReactNode;
  snapPoints?: number[];
  initialSnap?: number;
  handleIndicator?: boolean;
  onChange?: (index: number) => void;
  onClose?: () => void;
  backdropDismiss?: boolean;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  handleStyle?: ViewStyle;
  testID?: string;
  accessibilityLabel?: string;
}

export const BottomSheet = ({
  children,
  snapPoints = DEFAULT_SNAP_POINTS,
  initialSnap = 1,
  handleIndicator = true,
  onChange,
  onClose,
  backdropDismiss = true,
  style,
  contentStyle,
  handleStyle,
  testID = 'bottom-sheet',
  accessibilityLabel,
} = {} as BottomSheetProps) => {
  const reduceMotion = useReducedMotion();
  const insets = useSafeAreaInsets();
  
  const snapPointsRef = useRef(snapPoints);
  snapPointsRef.current = snapPoints;
  
  const currentSnap = useSharedValue(initialSnap);
  const translateY = useSharedValue(0);
  const backdropOpacity = useSharedValue(0);
  
  const sheetHeight = SCREEN_HEIGHT * Math.max(...snapPoints);
  const maxTranslateY = SCREEN_HEIGHT - (SCREEN_HEIGHT * Math.min(...snapPoints));
  
  // Calculate translateY based on current snap
  const updateTranslateY = () => {
    const targetY = SCREEN_HEIGHT - (SCREEN_HEIGHT * snapPointsRef.current[currentSnap.value]);
    translateY.value = withTiming(targetY, {
      duration: reduceMotion ? 0 : 300,
      easing: Easing.out(Easing.cubic),
    });
  };
  
  // Initialize position
  useEffect(() => {
    translateY.value = SCREEN_HEIGHT - (SCREEN_HEIGHT * snapPoints[initialSnap]);
  }, []);
  
  // Update when snap changes
  useEffect(() => {
    updateTranslateY();
    runOnJS(() => onChange?.(currentSnap.value))();
  }, [currentSnap.value]);

  const handlePan = (gesture: any) => {
    const { translationY, velocityY, state } = gesture;
    
    if (state === 'active') {
      const newY = Math.max(0, Math.min(maxTranslateY, translateY.value + translationY));
      translateY.value = newY;
    } else if (state === 'end') {
      const velocity = velocityY;
      const currentY = translateY.value;
      
      // Find closest snap point
      let closestIndex = 0;
      let minDistance = Infinity;
      
      snapPointsRef.current.forEach((point, index) => {
        const targetY = SCREEN_HEIGHT - (SCREEN_HEIGHT * point);
        const distance = Math.abs(currentY - targetY);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });
      
      // Velocity-based snap
      if (Math.abs(velocity) > 500) {
        if (velocity < 0 && currentSnap.value > 0) {
          currentSnap.value = Math.max(0, currentSnap.value - 1);
        } else if (velocity > 0 && currentSnap.value < snapPointsRef.current.length - 1) {
          currentSnap.value = Math.min(snapPointsRef.current.length - 1, currentSnap.value + 1);
        }
      } else {
        currentSnap.value = closestIndex;
      }
    }
  };

  const handleBackdropPress = () => {
    if (backdropDismiss && onClose) {
      onClose();
    }
  };

  const sheetTranslateY = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropAnimatedStyle = useAnimatedStyle(() => ({
    opacity: withTiming(backdropOpacity.value, {
      duration: 200,
      easing: Easing.out(Easing.cubic),
    }),
  });

  // Show animation on mount
  useEffect(() => {
    backdropOpacity.value = withTiming(1, { duration: 200, easing: Easing.out(Easing.cubic) });
    return () => {
      backdropOpacity.value = withTiming(0, { duration: 200 });
    };
  }, []);

  return (
    <View style={[STYLES.container, { height: '100%' }]} testID={testID} pointerEvents="box-none">
      {/* Backdrop */}
      <Animated.View
        style={[STYLES.backdrop, backdropAnimatedStyle]}
        onTouchStart={handleBackdropPress}
        pointerEvents="box-none"
      />
      
      {/* Sheet */}
      <Animated.View
        ref={sheetRef}
        style={[STYLES.sheet, { transform: [{ translateY: translateY.value }] }, style]}
        onTouchStart={() => {}}
      >
        {/* Handle indicator */}
        {handleIndicator && (
          <View style={[STYLES.handleContainer, handleStyle]}>
            <Animated.View style={STYLES.handle} />
          </View>
        )}
        
        {/* Close button */}
        {onClose && (
          <TouchableOpacity
            style={STYLES.closeButton}
            onPress={onClose}
            accessibilityLabel="Close bottom sheet"
            accessibilityRole="button"
          >
            <Icon name="x" size={24} color="#6b4831" />
          </TouchableOpacity>
        )}
        
        {/* Content */}
        <View style={[STYLES.content, contentStyle]}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
}

BottomSheet.displayName = 'BottomSheet';

const STYLES = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 300,
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 299,
  },
  sheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    maxHeight: '95%',
  },
  handleContainer: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 8,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#d4a87a',
  },
  content: {
    flex: 1,
    overflow: 'hidden',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    padding: 8,
  },
}

export default BottomSheet;