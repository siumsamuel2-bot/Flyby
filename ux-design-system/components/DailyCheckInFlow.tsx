/**
 * Firstweeks Design System — DailyCheckInFlow Organism
 * Daily check-in flow component
 * React Native + Expo + TypeScript
 */

import React, { useState, useCallback } from 'react';
import { View, ScrollView, Text, StyleSheet, ViewStyle, TouchableOpacity, FlatList, Keyboard } from 'react-native';
import { theme } from '@/theme';
import { Button } from './Button';
import { Card } from './Card';
import { QuestionCard } from './QuestionCard';
import { ProgressStepper } from './ProgressStepper';
import { EscalationBanner } from './EscalationBanner';
import { EmptyState } from './EmptyState';
import { Icon } from './Icon';
import { Slider } from './Slider';
import { RadioGroup } from './RadioGroup';
import { InputField } from './InputField';

export interface DailyCheckInFlowProps {
  /** Current question index */
  currentQuestion: number;
  /** Total questions */
  totalQuestions: number;
  /** Questions array */
  questions: Array<{
    id: string;
    text: string;
    helperText?: string;
    whyWeAsk?: string;
    input: React.ReactNode;
    optional?: boolean;
  }>;
  /** Current answers */
  answers: Record<string, any>;
  /** Handlers */
  onNext: (value: any) => void;
  onSkip: () => void;
  onBack: () => void;
  onComplete: () => void;
  /** Show escalation banner */
  showEscalation?: boolean;
  /** Escalation data */
  escalationData?: {
    variant: 'sleep' | 'mood' | 'feeding' | 'physical' | 'compound';
    headline: string;
    body: string;
    actions: Array<{ label: string; variant: 'primary' | 'secondary' | 'ghost'; onPress: () => void }>;
    dismissible: boolean;
    onDismiss: () => void;
  };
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5ddc0',
  },
  greeting: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '600',
    color: '#6b4831',
  },
  dayBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  dayText: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    color: '#3b82f6',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 100,
  },
  stepper: {
    marginBottom: 24,
  },
  questionCard: {
    marginBottom: 24,
  },
  escalationBanner: {
    marginBottom: 24,
  },
  completionCard: {
    backgroundColor: '#dbeafe',
    borderWidth: 1,
    borderColor: '#3b82f6',
    borderRadius: 16,
    padding: 24,
    marginTop: 24,
  },
  completionTitle: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#3b82f6',
    marginBottom: 8,
  },
  completionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    marginBottom: 16,
  },
  completionActions: {
    flexDirection: 'row',
    gap: 12,
  },
  insightCard: {
    backgroundColor: '#fefaf6',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  insightTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: '#6b4831',
    marginBottom: 8,
  },
  insightText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6b4831',
    marginBottom: 16,
  },
  insightActions: {
    flexDirection: 'row',
    gap: 12,
  },
})

export const DailyCheckInFlow = ({
  currentQuestion,
  totalQuestions,
  questions,
  answers,
  onNext,
  onSkip,
  onBack,
  onComplete,
  showEscalation = false,
  escalationData,
  style,
  testID,
} = {} as DailyCheckInFlowProps) => {
  const currentQ = questions[currentQuestion];
  const isLast = currentQuestion === totalQuestions - 1;

  const handleNext = (value: any) => {
    onNext(value);
  };

  const handleSkip = () => {
    onSkip();
  };

  const handleBack = () => {
    onBack();
  };

  const handleComplete = () => {
    onComplete();
  };

  const renderQuestion = () => {
    if (!currentQ) return null;

    return (
      <QuestionCard
        questionId={currentQ.id}
        questionText={currentQ.text}
        helperText={currentQ.helperText}
        whyWeAsk={currentQ.whyWeAsk}
        input={currentQ.input}
        progress={{ current: currentQuestion + 1, total: totalQuestions }}
        optional={currentQ.optional}
        onNext={handleNext}
        onSkip={handleSkip}
        onBack={handleBack}
        isLast={isLast}
        testID={`question-${currentQ.id}`}
      />
    );
  };

  return (
    <View style={styles.container} testID={testID}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning, Sarah</Text>
        <View style={styles.dayBadge}>
          <Text style={styles.dayText}>Day 22</Text>
        </View>
      </View>

      {/* Progress Stepper */}
      <ProgressStepper
        steps={Array.from({ length: totalQuestions }, (_, i) => ({ id: i.toString(), label: '' }))}
        currentStep={currentQuestion}
        style={styles.stepper}
      />

      {/* Escalation Banner */}
      {showEscalation && escalationData && (
        <EscalationBanner
          variant={escalationData.variant}
          headline={escalationData.headline}
          body={escalationData.body}
          actions={escalationData.actions}
          dismissible={escalationData.dismissible}
          onDismiss={escalationData.onDismiss}
          style={styles.escalationBanner}
        />
      )}

      {/* Question Card */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent} keyboardShouldPersistTaps="handled">
        {renderQuestion()}
        
        {/* Completion Screen */}
        {currentQuestion >= totalQuestions && (
          <View style={styles.completionCard}>
            <Text style={styles.completionTitle}>✓ Check-in complete!</Text>
            <Text style={styles.completionText}>
              "Sleep's been under 5 hrs for 4 days. That's tough. Want tips or support?"
            </Text>
            <View style={styles.completionActions}>
              <Button variant="secondary" size="lg" onPress={() => {}}>
                See sleep tips
              </Button>
              <Button variant="primary" size="lg" onPress={() => {}}>
                Find help
              </Button>
            </View>
            <Text style={{ fontSize: 14, color: '#a6784d', textAlign: 'center', marginTop: 16 }}>
              Next check-in: Tomorrow 8am
            </Text>
            <Button variant="primary" size="lg" onPress={onComplete} style={{ marginTop: 16 }}>
              Done
            </Button>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

DailyCheckInFlow.displayName = 'DailyCheckInFlow';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fefaf6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5ddc0',
  },
  greeting: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '600',
    color: '#6b4831',
  },
  dayBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  dayText: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    color: '#3b82f6',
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
    marginBottom: 24,
  },
  escalationBanner: {
    marginBottom: 24,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  completionCard: {
    backgroundColor: '#dbeafe',
    borderWidth: 1,
    borderColor: '#3b82f6',
    borderRadius: 16,
    padding: 24,
    marginTop: 24,
  },
  completionTitle: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#3b82f6',
    marginBottom: 8,
  },
  completionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    marginBottom: 16,
  },
  completionActions: {
    flexDirection: 'row',
    gap: 12,
  },
  insightCard: {
    backgroundColor: '#fefaf6',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  insightTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: '#6b4831',
    marginBottom: 8,
  },
  insightText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6b4831',
    marginBottom: 16,
  },
  insightActions: {
    flexDirection: 'row',
    gap: 12,
  },
  container: {
    flex: 1,
    backgroundColor: '#fefaf6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5ddc0',
  },
  greeting: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '600',
    color: '#6b4831',
  },
  dayBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  dayText: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    color: '#3b82f6',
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
  stepper: {
    marginBottom: 24,
  },
  escalationBanner: {
    marginBottom: 24,
  },
  completionCard: {
    backgroundColor: '#dbeafe',
    borderWidth: 1,
    borderColor: '#3b82f6',
    borderRadius: 16,
    padding: 24,
    marginTop: 24,
  },
  completionTitle: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
    color: '#3b82f6',
    marginBottom: 8,
  },
  completionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6b4831',
    marginBottom: 16,
  },
  completionActions: {
    flexDirection: 'row',
    gap: 12,
  },
  insightCard: {
    backgroundColor: '#fefaf6',
    borderWidth: 1,
    borderColor: '#f5ddc0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  insightTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: '#6b4831',
    marginBottom: 8,
  },
  insightText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6b4831',
    marginBottom: 16,
  },
  insightActions: {
    flexDirection: 'row',
    gap: 12,
  },
})

export default DailyCheckInFlow;