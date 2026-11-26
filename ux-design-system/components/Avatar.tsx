/**
 * Firstweeks Design System — Avatar Component
 * User avatar with fallback initials
 * React Native + Expo + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, Text, Image, StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import { theme } from '@/theme';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'rounded' | 'square';

export interface AvatarProps {
  /** Image source */
  source?: { uri: string } | number;
  /** Fallback initials */
  initials?: string;
  /** Fallback name (used to generate initials) */
  name?: string;
  /** Size variant */
  size?: AvatarSize;
  /** Shape variant */
  shape?: AvatarShape;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const SIZE_CONFIG = {
  xs: { width: 24, height: 24, fontSize: 10 },
  sm: { width: 32, height: 32, fontSize: 12 },
  md: { width: 40, height: 40, fontSize: 14 },
  lg: { width: 56, height: 56, fontSize: 20 },
  xl: { width: 80, height: 80, fontSize: 28 },
};

const SHAPE_RADIUS = {
  circle: 9999,
  rounded: 12,
  square: 0,
};

const STYLES = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  initials: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#d4a87a', // warm-500
  },
  initialsText: {
    fontWeight: '600',
    color: '#ffffff',
  },
}

export const Avatar = forwardRef<View, AvatarProps>(
  (
    {
      source,
      initials,
      name,
      size = 'md',
      shape = 'circle',
      style,
      testID,
      accessibilityLabel,
    } = {} as AvatarProps,
    ref
  ) => {
    const sizeConfig = SIZE_CONFIG[size];
    const borderRadius = SHAPE_RADIUS[shape];

    // Generate initials from name if not provided
    const computedInitials = initials || (name ? name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) : '?');

    return (
      <View
        ref={ref}
        style={[
          STYLES.container,
          {
            width: sizeConfig.width,
            height: sizeConfig.height,
            borderRadius: borderRadius,
          },
          style,
        ]}
        testID={testID}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="image"
      >
        {source ? (
          <Image
            source={source}
            style={[
              STYLES.image,
              {
                width: sizeConfig.width,
                height: sizeConfig.height,
                borderRadius: borderRadius,
              },
            ]}
            resizeMode="cover"
          />
        ) : (
          <View style={[
            STYLES.initials,
            {
              width: sizeConfig.width,
              height: sizeConfig.height,
              borderRadius: borderRadius,
            },
          ]}>
            <Text style={[
              STYLES.initialsText,
              { fontSize: sizeConfig.fontSize },
            ]}>
              {computedInitials}
            </Text>
          </View>
        )}
      </View>
    );
  }
);

Avatar.displayName = 'Avatar';

const STYLES = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  initials: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#d4a87a', // warm-500
  },
  initialsText: {
    fontWeight: '600',
    color: '#ffffff',
  },
}

export default Avatar;