/**
 * Firstweeks Design System — Tooltip Component
 * Accessible tooltip with hover/focus/long-press triggers
 * Implements design system specifications from figma-file-structure.md
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, TouchableOpacity, Platform, TouchableWithoutFeedback } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring,
  Easing 
} from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right' | 'auto';

export interface TooltipProps {
  /** Tooltip content */
  content: string | React.ReactNode;
  /** Child element to attach tooltip to */
  children: React.ReactElement;
  /** Tooltip position */
  position?: TooltipPosition;
  /** Trigger type */
  trigger?: 'hover' | 'focus' | 'long-press' | 'click';
  /** Delay before showing (ms) */
  delay?: number;
  /** Custom styles */
  style?: ViewStyle;
  /** Content styles */
  contentStyle?: TextStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label for trigger */
  accessibilityLabel?: string;
}

const STYLES = StyleSheet.create({
  container: {
    position: 'relative',
  },
  tooltip: {
    position: 'absolute',
    backgroundColor: '#1f2937', // gray-800
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    maxWidth: 280,
    minWidth: 160,
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  arrow: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderWidth: 6,
    borderStyle: 'solid',
  },
  content: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
  },
}

export const Tooltip = ({
  content,
  children,
  position = 'auto',
  trigger = 'long-press',
  delay = 500,
  style,
  contentStyle,
  testID = 'tooltip',
  accessibilityLabel,
} = {} as TooltipProps) => {
  const reduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);
  
  const triggerRef = useRef<React.Component<any, any>>(null);
  const tooltipRef = useRef<View>(null);
  const showTimeout = useRef<NodeJS.Timeout | null>(null);
  const hideTimeout = useRef<NodeJS.Timeout | null>(null);
  const mounted = useRef(true);

  // Animation
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.9);
  const translateY = useSharedValue(8);

  // Show tooltip
  const show = () => {
    if (hideTimeout.current) clearTimeout(hideTimeout.current);
    showTimeout.current = setTimeout(() => {
      if (!mounted.current) return;
      measureAndShow();
    }, delay);
  };

  const measureAndShow = () => {
    if (!triggerRef.current || !tooltipRef.current) return;
    
    triggerRef.current.measure((x, y, width, height) => {
      tooltipRef.current?.measure((tx, ty, twidth, theight) => {
        if (!mounted.current) return;
        
        let top = 0;
        let left = 0;
        
        // Calculate position based on position prop
        switch (position) {
          case 'top':
            top = -theight - 8;
            left = (width - twidth) / 2;
            break;
          case 'bottom':
            top = height + 8;
            left = (width - twidth) / 2;
            break;
          case 'left':
            top = (height - theight) / 2;
            left = -twidth - 8;
            break;
          case 'right':
            top = (height - theight) / 2;
            left = width + 8;
            break;
          case 'auto':
          default:
            // Default to top if space, otherwise bottom
            if (y - theight - 8 > 0) {
              top = -theight - 8;
            } else {
              top = height + 8;
            }
            left = (width - twidth) / 2;
            break;
        }
        
        setTooltipPosition({ top, left, width: twidth, height: theight });
        setIsVisible(true);
      });
    };
  };

  const hide = () => {
    if (showTimeout.current) clearTimeout(showTimeout.current);
    hideTimeout.current = setTimeout(() => {
      if (mounted.current) {
        setIsVisible(false);
      }
    }, 100);
  };

  const handlePressIn = () => {
    if (trigger === 'long-press' || trigger === 'click') {
      show();
    }
  };

  const handlePressOut = () => {
    if (trigger === 'long-press' || trigger === 'click') {
      hide();
    }
  };

  const handleFocus = () => {
    if (trigger === 'focus') {
      show();
    }
  };

  const handleBlur = () => {
    if (trigger === 'focus') {
      hide();
    }
  };

  const handleHoverIn = () => {
    if (trigger === 'hover') {
      show();
    }
  };

  const handleHoverOut = () => {
    if (trigger === 'hover') {
      hide();
    }
  };

  // Cleanup
  useEffect(() => {
    return () => {
      mounted.current = false;
      if (showTimeout.current) clearTimeout(showTimeout.current);
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
    };
  }, []);

  // Entrance animation
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.9);
  const translateY = useSharedValue(8);

  useEffect(() => {
    if (isVisible) {
      if (reduceMotion) {
        opacity.value = 1;
        scale.value = 1;
        translateY.value = 0;
      } else {
        opacity.value = withTiming(1, { duration: 150, easing: Easing.out(Easing.cubic) });
        scale.value = withSpring(1, { damping: 20, stiffness: 150 });
        translateY.value = withTiming(0, { duration: 200, easing: Easing.out(Easing.cubic) });
      }
    } else {
      if (reduceMotion) {
        opacity.value = 0;
        scale.value = 0.9;
        translateY.value = 8;
      } else {
        opacity.value = withTiming(0, { duration: 100, easing: Easing.in(Easing.cubic) });
        scale.value = withTiming(0.9, { duration: 100, easing: Easing.in(Easing.cubic) });
        translateY.value = withTiming(8, { duration: 100, easing: Easing.in(Easing.cubic) });
      }
    }
  }, [isVisible, reduceMotion]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (showTimeout.current) clearTimeout(showTimeout.current);
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
      mounted.current = false;
    };
  }, []);

  if (!children) return null;

  const child = React.Children.only(children);
  const childProps = child.props as any;

  return (
    <View style={style} testID={testID}>
      {/* Trigger element */}
      <TouchableWithoutFeedback
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onLongPress={trigger === 'long-press' ? show : undefined}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onHoverIn={Platform.OS === 'web' ? handleHoverIn : undefined}
        onHoverOut={Platform.OS === 'web' ? handleHoverOut : undefined}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint="Long press for more information"
      >
        {React.cloneElement(child, {
          ref: triggerRef,
          onPressIn: childProps.onPressIn ? (...args) => { childProps.onPressIn(...args); handlePressIn(); } : handlePressIn,
          onPressOut: childProps.onPressOut ? (...args) => { childProps.onPressOut(...args); handlePressOut(); } : handlePressOut,
          onLongPress: trigger === 'long-press' ? show : (childProps.onLongPress || undefined),
          onFocus: childProps.onFocus ? (...args) => { childProps.onFocus(...args); handleFocus(); } : handleFocus,
          onBlur: childProps.onBlur ? (...args) => { childProps.onBlur(...args); handleBlur(); } : handleBlur,
        )}
      </TouchableWithoutFeedback>

      {/* Tooltip */}
      <Animated.View
        ref={tooltipRef}
        style={[
          STYLES.tooltip,
          {
            opacity: opacity.value,
            transform: [
              { scale: scale.value },
              { translateY: translateY.value },
            ],
          },
          position: 'absolute',
          top: tooltipPosition?.top ?? 0,
          left: tooltipPosition?.left ?? 0,
        ]}
        testID={`${testID}-tooltip`}
        visible={isVisible}
        accessibilityHidden={!isVisible}
      >
        {/* Arrow */}
        <View style={[
          STYLES.arrow,
          position === 'bottom' ? { borderColor: '#1f2937 transparent transparent transparent', top: -6 } :
          position === 'top' ? { borderColor: 'transparent transparent #1f2937 transparent', bottom: -6 } :
          position === 'left' ? { borderColor: 'transparent #1f2937 transparent transparent', right: -6 } :
          position === 'right' ? { borderColor: 'transparent transparent transparent #1f2937', left: -6 } :
          { borderColor: '#1f2937 transparent transparent transparent', top: -6 },
        ]} />
        <Text style={[STYLES.content, contentStyle]}>{content}</Text>
      </Animated.View>
    </View>
  );
}

Tooltip.displayName = 'Tooltip';

const STYLES = StyleSheet.create({
  tooltip: {
    position: 'absolute',
    backgroundColor: '#1f2937',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    maxWidth: 280,
    minWidth: 160,
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  arrow: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderWidth: 6,
    borderStyle: 'solid',
  },
  content: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
  },
}

export default Tooltip;