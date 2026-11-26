/**
 * Firstweeks Design System — FilterChips Component
 * Horizontal scrollable filter chips
 * React Native + Expo + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, FlatList, TouchableOpacity } from 'react-native';
import { theme } from '@/theme';
import { Icon } from './Icon';

export interface FilterChipOption {
  id: string;
  label: string;
  count?: number;
  icon?: string;
}

export interface FilterChipsProps {
  /** Filter options */
  options: Array<{ id: string; label: string; count?: number; icon?: string }>;
  /** Selected option IDs */
  selectedIds: string[];
  /** Change handler */
  onChange: (selectedIds: string[]) => void;
  /** Allow multiple selection */
  multiple?: boolean;
  /** Label for the group */
  label?: string;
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
    marginBottom: 12,
  },
  chipsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: '#fefaf6',
    borderColor: '#f5ddc0',
    minHeight: 36,
  },
  chipSelected: {
    backgroundColor: '#dbeafe',
    borderColor: '#3b82f6',
  },
  chipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
  },
  chipTextSelected: {
    color: '#3b82f6',
  },
  countBadge: {
    backgroundColor: '#3b82f6',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
  },
  countText: {
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '600',
    color: '#ffffff',
    paddingHorizontal: 2,
  },
  icon: {
    marginRight: 4,
  },
}

export const FilterChips = ({
  options,
  selectedIds,
  onChange,
  multiple = true,
  label,
  style,
  testID,
  accessibilityLabel,
} = {} as FilterChipsProps) => {
  const toggleSelection = (id: string) => {
    const newSelection = multiple
      ? selectedIds.includes(id)
        ? selectedIds.filter((id) => id !== id)
        : [...selectedIds, id]
      : [id];
    onChange(newSelection);
  };

  return (
    <View style={style} testID={testID} accessibilityLabel={accessibilityLabel}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      <FlatList
        data={options}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsContainer}
        renderItem={({ item }) => {
          const isSelected = selectedIds.includes(item.id);
          
          return (
            <TouchableOpacity
              onPress={() => {
                const newSelection = multiple
                  ? selectedIds.includes(item.id)
                    ? selectedIds.filter((id) => id !== item.id)
                    : [...selectedIds, item.id]
                  : [item.id];
                onChange(newSelection);
              }}
              style={[
                styles.chip,
                selectedIds.includes(item.id) && styles.chipSelected,
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected: selectedIds.includes(item.id) }}
              accessibilityLabel={`${item.label}${selectedIds.includes(item.id) ? ', selected' : ''}`}
            >
              <View style={styles.chipContent}>
                {item.icon && (
                  <Icon name={item.icon} size={16} color="#6b4831" style={styles.icon} />
                )}
                <Text style={[
                  styles.chipText,
                  selectedIds.includes(item.id) && styles.chipTextSelected,
                ]}>
                  {item.label}
                </Text>
                {item.count !== undefined && item.count > 0 && (
                  <View style={styles.countBadge}>
                    <Text style={styles.countText}>{item.count}</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

FilterChips.displayName = 'FilterChips';

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
    marginBottom: 12,
  },
  chipsContainer: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 4,
    paddingBottom: 4,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: '#fefaf6',
    borderColor: '#f5ddc0',
    minHeight: 36,
  },
  chipSelected: {
    backgroundColor: '#dbeafe',
    borderColor: '#3b82f6',
  },
  chipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
  },
  chipTextSelected: {
    color: '#3b82f6',
  },
  countBadge: {
    backgroundColor: '#3b82f6',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
  },
  countText: {
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '600',
    color: '#ffffff',
    paddingHorizontal: 2,
  },
  icon: {
    marginRight: 4,
  },
}

export default FilterChips;