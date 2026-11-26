/**
 * Firstweeks Design System — Slider Component
 * Range input for numeric values
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { forwardRef, useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, PanResponder, ImageStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSpring, Easing, interpolate } from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';

export interface SliderProps {
  /** Current value */
  value: number;
  /** Change handler */
  onChange: (value: number) => void;
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step increment */
  step?: number;
  /** Value labels at min, middle, max */
  labels?: { min: string; mid?: string; max: string };
  /** Label for the slider */
  label?: string;
  /** Helper text */
  helperText?: string;
  /** Error message */
  error?: string;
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
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
    marginBottom: 8,
  },
  requiredMark: {
    color: '#ef4444',
    marginLeft: 2,
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  track: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#f5ddc0',
    position: 'relative',
  },
  trackFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    borderRadius: 2,
    backgroundColor: '#3b82f6',
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10,
  },
  thumbInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: 8,
  },
  labelText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#a6784d',
  },
  errorText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#ef4444',
    marginTop: 4,
  },
}

export const Slider = ({
  value,
  onChange,
  min = 0,
  max = 10,
  step = 1,
  labels,
  label,
  helperText,
  error,
  disabled = false,
  style,
  testID,
  accessibilityLabel,
} = {} as SliderProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const trackWidthRef = useRef(0);
  const [trackWidth, setTrackWidth] = useState(0);
  
  const reduceMotion = useReducedMotion();
  const thumbX = useSharedValue(0);
  const pressed = useSharedValue(false);
  
  // Calculate percentage from value
  const percentage = (value - min) / (max - min);
  
  // Update thumb position when value changes
  useEffect(() => {
    if (trackWidth > 0) {
      const x = percentage * trackWidth;
      thumbX.value = withTiming(x, { duration: 150, easing: Easing.out(Easing.cubic) });
    }
  }, [value, trackWidth]);
  
  // Pan responder for dragging
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled,
      onMoveShouldSetPanResponder: () => !disabled,
      onPanResponderGrant: () => {
        setIsDragging(true);
        pressed.value = withSpring(1.1, { damping: 20, stiffness: 150 });
      },
      onPanResponderMove: (_, gesture) => {
        if (trackWidth === 0) return;
        
        const newX = Math.max(0, Math.min(trackWidth, thumbX.value + gesture.dx));
        thumbX.value = withTiming(newX, { duration: 0 });
        
        // Calculate new value
        const newPercentage = newX / trackWidth;
        const newValue = min + newPercentage * (max - min);
        const steppedValue = Math.round(newValue / step) * step;
        const clampedValue = Math.max(min, Math.min(max, steppedValue));
        
        onChange(clampedValue);
      },
      onPanResponderRelease: () => {
        setIsDragging(false);
      },
    }).current;

  // Animation for thumb press
  const pressedAnim = useSharedValue(0);
  
  // Value label animation
  const showValue = useSharedValue(false);
  
  const trackWidthMeasure = (event: any) => {
    setTrackWidth(event.nativeEvent.layout.width);
  };

  const thumbAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: thumbX.value - 12 }],
  }), [thumbX]);

  const pressedAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressedAnim.value }],
  }), [pressedAnim]);

  return (
    <View style={[styles.container, style]} testID={testID}>
      {label && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>
            {label}
          </Text>
        </View>
      )}
      
      <View style={styles.sliderContainer}>
        <View
          style={styles.track}
          onLayout={trackWidthMeasure}
        >
          {/* Filled track */}
          <Animated.View
            style={[
              styles.trackFill,
              { width: thumbX },
            ]}
          />
          
          {/* Thumb */}
          <TouchableOpacity
            {...panResponder.current.panHandlers}
            style={[
              styles.thumb,
              { left: thumbX },
            ]}
            onPressIn={() => {
              pressed.value = withSpring(1.1, { damping: 20, stiffness: 150 });
            }}
            onPressOut={() => {
              pressed.value = withSpring(1, { damping: 20, stiffness: 150 });
            }}
            activeOpacity={1}
            accessibilityRole="adjustable"
            accessibilityLabel={accessibilityLabel || label}
            accessibilityValue={{ min, max, now: value }}
            accessibilityState={{ disabled }}
            onPressIn={() => { pressed.value = withSpring(1.1, { damping: 20, stiffness: 150 }); }}
            onPressOut={() => { pressed.value = withSpring(1, { damping: 20, stiffness: 150 }); }}
          >
            <Animated.View style={[
              styles.thumb,
              { transform: [{ scale: pressedAnim }] },
            ]}>
              <View style={styles.thumbInner} />
            </Animated.View>
          </TouchableOpacity>
        </View>
        
        {labels && (
          <View style={styles.labels}>
            <Text style={styles.labelText}>{labels.min}</Text>
            {labels.mid && <Text style={styles.labelText}>{labels.mid}</Text>}
            <Text style={styles.labelText}>{labels.max}</Text>
          </View>
        )}
      </View>
      
      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

Slider.displayName = 'Slider';

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  track: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#f5ddc0',
    position: 'relative',
  },
  trackFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    borderRadius: 2,
    backgroundColor: '#3b82f6',
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10,
  },
  thumbInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: 8,
  },
  labelText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#a6784d',
  },
  errorText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#ef4444',
    marginTop: 4,
  },
};

export default Slider;