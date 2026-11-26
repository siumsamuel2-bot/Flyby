/**
 * Firstweeks Design System — TabBar Component
 * Bottom navigation bar
 * React Native + Expo + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';
import { Icon } from './Icon';

export interface TabBarItem {
  id: string;
  label: string;
  icon: string;
  selectedIcon?: string;
  badge?: number | string;
  accessibilityLabel?: string;
}

export interface TabBarProps {
  /** Tab items */
  items: TabBarItem[];
  /** Currently selected tab ID */
  selectedId: string;
  /** Selection change handler */
  onChange: (id: string) => void;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f5ddc0',
    paddingBottom: 8,
    paddingTop: 8,
    paddingHorizontal: 8,
    ...Platform.select({
      ios: { paddingBottom: 20 },
      android: { paddingBottom: 8 },
    }),
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    minHeight: 56,
  },
  iconContainer: {
    position: 'relative',
    marginBottom: 4,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '600',
    color: '#ffffff',
    paddingHorizontal: 2,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '500',
    marginTop: 2,
  },
})

export const TabBar = ({
  items,
  selectedId,
  onChange,
  style,
  testID,
  accessibilityLabel,
} = {} as TabBarProps) => {
  const reduceMotion = useReducedMotion();

  const handlePress = (itemId: string) => {
    if (itemId !== selectedId) {
      onChange(itemId);
    }
  };

  return (
    <View style={[STYLES.container, style]} testID={testID} accessibilityLabel={accessibilityLabel}>
      {items.map((item) => {
        const isSelected = item.id === selectedId;
        
        return (
          <TouchableOpacity
            key={item.id}
            style={STYLES.item}
            onPress={() => handlePress(item.id)}
            accessibilityRole="tab"
            accessibilitySelected={isSelected}
            accessibilityLabel={item.accessibilityLabel || item.label}
            accessibilityState={{ selected: isSelected }}
            testID={`tab-${item.id}`}
            onPress={() => handlePress(item.id)}
          >
            <View style={STYLES.iconContainer}>
              <Icon 
                name={isSelected && item.selectedIcon ? item.selectedIcon : item.icon} 
                size={24} 
                color={isSelected ? '#3b82f6' : '#a6784d'} 
              />
              {item.badge && (
                <View style={STYLES.badge}>
                  <Text style={STYLES.badgeText}>
                    {typeof item.badge === 'number' && item.badge > 99 ? '99+' : item.badge}
                  </Text>
                </View>
              )}
            </View>
            <Text style={[
              STYLES.label,
              { color: isSelected ? '#3b82f6' : '#a6784d' },
            ]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

TabBar.displayName = 'TabBar';

const STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f5ddc0',
    paddingBottom: 8,
    paddingTop: 8,
    paddingHorizontal: 8,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    minHeight: 56,
  },
  iconContainer: {
    position: 'relative',
    marginBottom: 4,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '600',
    color: '#ffffff',
    paddingHorizontal: 2,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '500',
    marginTop: 2,
  },
})

export default TabBar;