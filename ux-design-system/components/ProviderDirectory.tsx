/**
 * Firstweeks Design System — ProviderDirectory Organism
 * Provider matching and directory component
 * React Native + Expo + TypeScript
 */

import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TouchableOpacity, FlatList, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { theme } from '@/theme';
import { Button } from './Button';
import { Card } from './Card';
import { ProviderCard } from './ProviderCard';
import { Chip } from './Chip';
import { InputField } from './InputField';
import { Icon } from './Icon';
import { BottomSheet } from './BottomSheet';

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
  nextAvailable: string;
  copay?: number;
  offersVirtual: boolean;
  languages: string[];
  slidingScale: boolean;
}

export interface ProviderDirectoryProps {
  /** All providers */
  providers: Array<Provider>;
  /** Selected category */
  selectedCategory: string;
  /** Categories */
  categories: Array<{ id: string; label: string; icon: string }>;
  /** Category change handler */
  onCategoryChange: (categoryId: string) => void;
  /** Warm intro handler */
  onWarmIntro: (providerId: string) => void;
  /** Save handler */
  onSave: (providerId: string) => void;
  /** Share handler */
  onShare: (providerId: string) => void;
  /** Filters */
  filters?: {
    insurance?: string[];
    virtual?: boolean;
    language?: string[];
    gender?: string[];
    specialty?: string[];
  };
  /** Filter change handler */
  onFiltersChange?: (filters: any) => void;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
}

const CATEGORIES = [
  { id: 'sleep', label: 'Sleep', icon: 'moon' },
  { id: 'mood', label: 'Mood', icon: 'heart' },
  { id: 'feeding', label: 'Feeding', icon: 'baby' },
  { id: 'physical', label: 'Body', icon: 'bandage' },
  { id: 'baby', label: 'Baby', icon: 'baby' },
  { id: 'meds', label: 'Meds', icon: 'pill' },
];

const STYLES = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fefaf6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5ddc0',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#6b4831',
  },
  filterButton: {
    padding: 8,
  },
  categoryChips: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  categoryChip: {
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
  categoryChipSelected: {
    backgroundColor: '#dbeafe',
    borderColor: '#3b82f6',
  },
  categoryChipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
  },
  categoryTextSelected: {
    color: '#3b82f6',
  },
  filterSection: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  filterLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    color: '#a6784d',
    marginRight: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: '#fefaf6',
    borderColor: '#f5ddc0',
    minHeight: 32,
  },
  filterChipSelected: {
    backgroundColor: '#dbeafe',
    borderColor: '#3b82f6',
  },
  filterChipText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
    color: '#6b4831',
  },
  filterChipTextSelected: {
    color: '#3b82f6',
  },
  filterChipCount: {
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
  filterChipCountText: {
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '600',
    color: '#ffffff',
    paddingHorizontal: 2,
  },
  searchContainer: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  searchInput: {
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
  searchIcon: {
    marginRight: 8,
    color: '#a6784d',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    paddingVertical: 0,
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultsCount: {
    fontSize: 14,
    lineHeight: 20,
    color: '#a6784d',
  },
  resultsList: {
    paddingBottom: 100,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIllustration: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: '#6b4831',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#a6784d',
    textAlign: 'center',
    marginBottom: 24,
  },
  providerList: {
    paddingBottom: 100,
  },
})

export const ProviderDirectory = ({
  providers,
  selectedCategory,
  onCategoryChange,
  onWarmIntro,
  onSave,
  onShare,
  filters,
  onFiltersChange,
  style,
  testID,
} = {} as ProviderDirectoryProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filtersState, setFiltersState] = useState(filters || {
    insurance: [],
    virtual: false,
    language: [],
    gender: [],
    specialty: [],
  });

  const filteredProviders = useMemo(() => {
    return providers
      .filter(p => p.specialty.toLowerCase() === selectedCategory.toLowerCase())
      .filter(p => !searchQuery || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.credentials.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter(p => {
        if (filtersState.insurance.length > 0 && !filtersState.insurance.some(i => p.insurance.includes(i))) return false;
        if (filtersState.virtual && !p.offersVirtual) return false;
        if (filtersState.language.length > 0 && !filtersState.language.some(l => p.languages.includes(l))) return false;
        if (filtersState.gender.length > 0 && !filtersState.gender.some(g => p.gender === g)) return false;
        if (filtersState.specialty.length > 0 && !filtersState.specialty.some(s => p.specialty === s)) return false;
        return true;
      });
  }, [providers, selectedCategory, searchQuery, filtersState]);

  const handleCategoryChange = (categoryId: string) => {
    onCategoryChange(categoryId);
    setSearchQuery('');
  };

  const handleFilterChange = (newFilters: any) => {
    setFiltersState(newFilters);
    onFiltersChange?.(newFilters);
  };

  const toggleFilter = (category: string, value: string) => {
    const current = filtersState[category as keyof typeof filtersState] || [];
    const newFilters = { ...filtersState };
    if (category === 'virtual') {
      newFilters.virtual = !filtersState.virtual;
    } else {
      const currentArray = newFilters[category as keyof typeof filtersState] as string[];
      newFilters[category as keyof typeof filtersState] = currentArray.includes(value)
        ? currentArray.filter(v => v !== value)
        : [...currentArray, value];
    }
    setFiltersState(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
  };

  const clearFilters = () => {
    setFiltersState({
      insurance: [],
      virtual: false,
      language: [],
      gender: [],
      specialty: [],
    });
    onFiltersChange?.({
      insurance: [],
      virtual: false,
      language: [],
      gender: [],
      specialty: [],
    });
  };

  return (
    <View style={style} testID={testID}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Find Support</Text>
        <TouchableOpacity onPress={() => setShowFilters(!showFilters)} style={styles.filterButton}>
          <Icon name={showFilters ? 'x' : 'filter'} size={24} color="#6b4831" />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TouchableOpacity style={styles.searchInput} onPress={() => {}}>
          <Icon name="search" size={20} color="#a6784d" style={styles.searchIcon} />
          <TextInput
            value={searchQuery}
            onChangeText={handleSearchChange}
            placeholder="Search providers..."
            placeholderTextColor="#a6784d"
            style={styles.searchInput}
            onFocus={() => {}}
            editable={false}
          />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <FlatList
        data={CATEGORIES}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryChips}
        renderItem={({ item }) => {
          const isSelected = item.id === selectedCategory;
          return (
            <TouchableOpacity
              onPress={() => onCategoryChange(item.id)}
              style={[
                styles.categoryChip,
                item.id === selectedCategory && styles.categoryChipSelected,
              ]}
            >
              <View style={styles.categoryChipContent}>
                <Icon name={item.icon} size={16} color={isSelected ? '#3b82f6' : '#6b4831'} style={styles.icon} />
                <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>{item.label}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      {/* Filters */}
      {showFilters && (
        <View style={styles.filterSection}>
          <View style={styles.filterRow}>
            <Text style={styles.filterLabel}>Insurance</Text>
            {['Aetna', 'Cigna', 'Medicaid', 'Blue Cross', 'UnitedHealthcare'].map(ins => (
              <TouchableOpacity
                key={ins}
                onPress={() => toggleFilter('insurance', ins)}
                style={[styles.filterChip, filtersState.insurance.includes(ins) && styles.filterChipSelected]}
              >
                <Text style={[styles.filterChipText, filtersState.insurance.includes(ins) && styles.filterChipTextSelected]}>{ins}</Text>
                {filtersState.insurance.includes(ins) && (
                  <View style={styles.filterChipCount}>
                    <Text style={styles.filterChipCountText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
          
          <View style={styles.filterRow}>
            <Text style={styles.filterLabel}>Virtual</Text>
            <TouchableOpacity
              onPress={() => toggleFilter('virtual', 'true')}
              style={[styles.filterChip, filtersState.virtual && styles.filterChipSelected]}
            >
              <Text style={[styles.filterChipText, filtersState.virtual && styles.filterChipTextSelected]}>Virtual visits</Text>
              {filtersState.virtual && (
                <View style={styles.filterChipCount}>
                  <Text style={styles.filterChipCountText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
          
          <View style={styles.filterRow}>
            <Text style={styles.filterLabel}>Language</Text>
            {['English', 'Spanish', 'Mandarin', 'Arabic'].map(lang => (
              <TouchableOpacity
                key={lang}
                onPress={() => toggleFilter('language', lang)}
                style={[styles.filterChip, filtersState.language.includes(lang) && styles.filterChipSelected]}
              >
                <Text style={[styles.filterChipText, filtersState.language.includes(lang) && styles.filterChipTextSelected]}>{lang}</Text>
                {filtersState.language.includes(lang) && (
                  <View style={styles.filterChipCount}>
                    <Text style={styles.filterChipCountText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
          
          <View style={styles.filterRow}>
            <Text style={styles.filterLabel}>Specialty</Text>
            {['Sleep', 'Mood', 'Lactation', 'Pelvic Floor', 'Nutrition', 'Mental Health'].map(spec => (
              <TouchableOpacity
                key={spec}
                onPress={() => toggleFilter('specialty', spec)}
                style={[styles.filterChip, filtersState.specialty.includes(spec) && styles.filterChipSelected]}
              >
                <Text style={[styles.filterChipText, filtersState.specialty.includes(spec) && styles.filterChipTextSelected]}>{spec}</Text>
                {filtersState.specialty.includes(spec) && (
                  <View style={styles.filterChipCount}>
                    <Text style={styles.filterChipCountText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
          
          {filtersState.insurance.length > 0 || filtersState.virtual || filtersState.language.length > 0 || filtersState.specialty.length > 0 && (
            <TouchableOpacity onPress={clearFilters} style={{ paddingTop: 8 }}>
              <Text style={{ fontSize: 14, color: '#3b82f6', fontWeight: '500' }}>Clear all filters</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Results */}
      <View style={styles.resultsContainer}>
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsCount}>
            {filteredProviders.length} provider{filteredProviders.length !== 1 ? 's' : ''} found
          </Text>
          <TouchableOpacity onPress={() => setShowFilters(!showFilters)} style={styles.filterButton}>
            <Icon name={filteredProviders.length < providers.length ? 'filter' : 'filter-off'} size={20} color="#6b4831" />
          </TouchableOpacity>
        </View>

        {filteredProviders.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIllustration}>
              <Icon name="search" size={64} color="#a6784d" />
            </View>
            <Text style={styles.emptyTitle}>No providers found</Text>
            <Text style={styles.emptyDescription}>
              Try adjusting your filters or search terms
            </Text>
            <Button variant="ghost" size="md" onPress={clearFilters}>Clear filters</Button>
          </View>
        ) : (
          <FlatList
            data={filteredProviders}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.providerList}
            renderItem={({ item }) => (
              <ProviderCard
                provider={item}
                onWarmIntro={() => {}}
                onSave={() => {}}
                onShare={() => {}}
              />
            )}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.providerList}
          />
        )}
      </View>
    </View>
  );
};

ProviderDirectory.displayName = 'ProviderDirectory';

const CATEGORIES = [
  { id: 'sleep', label: 'Sleep', icon: 'moon' },
  { id: 'mood', label: 'Mood', icon: 'heart' },
  { id: 'feeding', label: 'Feeding', icon: 'baby' },
  { id: 'physical', label: 'Body', icon: 'bandage' },
  { id: 'baby', label: 'Baby', icon: 'baby' },
  { id: 'meds', label: 'Meds', icon: 'pill' },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fefaf6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5ddc0',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#6b4831',
  },
  filterButton: {
    padding: 8,
  },
  categoryChips: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  categoryChip: {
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
  categoryChipSelected: {
    backgroundColor: '#dbeafe',
    borderColor: '#3b82f6',
  },
  categoryChipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#6b4831',
  },
  categoryTextSelected: {
    color: '#3b82f6',
  },
  filterSection: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  filterLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    color: '#a6784d',
    marginRight: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: '#fefaf6',
    borderColor: '#f5ddc0',
    minHeight: 32,
  },
  filterChipSelected: {
    backgroundColor: '#dbeafe',
    borderColor: '#3b82f6',
  },
  filterChipText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
    color: '#6b4831',
  },
  filterChipTextSelected: {
    color: '#3b82f6',
  },
  filterChipCount: {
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
  filterChipCountText: {
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '600',
    color: '#ffffff',
    paddingHorizontal: 2,
  },
  searchContainer: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  searchInput: {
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
  searchIcon: {
    marginRight: 8,
    color: '#a6784d',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    paddingVertical: 0,
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultsCount: {
    fontSize: 14,
    lineHeight: 20,
    color: '#a6784d',
  },
  resultsList: {
    paddingBottom: 100,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIllustration: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: '#6b4831',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#a6784d',
    textAlign: 'center',
    marginBottom: 24,
  },
  providerList: {
    paddingBottom: 100,
  },
});

export default ProviderDirectory;