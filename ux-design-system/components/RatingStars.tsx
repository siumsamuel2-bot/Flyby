/**
 * Firstweeks Design System — RatingStars Component
 * Star rating display and input
 * React Native + Expo + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { theme } from '@/theme';

export interface RatingStarsProps {
  /** Current rating (0-5, can be decimal) */
  rating: number;
  /** Maximum rating (default 5) */
  maxRating?: number;
  /** Size of stars */
  size?: 'sm' | 'md' | 'lg';
  /** Read-only display (no interaction) */
  readonly?: boolean;
  /** Change handler */
  onChange?: (rating: number) => void;
  /** Show numeric value */
  showValue?: boolean;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const SIZE_CONFIG = {
  sm: { starSize: 16, gap: 2 },
  md: { starSize: 20, gap: 4 },
  lg: { starSize: 28, gap: 6 },
};

const STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  star: {
    marginRight: 2,
  },
  value: {
    marginLeft: 8,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
  },
}

export const RatingStars = ({
  rating,
  maxRating = 5,
  size = 'md',
  readonly = false,
  onChange,
  showValue = false,
  style,
  testID,
  accessibilityLabel,
} = {} as RatingStarsProps) => {
  const sizeConfig = SIZE_CONFIG[size];

  const stars = Array.from({ length: maxRating }, (_, i) => i + 1);

  const handlePress = (index: number) => {
    if (!readonly && onChange) {
      onChange(index + 1);
    }
  };

  return (
    <View style={[styles.container, style]} testID={testID} accessibilityLabel={accessibilityLabel}>
      <View style={{ flexDirection: 'row', gap: 2 }}>
        {stars.map((star, index) => {
          const filled = rating >= index + 1;
          const half = rating >= index + 0.5 && rating < index + 1;
          
          return (
            <TouchableOpacity
              key={index}
              onPress={() => !readonly && onChange?.(index + 1)}
              disabled={readonly}
              activeOpacity={0.8}
              accessibilityRole={readonly ? 'image' : 'button'}
              accessibilityLabel={`${index + 1} stars`}
              accessibilityValue={{ min: 1, max: maxRating, now: rating }}
              accessibilityRole={readonly ? 'image' : 'adjustable'}
            >
              {filled ? (
                <Text style={[styles.star, { fontSize: sizeConfig.starSize }]}>★</Text>
              ) : half ? (
                <Text style={[styles.star, { fontSize: sizeConfig.starSize }]}>★</Text>
              ) : (
                <Text style={[styles.star, { fontSize: sizeConfig.starSize, color: '#f5ddc0' }]}>☆</Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
      {showValue && (
        <Text style={[styles.value, { fontSize: sizeConfig.starSize }]}>
          {rating.toFixed(1)}
        </Text>
      )}
    </View>
  );
};

RatingStars.displayName = 'RatingStars';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  star: {
    marginRight: 2,
  },
  value: {
    marginLeft: 8,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
  },
}

export default RatingStars;