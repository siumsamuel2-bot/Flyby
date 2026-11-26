/**
 * Firstweeks Design System — NavBar Component
 * Top navigation bar
 * React Native + Expo + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import { theme } from '@/theme';
import { Icon } from './Icon';

export interface NavBarProps {
  /** Title */
  title?: string;
  /** Leading element (back button, etc.) */
  leading?: React.ReactNode;
  /** Trailing element (actions, etc.) */
  trailing?: React.ReactNode;
  /** Show bottom border */
  showBorder?: boolean;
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 16,
    paddingBottom: 12,
    backgroundColor: '#ffffff',
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: '#f5ddc0',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#6b4831',
    flex: 1,
    textAlign: 'center',
  },
  leading: {
    paddingRight: 12,
  },
  trailing: {
    paddingLeft: 12,
  },
}

export const NavBar = ({
  title,
  leading,
  trailing,
  showBorder = true,
  style,
  testID,
  accessibilityLabel,
} = {} as NavBarProps) => {
  return (
    <View style={[STYLES.container, showBorder && STYLES.border, style]} testID={testID} accessibilityLabel={accessibilityLabel}>
      {/* Leading */}
      <View style={STYLES.leading}>
        {leading || (
          <TouchableOpacity
            accessibilityLabel="Go back"
            accessibilityRole="button"
            testID="navbar-back"
          >
            <Icon name="chevron-left" size={24} color="#6b4831" />
          </TouchableOpacity>
        )}
      </View>

      {/* Title */}
      {title && (
        <Text style={STYLES.title} numberOfLines={1}>
          {title}
        </Text>
      )}

      {/* Trailing */}
      <View style={STYLES.trailing}>
        {trailing}
      </View>
    </View>
  );
};

NavBar.displayName = 'NavBar';

const STYLES = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 16,
    paddingBottom: 12,
    backgroundColor: '#ffffff',
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: '#f5ddc0',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#6b4831',
    flex: 1,
    textAlign: 'center',
  },
  leading: {
    paddingRight: 12,
  },
  trailing: {
    paddingLeft: 12,
  },
}

export default NavBar;