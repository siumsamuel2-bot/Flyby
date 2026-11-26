/**
 * Firstweeks Design System — EmptyState Component
 * Empty state illustrations and messages
 * React Native + Expo + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, Text, Image, StyleSheet, ViewStyle, TextStyle, ImageStyle, TouchableOpacity } from 'react-native';
import { theme } from '@/theme';
import { Button } from './Button';
import { Icon } from './Icon';

export interface EmptyStateProps {
  /** Illustration source */
  illustration?: ImageSource;
  /** Title */
  title: string;
  /** Description */
  description: string;
  /** Action button */
  action?: {
    label: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  };
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const STYLES = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
  illustration: {
    width: 200,
    height: 200,
    marginBottom: 32,
  },
  title: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '600',
    color: '#6b4831',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#a6784d',
    textAlign: 'center',
    marginBottom: 24,
  },
  action: {
    width: '80%',
    maxWidth: 280,
  },
}

export const EmptyState = ({
  illustration,
  title,
  description,
  action,
  style,
  testID,
  accessibilityLabel,
} = {} as EmptyStateProps) => {
  return (
    <View style={[styles.container, style]} testID={testID} accessibilityLabel={accessibilityLabel}>
      {illustration && (
        <Image
          source={illustration}
          style={STYLES.illustration}
          resizeMode="contain"
          accessibilityRole="image"
          accessibilityLabel={accessibilityLabel}
        />
      )}
      
      <Text style={STYLES.title} numberOfLines={0}>
        {title}
      </Text>
      
      <Text style={STYLES.description} numberOfLines={0}>
        {description}
      </Text>
      
      {action && (
        <Button
          variant={action.variant || 'primary'}
          size="lg"
          style={STYLES.action}
          onPress={action.onPress}
          testID={`${testID}-action`}
        >
          {action.label}
        </Button>
      )}
    </View>
  );
};

EmptyState.displayName = 'EmptyState';

const STYLES = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
  illustration: {
    width: 200,
    height: 200,
    marginBottom: 32,
  },
  title: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '600',
    color: '#6b4831',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#a6784d',
    textAlign: 'center',
    marginBottom: 24,
  },
  action: {
    width: '80%',
    maxWidth: 280,
  },
}

export default EmptyState;