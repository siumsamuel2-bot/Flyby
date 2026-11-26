/**
 * Firstweeks Design System — OnboardingFlow Organism
 * Complete onboarding flow component
 * React Native + Expo + TypeScript
 */

import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '@/theme';
import { Button } from './Button';
import { Card } from './Card';
import { RadioGroup } from './RadioGroup';
import { InputField } from './InputField';
import { ProgressStepper } from './ProgressStepper';
import { EmptyState } from './EmptyState';
import { Icon } from './Icon';

export interface OnboardingFlowProps {
  /** Current step (0-3) */
  currentStep: number;
  /** Total steps */
  totalSteps: number;
  /** User profile data */
  profile: {
    deliveryType?: 'vaginal' | 'c-section' | 'adoption';
    feedingMethod?: 'ebf' | 'combo' | 'formula' | 'pumping';
    mentalHealth?: {
      phq2: number;
      gad2: number;
      skipped: boolean;
    };
  };
  /** Handlers */
  onDeliveryTypeChange: (type: string) => void;
  onFeedingMethodChange: (method: string) => void;
  onMentalHealthChange: (data: { phq2: number; gad2: number; skipped: boolean }) => void;
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
  onComplete: () => void;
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
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 32,
  },
  stepper: {
    marginBottom: 32,
  },
  stepContainer: {
    marginBottom: 24,
  },
  stepTitle: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '600',
    color: '#6b4831',
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#a6784d',
    marginBottom: 24,
  },
  radioCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fefaf6',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  radioCardSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#dbeafe',
  },
  radioIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d4a87a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    marginTop: 2,
  },
  radioIconSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',
  },
  radioCheck: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  radioContent: {
    flex: 1,
  },
  radioLabel: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    color: '#6b4831',
    marginBottom: 4,
  },
  radioDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#a6784d',
  },
  mentalHealthContainer: {
    marginBottom: 16,
  },
  mentalHealthQuestion: {
    marginBottom: 16,
  },
  mentalHealthLabel: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    color: '#6b4831',
    marginBottom: 12,
  },
  radioGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  radioOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f5ddc0',
    backgroundColor: '#fefaf6',
  },
  radioOptionSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#dbeafe',
  },
  radioOptionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6b4831',
    marginLeft: 8,
  },
  infoCard: {
    backgroundColor: '#fdf6ee',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6b4831',
    flex: 1,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 32,
    marginBottom: 24,
  },
  button: {
    flex: 1,
  },
})

export const OnboardingFlow = ({
  currentStep,
  totalSteps = 4,
  profile,
  onDeliveryTypeChange,
  onFeedingMethodChange,
  onMentalHealthChange,
  onNext,
  onBack,
  onSkip,
  onComplete,
  style,
  testID,
} = {} as OnboardingFlowProps) => {
  const steps = [
    { id: 'profile', label: 'Profile' },
    { id: 'feeding', label: 'Feeding' },
    { id: 'mental', label: 'Mental Health' },
    { id: 'preview', label: 'Preview' },
  ];

  const handleDeliveryChange = (type: string) => {
    onDeliveryTypeChange(type);
  };

  const handleFeedingChange = (method: string) => {
    onFeedingMethodChange(method);
  };

  const handleMentalHealthChange = (phq2: number, gad2: number, skipped: boolean) => {
    onMentalHealthChange({ phq2, gad2, skipped });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>How did you deliver?</Text>
            <Text style={styles.stepSubtitle}>
              This helps us ask the right questions for your recovery.
            </Text>
            
            {['vaginal', 'c-section', 'adoption'].map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.radioCard,
                  profile.deliveryType === type && styles.radioCardSelected,
                ]}
                onPress={() => handleDeliveryChange(type)}
                accessibilityRole="radio"
                accessibilityChecked={profile.deliveryType === type}
              >
                <View style={[
                  styles.radioIcon,
                  profile.deliveryType === type && styles.radioIconSelected,
                ]}>
                  {profile.deliveryType === type && (
                    <Text style={styles.radioCheck}>✓</Text>
                  )}
                </View>
                <View style={styles.radioContent}>
                  <Text style={styles.radioLabel}>
                    {type === 'vaginal' ? 'Vaginal birth' : type === 'c-section' ? 'C-section' : 'Adoption / Surrogacy'}
                  </Text>
                  <Text style={styles.radioDescription}>
                    {type === 'vaginal' ? 'Includes assisted delivery' : type === 'c-section' ? 'Planned or emergency' : 'Different recovery journey'}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        );
      
      case 1:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>How is feeding going?</Text>
            <Text style={styles.stepSubtitle}>
              No judgment—just helps us tailor your check-ins.
            </Text>
            
            {['ebf', 'combo', 'formula', 'pumping'].map((method) => (
              <TouchableOpacity
                key={method}
                style={[
                  styles.radioCard,
                  profile.feedingMethod === method && styles.radioCardSelected,
                ]}
                onPress={() => handleFeedingChange(method)}
                accessibilityRole="radio"
                accessibilityChecked={profile.feedingMethod === method}
              >
                <View style={[
                  styles.radioIcon,
                  profile.feedingMethod === method && styles.radioIconSelected,
                ]}>
                  {profile.feedingMethod === method && (
                    <Text style={styles.radioCheck}>✓</Text>
                  )}
                </View>
                <View style={styles.radioContent}>
                  <Text style={styles.radioLabel}>
                    {method === 'ebf' ? 'Exclusive breastfeeding' :
                     method === 'combo' ? 'Combo (breast + formula)' :
                     method === 'formula' ? 'Exclusive formula' : 'Pumping / Bottle feeding'}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        );
      
      case 2:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>How have you been feeling?</Text>
            <Text style={styles.stepSubtitle}>
              This stays private. We use it to personalize—not to diagnose.
            </Text>
            
            <Text style={styles.mentalHealthLabel}>Over the past 2 weeks:</Text>
            
            <View style={styles.mentalHealthQuestion}>
              <Text style={styles.mentalHealthLabel}>Little interest or pleasure in doing things?</Text>
              <View style={styles.radioGroup}>
                {['Not at all', 'Several days', 'More than half', 'Nearly daily'].map((option, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.radioOption,
                      profile.mentalHealth?.phq2 === index && styles.radioOptionSelected,
                    ]}
                    onPress={() => handleMentalHealthChange(
                      index, profile.mentalHealth?.gad2 || 0, false
                    )}
                    accessibilityRole="radio"
                    accessibilityChecked={profile.mentalHealth?.phq2 === index}
                  >
                    <Text style={styles.radioOptionText}>{option}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.mentalHealthQuestion}>
              <Text style={styles.mentalHealthLabel}>Feeling down, depressed, or hopeless?</Text>
              <View style={styles.radioGroup}>
                {['Not at all', 'Several days', 'More than half', 'Nearly daily'].map((option, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.radioOption,
                      profile.mentalHealth?.phq2 === index && styles.radioOptionSelected,
                    ]}
                    onPress={() => handleMentalHealthChange(
                      profile.mentalHealth?.phq2 || 0, index, false
                    )}
                    accessibilityRole="radio"
                    accessibilityChecked={profile.mentalHealth?.phq2 === index}
                  >
                    <Text style={styles.radioOptionText}>{option}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.infoCard}>
              <Icon name="info" size={20} color="#3b82f6" style={{ marginTop: 2 }} />
              <Text style={styles.infoText}>
                Many moms feel this way. You&apos;re not alone. 
                <Text onPress={() => {}} style={{ textDecorationLine: 'underline' }}>Resources</Text>
              </Text>
            </View>
            
            <View style={styles.buttonGroup}>
              <Button variant="ghost" size="lg" style={styles.button} onPress={onSkip}>
                Skip for now
              </Button>
              <Button variant="primary" size="lg" style={styles.button} onPress={onNext}>
                Continue
              </Button>
            </View>
          </View>
        );
      
      case 3:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Your personalized check-ins</Text>
            <Text style={styles.stepSubtitle}>
              Takes ~2 minutes daily. Adjust anytime in Settings.
            </Text>
            
            <View style={styles.previewList}>
              {profile.deliveryType === 'c-section' && (
                <View style={styles.previewItem}>
                  <Text style={{ fontSize: 16, color: '#6b4831' }}>✓ Incision healing</Text>
                </View>
              )}
              {profile.feedingMethod === 'ebf' && (
                <View style={styles.previewItem}>
                  <Text style={{ fontSize: 16, color: '#6b4831' }}>✓ Feeding & latch comfort</Text>
                </View>
              )}
              <View style={styles.previewItem}>
                <Text style={{ fontSize: 16, color: '#6b4831' }}>✓ Sleep & energy</Text>
              </View>
              {profile.mentalHealth?.phq2 && profile.mentalHealth.phq2 > 0 && (
                <View style={styles.previewItem}>
                  <Text style={{ fontSize: 16, color: '#6b4831' }}>✓ Mood check (weekly)</Text>
                </View>
              )}
              {profile.deliveryType === 'c-section' && (
                <View style={styles.previewItem}>
                  <Text style={{ fontSize: 16, color: '#6b4831' }}>✓ Bowel function & pain</Text>
                </View>
              )}
            </View>
            
            <Text style={{ fontSize: 14, color: '#a6784d', textAlign: 'center', marginTop: 16 }}>
              Takes ~2 minutes daily. Adjust anytime in Settings.
            </Text>
            
            <View style={styles.buttonGroup}>
              <Button variant="secondary" size="lg" onPress={onBack}>Back</Button>
              <Button variant="primary" size="lg" onPress={onComplete}>Start Day 1 Check-in</Button>
            </View>
          </View>
        );
      
      default:
        return null;
    }
  };

  return (
    <View style={style} testID={testID}>
      <ProgressStepper
        steps={steps}
        currentStep={currentStep}
        style={styles.stepper}
      />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
        {renderStep()}
      </ScrollView>
    </View>
  );
};

OnboardingFlow.displayName = 'OnboardingFlow';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fefaf6',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 100,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  stepper: {
    marginBottom: 32,
  },
  stepContainer: {
    marginBottom: 24,
  },
  stepTitle: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '600',
    color: '#6b4831',
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#a6784d',
    marginBottom: 24,
  },
  radioCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fefaf6',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  radioCardSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#dbeafe',
  },
  radioIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d4a87a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    marginTop: 2,
  },
  radioIconSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',
  },
  radioCheck: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  radioContent: {
    flex: 1,
  },
  radioLabel: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    color: '#6b4831',
    marginBottom: 4,
  },
  radioDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#a6784d',
  },
  mentalHealthContainer: {
    marginBottom: 16,
  },
  mentalHealthQuestion: {
    marginBottom: 16,
  },
  mentalHealthLabel: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    color: '#6b4831',
    marginBottom: 12,
  },
  radioGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  radioOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f5ddc0',
    backgroundColor: '#fefaf6',
    minWidth: 140,
  },
  radioOptionSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#dbeafe',
  },
  radioOptionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6b4831',
    marginLeft: 8,
  },
  mentalHealthLabel: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    color: '#6b4831',
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#fdf6ee',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6b4831',
    flex: 1,
  },
  previewList: {
    marginBottom: 24,
  },
  previewItem: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#fefaf6',
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#f5ddc0',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 32,
    marginBottom: 24,
  },
  button: {
    flex: 1,
  },
}

export default OnboardingFlow;