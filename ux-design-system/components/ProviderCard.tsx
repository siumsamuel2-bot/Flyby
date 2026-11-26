/**
 * Firstweeks Design System — ProviderCard Component
 * Core component for provider matching flow
 * Implements design system specifications from figma-file-structure.md
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, Text, StyleSheet, ViewStyle, TouchableOpacity, ImageStyle, Image, Platform } from 'react-native';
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
import { Badge } from './Badge';
import { Icon } from './Icon';

export interface Provider {
  id: string;
  name: string;
  credentials: string;
  photoUrl?: string;
  specialty: string;
  badges: string[];
  rating: number;
  reviewCount: number;
  insurance: string[];
  nextAvailable: string; // ISO datetime string
  copay?: number | null;
  offersVirtual: boolean;
  languages: string[];
  slidingScale: boolean;
}

export interface ProviderCardProps {
  provider: Provider;
  /** Warm intro handler */
  onWarmIntro: (providerId: string) => void;
  /** Save handler */
  onSave: (providerId: string) => void;
  /** Share handler */
  onShare: (providerId: string) => void;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const STAR_ICON = 'star';

const BADGE_CONFIG: Record<string, { bg: string; text: string }> = {
  'Firstweeks Vetted': { bg: theme.colors.primary[100], text: theme.colors.primary[700] },
  'Virtual visits': { bg: theme.colors.semantic.success + '15', text: theme.colors.semantic.success },
  'In-Network': { bg: theme.colors.warm[100], text: theme.colors.warm[700] },
  'Evening/Weekend': { bg: theme.colors.purple[100], text: theme.colors.purple[700] },
  'Language': { bg: theme.colors.teal[100], text: theme.colors.teal[700] },
  'Sliding Scale': { bg: theme.colors.orange[100], text: theme.colors.orange[700] },
};

const STYLES = StyleSheet.create({
  container: {
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border.default,
    backgroundColor: theme.colors.background.surface,
    padding: theme.space[4],
    marginBottom: theme.space[4],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.warm[100],
  },
  avatarImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.warm[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitials: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.warm[700],
  },
  info: {
    flex: 1,
    marginTop: 2,
  },
  name: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  credentials: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.text.secondary,
  },
  specialty: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.text.secondary,
    marginTop: 2,
  },
  badgesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
    marginBottom: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.default,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statIcon: {
    marginRight: 4,
  },
  statText: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.text.secondary,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
  },
});

export const ProviderCard = forwardRef<View, ProviderCardProps>(
  (
    {
      provider,
      onWarmIntro,
      onSave,
      onShare,
      style,
      testID,
      accessibilityLabel,
    } = {} as ProviderCardProps,
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    
    const handleWarmIntro = () => {
      onWarmIntro?.(provider.id);
    };

    const handleSave = () => {
      onSave?.(provider.id);
    };

    const handleShare = () => {
      onShare?.(provider.id);
    };

    const formatNextAvailable = (isoString: string) => {
      try {
        const date = new Date(isoString);
        return date.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        });
      } catch {
        return isoString;
      }
    };

    const getInitials = (name: string) => {
      return name
        .split(' ')
        .map(part => part[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    };

    return (
      <View
        ref={ref}
        style={[STYLES.container, style]}
        testID={testID}
        accessibilityLabel={accessibilityLabel || `Provider card for ${provider.name}`}
      >
        {/* Header with avatar and info */}
        <View style={STYLES.header}>
          {/* Avatar */}
          {provider.photoUrl ? (
            <Image
              source={{ uri: provider.photoUrl }}
              style={STYLES.avatarImage}
              resizeMode="cover"
            />
          ) : (
            <View style={STYLES.avatarPlaceholder}>
              <Text style={STYLES.avatarInitials}>
                {getInitials(provider.name)}
              </Text>
            </View>
          )}

          {/* Info */}
          <View style={STYLES.info}>
            <Text style={STYLES.name} numberOfLines={1}>{provider.name}</Text>
            <Text style={STYLES.credentials}>{provider.credentials}</Text>
            <Text style={STYLES.specialty}>{provider.specialty}</Text>
          </View>
        </View>

        {/* Badges */}
        <View style={STYLES.badgesContainer}>
          {provider.badges.map((badge, index) => (
            <Badge
              key={index}
              label={badge}
              variant="custom"
              style={{
                backgroundColor: BADGE_CONFIG[badge]?.bg || theme.colors.primary[100],
              }}
              textStyle={{
                color: BADGE_CONFIG[badge]?.text || theme.colors.primary[700],
              }}
            />
          ))}
        </View>

        {/* Stats */}
        <View style={STYLES.statsContainer}>
          {/* Rating */}
          <View style={STYLES.statItem}>
            <Icon name="star" size={14} color={theme.colors.semantic.warning} style={STYLES.statIcon} />
            <Text style={STYLES.statText}>
              {provider.rating.toFixed(1)} ({provider.reviewCount})
            </Text>
          </View>

          {/* Copay */}
          {provider.copay !== undefined && provider.copay !== null && (
            <View style={STYLES.statItem}>
              <Icon name="dollar-sign" size={14} color={theme.colors.text.tertiary} style={STYLES.statIcon} />
              <Text style={STYLES.statText}>
                ${provider.copay} copay
              </Text>
            </View>
          )}

          {/* Next Available */}
          <View style={STYLES.statItem}>
            <Icon name="clock" size={14} color={theme.colors.text.tertiary} style={STYLES.statIcon} />
            <Text style={STYLES.statText}>
              Next: {formatNextAvailable(provider.nextAvailable)}
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View style={STYLES.actionsContainer}>
          <Button
            variant="primary"
            size="md"
            style={STYLES.actionButton}
            onPress={() => onWarmIntro(provider.id)}
            accessibilityLabel={`Message ${provider.name}`}
            testID={`provider-${provider.id}-warm-intro`}
          >
            Message {provider.name.split(' ')[0]}
          </Button>

          <Button
            variant="secondary"
            size="md"
            style={STYLES.actionButton}
            onPress={() => onSave(provider.id)}
            accessibilityLabel={`Save ${provider.name}`}
            testID={`provider-${provider.id}-save`}
          >
            Save
          </Button>

          <Button
            variant="ghost"
            size="md"
            style={STYLES.actionButton}
            onPress={() => onShare(provider.id)}
            accessibilityLabel={`Share ${provider.name}`}
            testID={`provider-${provider.id}-share`}
          >
            Share
          </Button>
        </View>
      </View>
    );
  }
);

ProviderCard.displayName = 'ProviderCard';

export default ProviderCard;