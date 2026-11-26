/**
 * Firstweeks Design System — EscalationBanner Component
 * Core component for escalation flow
 * Implements design system specifications from figma-file-structure.md
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { forwardRef, useEffect } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, TouchableOpacity, Platform } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring,
  Easing 
} from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';
import { Button } from './Button';
import { Icon } from './Icon';

export type EscalationVariant = 'sleep' | 'mood' | 'feeding' | 'physical' | 'compound';

export interface EscalationAction {
  label: string;
  variant: 'primary' | 'secondary' | 'ghost';
  onPress: () => void;
  testID?: string;
  accessibilityLabel?: string;
}

export interface EscalationBannerProps {
  /** Escalation type - determines visual style */
  variant: EscalationVariant;
  /** Headline text */
  headline: string;
  /** Body text (2-3 lines) */
  body: string;
  /** Action buttons */
  actions: EscalationAction[];
  /** Whether banner can be dismissed */
  dismissible?: boolean;
  /** Dismiss handler */
  onDismiss?: () => void;
  /** Days before re-showing if dismissed */
  showAgainAfterDays?: number;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const VARIANT_CONFIG = {
  sleep: {
    backgroundColor: theme.colors.warm[50],
    borderColor: theme.colors.semantic.warning,
    icon: 'moon',
    iconColor: theme.colors.semantic.warning,
  },
  mood: {
    backgroundColor: theme.colors.primary[50],
    borderColor: theme.colors.primary[300],
    icon: 'heart',
    iconColor: theme.colors.primary[600],
  },
  feeding: {
    backgroundColor: theme.colors.semantic.success + '15',
    borderColor: theme.colors.semantic.success,
    icon: 'baby',
    iconColor: theme.colors.semantic.success,
  },
  physical: {
    backgroundColor: theme.colors.semantic.error + '10',
    borderColor: theme.colors.semantic.error,
    icon: 'bandage',
    iconColor: theme.colors.semantic.error,
  },
  compound: {
    backgroundColor: theme.colors.purple[50],
    borderColor: theme.colors.purple[300],
    icon: 'zap',
    iconColor: theme.colors.purple[600],
  },
};

const STYLES = StyleSheet.create({
  container: {
    borderRadius: theme.radius.md,
    borderWidth: 1,
    padding: theme.space[3],
    marginBottom: theme.space[4],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 8,
  },
  iconContainer: {
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  headline: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    marginBottom: 4,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dismissButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
    zIndex: 1,
  },
});

export const EscalationBanner = forwardRef<View, EscalationBannerProps>(
  (
    {
      variant,
      headline,
      body,
      actions,
      dismissible = true,
      onDismiss,
      style,
      testID,
      accessibilityLabel,
    } = {} as EscalationBannerProps,
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const config = VARIANT_CONFIG[variant];
    
    // Animation values
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(-20);
    const scale = useSharedValue(0.95);
    
    // Entrance animation
    React.useEffect(() => {
      if (reduceMotion) {
        opacity.value = 1;
        translateY.value = 0;
        scale.value = 1;
      } else {
        opacity.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) });
        translateY.value = withSpring(0, { damping: 20, stiffness: 150 });
        scale.value = withSpring(1, { damping: 20, stiffness: 150 });
      }
    }, [reduceMotion]);

    // Pulse animation for subtle attention (respects reduced motion)
    const pulse = useSharedValue(0);
    React.useEffect(() => {
      if (!reduceMotion) {
        pulse.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) });
      }
    }, [reduceMotion]);

    const animatedStyle = useAnimatedStyle(() => ({
      opacity: opacity.value,
      transform: [
        { translateY: translateY.value },
        { scale: scale.value },
      ],
    }), [opacity, translateY, scale]);

    // Accessibility label
    const a11yLabel = accessibilityLabel || `${variant} escalation notice: ${headline}. ${body}`;

    return (
      <Animated.View
        ref={ref}
        style={[
          STYLES.container,
          {
            backgroundColor: config.backgroundColor,
            borderColor: config.borderColor,
          },
        ]}
        style={animatedStyle}
        testID={testID}
        accessibilityRole="alert"
        accessibilityLabel={accessibilityLabel}
        accessibilityLiveRegion="polite"
      >
        {/* Dismiss button */}
        {dismissible && onDismiss && (
          <TouchableOpacity
            style={STYLES.dismissButton}
            onPress={onDismiss}
            accessibilityLabel="Dismiss escalation notice"
            accessibilityRole="button"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Icon name="x" size={20} color={theme.colors.text.tertiary} />
          </TouchableOpacity>
        )}

        {/* Main content */}
        <View style={STYLES.header}>
          <View style={STYLES.iconContainer}>
            <Icon name={config.icon} size={24} color={config.iconColor} />
          </View>
          <View style={STYLES.content}>
            <Text style={[STYLES.headline, { color: theme.colors.text.primary }]}>{headline}</Text>
            <Text style={[STYLES.body, { color: theme.colors.text.secondary }]}>{body}</Text>
          </View>
        </View>

        {/* Actions */}
        <View style={STYLES.actions}>
          {actions.map((action, index) => (
            <Button
              key={`${action.label}-${index}`}
              variant={action.variant}
              size="md"
              onPress={action.onPress}
              testID={action.testID}
              accessibilityLabel={action.accessibilityLabel}
              style={{ flex: 1, minWidth: 120 }}
            >
              {action.label}
            </Button>
          ))}
        </View>
      </Animated.View>
    );
  }
);

EscalationBanner.displayName = 'EscalationBanner';

const STYLES = StyleSheet.create({
  container: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 8,
  },
  iconContainer: {
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  headline: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    marginBottom: 4,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dismissButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
    zIndex: 1,
  },
});

export default EscalationBanner;