/**
 * Firstweeks Design System — EscalationFlow Organism
 * Complete escalation flow component
 * React Native + Expo + TypeScript
 */

import React, { useState } from 'react';
import { View, ScrollView, Text, StyleSheet, ViewStyle, TouchableOpacity, FlatList } from 'react-native';
import { theme } from '@/theme';
import { Button } from './Button';
import { Card } from './Card';
import { EscalationBanner } from './EscalationBanner';
import { ProviderCard } from './ProviderCard';
import { EmptyState } from './EmptyState';
import { Icon } from './Icon';
import { Card as CardComponent } from './Card';

export interface EscalationFlowProps {
  /** Escalation type */
  variant: 'sleep' | 'mood' | 'feeding' | 'physical' | 'compound';
  /** Current step (0: banner, 1: support, 2: providers, 3: confirmation) */
  currentStep: number;
  /** Handlers */
  onActionPress: (action: string) => void;
  onBack: () => void;
  onComplete: () => void;
  /** Providers data */
  providers?: Array<{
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
  }>;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
}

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
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
    color: '#3b82f6',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#6b4831',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 100,
  },
  supportCard: {
    marginBottom: 24,
  },
  supportTitle: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#6b4831',
    marginBottom: 16,
  },
  supportBody: {
    fontSize: 16,
    lineHeight: 24,
    color: '#a6784d',
    marginBottom: 24,
  },
  tipCard: {
    backgroundColor: '#fefaf6',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  tipIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  tipTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: '#6b4831',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#a6784d',
    flex: 1,
  },
  tipLink: {
    color: '#3b82f6',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: '#6b4831',
    marginBottom: 16,
  },
  ctaButton: {
    marginTop: 24,
  },
  providerCard: {
    marginBottom: 16,
  },
  confirmationCard: {
    backgroundColor: '#d1fae5',
    borderWidth: 1,
    borderColor: '#10b981',
    borderRadius: 16,
    padding: 24,
  },
  confirmationTitle: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#10b981',
    marginBottom: 8,
  },
  confirmationText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    marginBottom: 16,
  },
  tipList: {
    marginTop: 16,
    marginBottom: 16,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 8,
  },
  tipBullet: {
    color: '#10b981',
    fontSize: 16,
    lineHeight: 22,
  },
  tipItemText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6b4831',
    flex: 1,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  button: {
    flex: 1,
  },
}

export const EscalationFlow = ({
  variant,
  currentStep,
  onActionPress,
  onBack,
  onComplete,
  providers = [],
  style,
  testID,
} = {} as EscalationFlowProps) => {
  const VARIANT_CONFIG = {
    sleep: {
      icon: 'moon',
      title: 'Sleep Support',
      color: '#f59e0b',
      bg: '#fefaf6',
      tips: [
        { title: '90-minute cycles', text: 'Wake at cycle end, not middle. Try 4.5 or 6h.', icon: 'moon' },
        { title: 'Safe co-sleeping', text: 'AAP guidelines if you bed-share.', icon: 'baby' },
        { title: 'Partner shift plan', text: '"You take 10pm-2am, I\'ll take 2am-6am"', icon: 'users' },
      ],
      ctaText: 'Find a sleep specialist',
      ctaAction: 'find_specialist',
    },
    mood: {
      icon: 'heart',
      title: 'Mood Support',
      color: '#3b82f6',
      bg: '#dbeafe',
      tips: [
        { title: '5-minute breathing', text: 'Box breathing: 4-4-4-4', icon: 'wind' },
        { title: 'Grounding technique', text: '5-4-3-2-1 senses', icon: 'hand' },
        { title: 'Micro-journaling', text: '3 things: good, hard, grateful', icon: 'edit' },
      ],
      ctaText: 'Find a therapist',
      ctaAction: 'find_therapist',
    },
    feeding: {
      icon: 'baby',
      title: 'Feeding Help',
      color: '#10b981',
      bg: '#d1fae5',
      tips: [
        { title: 'Latch check', text: 'Chin to breast, nose free, wide mouth', icon: 'baby' },
        { title: 'Cluster feeding', text: 'Normal in evenings, offer frequently', icon: 'moon' },
        { title: 'Pain relief', text: 'Nipple cream, hydrogel pads, air dry', icon: 'heart' },
      ],
      ctaText: 'Find lactation help',
      ctaAction: 'find_lactation',
    },
    physical: {
      icon: 'bandage',
      title: 'Physical Recovery',
      color: '#ef4444',
      bg: '#fef2f2',
      tips: [
        { title: 'Incision care', text: 'Keep clean, dry, watch for redness', icon: 'bandage' },
        { title: 'Bowel support', text: 'Stool softener, hydration, movement', icon: 'droplet' },
        { title: 'Pain management', text: 'Stay ahead of pain, don\'t wait', icon: 'pill' },
      ],
      ctaText: 'Contact provider',
      ctaAction: 'contact_provider',
    },
    compound: {
      icon: 'zap',
      title: 'Multiple Concerns',
      color: '#8b5cf6',
      bg: '#f5f0ff',
      tips: [
        { title: 'Prioritize sleep', text: 'Even 90-min cycles help', icon: 'moon' },
        { title: 'Reach out', text: 'You don\'t have to do this alone', icon: 'phone' },
        { title: 'Small steps', text: 'One thing at a time', icon: 'footprints' },
      ],
      ctaText: 'Get comprehensive help',
      ctaAction: 'comprehensive_help',
    },
  };

  const config = VARIANT_CONFIG[variant];

  const renderStep0 = () => (
    <View>
      <Card variant="alert" style={{ marginBottom: 24 }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
          <Icon name={config.icon === 'moon' ? 'moon' : config.icon === 'heart' ? 'heart' : config.icon === 'baby' ? 'baby' : config.icon === 'bandage' ? 'bandage' : 'zap'} size={24} color={config.color} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#6b4831', marginBottom: 4 }}>
              {config.icon === 'moon' ? "Sleep's been rough lately" : 
               config.icon === 'heart' ? "Mood's been heavy lately" :
               config.icon === 'baby' ? "Feeding's been tough lately" :
               config.icon === 'bandage' ? "Body's been hurting lately" :
               "Things have been tough lately"}
            </Text>
            <Text style={{ fontSize: 15, lineHeight: 22, color: '#a6784d' }}>
              {config.icon === 'moon' ? "5 nights under 4 hours is a lot to carry." :
               config.icon === 'heart' ? "A few heavy days in a row is a lot to carry." :
               config.icon === 'baby' ? "Feeding pain 2 days straight is a lot to carry." :
               config.icon === 'bandage' ? "Pain and discomfort piling up is a lot to carry." :
               "Multiple things piling up is a lot to carry."} Want to talk about it?
            </Text>
          </View>
        </View>
      </Card>
      
      <View style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}>
        <Button variant="primary" size="lg" onPress={() => {}}>Talk about {variant}</Button>
        <Button variant="ghost" size="lg" onPress={() => {}}>Not now</Button>
      </View>
    </View>
  );

  const renderStep1 = () => (
    <View>
      <Text style={styles.supportTitle}>{config.title}</Text>
      <Text style={styles.supportBody}>
        {config.icon === 'moon' ? "Sleep deprivation is real. Here are things that help:" :
         config.icon === 'heart' ? "Mood changes are common. Here are things that help:" :
         config.icon === 'baby' ? "Feeding challenges are real. Here are things that help:" :
         config.icon === 'bandage' ? "Physical recovery is hard. Here are things that help:" :
         "Multiple things are going on. Here are things that help:"}
      </Text>
      
      {config.tips.map((tip, index) => (
        <View key={index} style={styles.tipCard}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
            <Text style={styles.tipIcon}>💡</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.tipTitle}>{tip.title}</Text>
              <Text style={styles.tipText}>{tip.text}</Text>
            </View>
          </View>
        </View>
      ))}
      
      <Button
        variant="primary"
        size="lg"
        style={styles.ctaButton}
        onPress={() => {}}
      >
        {config.ctaText}
      </Button>
      
      <Button
        variant="ghost"
        size="lg"
        style={{ marginTop: 12 }}
        onPress={() => {}}
      >
        Back to check-in
      </Button>
    </View>
  );

  const renderStep2 = () => (
    <View>
      <Text style={styles.sectionTitle}>Sleep Specialists</Text>
      <Text style={{ fontSize: 14, color: '#a6784d', marginBottom: 16 }}>
        Showing 4 virtual providers accepting Aetna, available this week
      </Text>
      
      <FlatList
        data={[
          { id: '1', name: 'Dr. Sarah Chen', credentials: 'PMHNP · Perinatal Specialist', badges: ['Firstweeks Vetted', 'Virtual visits', 'In-network: Aetna'], rating: 4.9, reviewCount: 127, nextAvailable: 'Tomorrow 2pm', copay: 0, insurance: 'Aetna' },
          { id: '2', name: 'Jamie Rivera, LCSW', credentials: 'CBT-I for Insomnia', badges: ['Firstweeks Vetted', 'Virtual visits', 'In-network: Aetna'], rating: 4.8, reviewCount: 89, nextAvailable: 'Today 6pm', copay: 25, insurance: 'Aetna' },
          { id: '3', name: 'Dr. Maria Santos', credentials: 'MD · Sleep Medicine', badges: ['Firstweeks Vetted', 'Virtual visits', 'In-network: Aetna, Cigna'], rating: 4.7, reviewCount: 56, nextAvailable: 'Friday 10am', copay: 0, insurance: 'Aetna, Cigna' },
          { id: '4', name: 'Priya Patel, NP', credentials: 'PMHNP · Perinatal Sleep', badges: ['Firstweeks Vetted', 'Virtual visits', 'In-network: Medicaid'], rating: 4.9, reviewCount: 203, nextAvailable: 'Thursday 2pm', copay: 0, insurance: 'Medicaid' },
        ]}
        renderItem={({ item }) => (
          <View style={styles.providerCard}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
              <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: '#d4a87a', justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 20, fontWeight: '600', color: '#ffffff' }}>{item.name.split(' ').map(p => p[0]).join('').slice(0, 2)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: '#6b4831' }}>{item.name}</Text>
                <Text style={{ fontSize: 13, color: '#a6784d' }}>{item.credentials}</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                  {item.badges.map((badge, i) => (
                    <View key={i} style={{ backgroundColor: '#dbeafe', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2 }}>
                      <Text style={{ fontSize: 11, color: '#3b82f6', fontWeight: '500' }}>{badge}</Text>
                    </View>
                  ))}
                </View>
                <Text style={{ fontSize: 13, color: '#a6784d', marginTop: 4 }}>⭐ {item.rating} ({item.reviewCount} reviews)</Text>
                <Text style={{ fontSize: 13, color: '#a6784d' }}>💰 ${item.copay === 0 ? '0' : item.copay} copay ({item.insurance})</Text>
                <Text style={{ fontSize: 13, color: '#a6784d' }}>🕐 Next: {item.nextAvailable}</Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
                <Button variant="primary" size="md" style={{ flex: 1 }} onPress={() => {}}>Message {item.name.split(' ')[0]}</Button>
                <Button variant="secondary" size="md" onPress={() => {}}>Save</Button>
                <Button variant="ghost" size="md" onPress={() => {}}>Share</Button>
              </View>
            </View>
        )}
        keyExtractor={(item) => item.id}
      />
      
      <View style={styles.buttonGroup}>
        <Button variant="ghost" size="lg" onPress={() => {}}>Back to tips</Button>
        <Button variant="primary" size="lg" onPress={() => {}}>View all specialists</Button>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View>
      <View style={styles.confirmationCard}>
        <Text style={styles.confirmationTitle}>✓ Message sent to Dr. Chen</Text>
        <Text style={styles.confirmationText}>
          She usually replies within 4 hours. You'll get a notification.
        </Text>
        <View style={styles.tipList}>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipItemText}>Try the 90-min cycle tip</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipItemText}>Ask partner for a 4hr shift</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipItemText}>Text CRISIS to 741741 anytime</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.buttonGroup}>
        <Button variant="secondary" size="lg" onPress={() => {}}>Back to providers</Button>
        <Button variant="primary" size="lg" onPress={() => {}}>Back to check-in</Button>
      </View>
    </View>
  );

  const renderStep = () => {
    switch (currentStep) {
      case 0: return renderStep0();
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      default: return null;
    }
  };

  return (
    <View style={style} testID={testID}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Sleep Support</Text>
        <View style={{ width: 48 }} />
      </View>
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
        {renderStep()}
      </ScrollView>
    </View>
  );
};

EscalationFlow.displayName = 'EscalationFlow';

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
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
    color: '#3b82f6',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#6b4831',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 100,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  supportCard: {
    marginBottom: 24,
  },
  supportTitle: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#6b4831',
    marginBottom: 16,
  },
  supportBody: {
    fontSize: 16,
    lineHeight: 24,
    color: '#a6784d',
    marginBottom: 24,
  },
  tipCard: {
    backgroundColor: '#fefaf6',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  tipIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  tipTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: '#6b4831',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#a6784d',
    flex: 1,
  },
  tipLink: {
    color: '#3b82f6',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: '#6b4831',
    marginBottom: 16,
  },
  ctaButton: {
    marginTop: 24,
  },
  providerCard: {
    marginBottom: 16,
  },
  confirmationCard: {
    backgroundColor: '#d1fae5',
    borderWidth: 1,
    borderColor: '#10b981',
    borderRadius: 16,
    padding: 24,
  },
  confirmationTitle: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#10b981',
    marginBottom: 8,
  },
  confirmationText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    marginBottom: 16,
  },
  tipList: {
    marginTop: 16,
    marginBottom: 16,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 8,
  },
  tipBullet: {
    color: '#10b981',
    fontSize: 16,
    lineHeight: 22,
  },
  tipItemText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6b4831',
    flex: 1,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  button: {
    flex: 1,
  },
}

export default EscalationFlow;