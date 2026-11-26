/**
 * Firstweeks Design System — SearchField Component
 * Search input with suggestions
 * React Native + Expo + TypeScript
 */

import React, { forwardRef, useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, ViewStyle, TextStyle, TouchableOpacity, FlatList, Keyboard } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';
import { Icon } from './Icon';

export interface SearchResult {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
}

export interface SearchFieldProps {
  /** Current value */
  value: string;
  /** Change handler */
  onChangeText: (text: string) => void;
  /** Submit handler */
  onSubmit?: (text: string) => void;
  /** Search results */
  results?: Array<{ id: string; title: string; subtitle?: string; icon?: string }>;
  /** Placeholder text */
  placeholder?: string;
  /** Helper text */
  helperText?: string;
  /** Error message */
  error?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Auto focus */
  autoFocus?: boolean;
  /** Clear on submit */
  clearOnSubmit?: boolean;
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fefaf6',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    minHeight: 48,
  },
  inputContainerFocused: {
    borderColor: '#3b82f6',
    backgroundColor: '#eff6ff',
  },
  inputContainerError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  inputContainerDisabled: {
    backgroundColor: '#f5ddc0',
    borderColor: '#f5ddc0',
  },
  input: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    paddingVertical: 0,
  },
  searchIcon: {
    marginRight: 8,
    color: '#a6784d',
  },
  clearButton: {
    padding: 4,
    marginLeft: 8,
  },
  clearIcon: {
    color: '#a6784d',
  },
  resultsContainer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: 4,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f5ddc0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    maxHeight: 300,
    zIndex: 100,
    marginTop: 4,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5ddc0',
  },
  resultIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fefaf6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  resultContent: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    color: '#6b4831',
  },
  resultSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: '#a6784d',
    marginTop: 2,
  },
  noResults: {
    padding: 24,
    textAlign: 'center',
    color: '#a6784d',
    fontSize: 14,
    lineHeight: 20,
  },
  loadingContainer: {
    padding: 24,
    alignItems: 'center',
  },
  loadingText: {
    color: '#a6784d',
    marginTop: 8,
    fontSize: 14,
  },
}

export const SearchField = ({
  value,
  onChangeText,
  onSubmit,
  results = [],
  placeholder = 'Search...',
  helperText,
  error,
  disabled = false,
  autoFocus = false,
  clearOnSubmit = false,
  style,
  testID,
  accessibilityLabel,
} = {} as SearchFieldProps) => {
  const [showResults, setShowResults] = useState(false);
  const [focused, setFocused] = useState(false);
  const resultsRef = useRef(null);
  
  useEffect(() => {
    if (value && results.length > 0) {
      setShowResults(true);
    } else if (!value) {
      setShowResults(false);
    }
  }, [value, results]);

  useEffect(() => {
    if (autoFocus) {
      setTimeout(() => setFocused(true), 100);
    }
  }, [autoFocus]);

  const handleChange = (text: string) => {
    onChangeText(text);
    setShowResults(text.length > 0 && results.length > 0);
  };

  const handleSubmit = (text: string) => {
    onSubmit?.(text);
    if (clearOnSubmit) {
      onChangeText('');
    }
    Keyboard.dismiss();
    setShowResults(false);
  };

  const handleFocus = () => {
    setFocused(true);
    if (value && results.length > 0) {
      setShowResults(true);
    }
  };

  const handleBlur = () => {
    setTimeout(() => setShowResults(false), 200);
    setFocused(false);
  };

  const handleResultPress = (result: any) => {
    onSubmit?.(result.title);
    setShowResults(false);
    Keyboard.dismiss();
  };

  const handleClear = () => {
    onChangeText('');
    setShowResults(false);
  }

  const isError = !!error;
  const isDisabled = disabled;

  return (
    <View style={style} testID={testID}>
      <TouchableOpacity
        style={[
          styles.inputContainer,
          focused && styles.inputContainerFocused,
          error && styles.inputContainerError,
          disabled && styles.inputContainerDisabled,
        ]}
        onPress={() => !disabled && setShowResults(true)}
      >
        <Icon name="search" size={20} color="#a6784d" style={styles.searchIcon} />
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={handleChange}
          onSubmitEditing={() => handleSubmit(value)}
          onFocus={() => setShowResults(true)}
          onBlur={handleBlur}
          placeholder={placeholder}
          placeholderTextColor="#a6784d"
          disabled={disabled}
          editable={!disabled}
          autoFocus={autoFocus}
          clearButtonMode="never"
          style={styles.input}
          placeholderTextColor="#a6784d"
          onChangeText={handleChange}
          onSubmitEditing={() => onSubmit?.(value)}
          autoFocus={autoFocus}
          autoComplete="off"
          autoCorrect={false}
          spellCheck={false}
          testID={testID}
          accessibilityLabel={accessibilityLabel}
        />
        {value && (
          <TouchableOpacity
            onPress={handleClear}
            accessibilityLabel="Clear search"
            style={styles.clearButton}
          >
            <Icon name="x" size={20} color="#a6784d" style={styles.clearIcon} />
          </TouchableOpacity>
        )}
      </TouchableOpacity>

      {showResults && results.length > 0 && (
        <View style={styles.resultsContainer} testID={`${testID}-results`}>
          <FlatList
            data={results}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => {
                  onSubmit?.(item.title);
                  setShowResults(false);
                }}
                style={styles.resultItem}
              >
                <View style={styles.resultIcon}>
                  <Icon name={item.icon || 'search'} size={20} color="#6b4831" />
                </View>
                <View style={styles.resultContent}>
                  <Text style={styles.resultTitle} numberOfLines={1}>{item.title}</Text>
                  {item.subtitle && <Text style={styles.resultSubtitle}>{item.subtitle}</Text>}
                </View>
              </TouchableOpacity>
            )}
            keyExtractor={(item) => item.id}
          />
        )}
      )}

      {showResults && results.length === 0 && value && (
        <View style={styles.resultsContainer}>
          <Text style={styles.noResults}>No results found</Text>
        </View>
      )}

      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

SearchField.displayName = 'SearchField';

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fefaf6',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    minHeight: 48,
  },
  inputContainerFocused: {
    borderColor: '#3b82f6',
    backgroundColor: '#eff6ff',
  },
  inputContainerError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  inputContainerDisabled: {
    backgroundColor: '#f5ddc0',
    borderColor: '#f5ddc0',
  },
  input: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    paddingVertical: 0,
  },
  searchIcon: {
    marginRight: 8,
    color: '#a6784d',
  },
  clearButton: {
    padding: 4,
    marginLeft: 8,
  },
  clearIcon: {
    color: '#a6784d',
  },
  resultsContainer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: 4,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f5ddc0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    maxHeight: 300,
    zIndex: 100,
    marginTop: 4,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5ddc0',
  },
  resultIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fefaf6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  resultContent: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    color: '#6b4831',
  },
  resultSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: '#a6784d',
    marginTop: 2,
  },
  noResults: {
    padding: 24,
    textAlign: 'center',
    color: '#a6784d',
    fontSize: 14,
    lineHeight: 20,
  },
  loadingContainer: {
    padding: 24,
    alignItems: 'center',
  },
  loadingText: {
    color: '#a6784d',
    marginTop: 8,
    fontSize: 14,
  },
}

export default SearchField;