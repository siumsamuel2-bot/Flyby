/**
 * Firstweeks Design System — QuestionCard Component
 * Core component for daily check-in flow
 * Implements design system specifications from figma-file-structure.md
 * React Native + Expo + Reanimated 3 + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, TouchableOpacity, Platform } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  Easing 
} from 'react-native-reanimated';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { theme } from '@/theme';
import { Button } from './Button';
import { Card } from './Card';
import { Tooltip } from './Tooltip';

export interface QuestionCardProps {
  /** Unique question identifier */
  questionId: string;
  /** Question text */
  questionText: string;
  /** Helper text below question */
  helperText?: string;
  /** "Why we ask" tooltip content */
  whyWeAsk?: string;
  /** Input component (any valid React Native input) */
  input: React.ReactNode;
  /** Progress indicator: current question of total */
  progress?: { current: number; total: number };
  /** Whether question is optional */
  optional?: boolean;
  /** Next button handler */
  onNext: (value: any) => void;
  /** Skip button handler */
  onSkip?: () => void;
  /** Back button handler */
  onBack?: () => void;
  /** Is this the last question? */
  isLast?: boolean;
  /** Custom styles */
  style?: ViewStyle;
  /** Test ID */
  testID?: string;
  /** Accessibility label */
  accessibilityLabel?: string;
}

const STYLES = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.text.tertiary,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
    color: theme.colors.primary[600],
  },
  questionContainer: {
    marginBottom: 24,
  },
  questionText: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '500',
    color: theme.colors.text.primary,
    marginBottom: 8,
  },
  helperText: {
    fontSize: 14,
    lineHeight: 21,
    color: theme.colors.text.secondary,
  },
  whyWeAskButton: {
    marginTop: 8,
    paddingHorizontal: 0,
    paddingVertical: 4,
  },
  whyWeAskText: {
    fontSize: 12,
    lineHeight: 16,
    color: theme.colors.primary[600],
    textDecorationLine: 'underline',
  },
  optionalBadge: {
    fontSize: 12,
    lineHeight: 16,
    color: theme.colors.text.tertiary,
    fontStyle: 'italic',
    marginTop: 4,
  },
  inputContainer: {
    marginBottom: 32,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 'auto',
  },
  button: {
    flex: 1,
  },
  skipButton: {
    flex: 1,
  },
  nextButton: {
    flex: 1,
  },
  lastButton: {
    flex: 1,
  },
});

export const QuestionCard = forwardRef<View, QuestionCardProps>(
  (
    {
      questionId,
      questionText,
      helperText,
      whyWeAsk,
      input,
      progress,
      optional = false,
      onNext,
      onSkip,
      onBack,
      isLast = false,
      style,
      testID,
      accessibilityLabel,
    } = {} as QuestionCardProps,
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    
    // Animation for card entrance
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(16);
    
    React.useEffect(() => {
      if (reduceMotion) {
        opacity.value = 1;
        translateY.value = 0;
      } else {
        opacity.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) });
        translateY.value = withTiming(0, { duration: 300, easing: Easing.out(Easing.cubic) });
      }
    }, [reduceMotion]);

    const cardStyle = useAnimatedStyle(() => ({
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }],
    }), [opacity, translateY]);

    const handleNext = (value: any) => {
      onNext?.(value);
    };

    const handleSkip = () => {
      onSkip?.();
    };

    const handleBack = () => {
      onBack?.();
    };

    return (
      <Animated.View ref={ref} style={[style, cardStyle]} testID={testID} accessibilityLabel={accessibilityLabel}>
        {/* Header with progress and back button */}
        <View style={STYLES.header}>
          {progress && (
            <View style={STYLES.progressContainer}>
              <Text style={STYLES.progressText}>
                {progress.current} of {progress.total}
              </Text>
            </View>
          )}
          {onBack && (
            <TouchableOpacity
              style={STYLES.backButton}
              onPress={() => onBack?.()}
              accessibilityLabel="Go back"
              accessibilityRole="button"
            >
              <Text style={STYLES.backButtonText}>← Back</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Question */}
        <View style={STYLES.questionContainer}>
          <Text style={STYLES.questionText}>{questionText}</Text>
          {helperText && <Text style={STYLES.helperText}>{helperText}</Text>}
          
          {whyWeAsk && (
            <TouchableOpacity
              style={STYLES.whyWeAskButton}
              onPress={() => {} /* Tooltip handled by Tooltip wrapper */}
              accessibilityLabel="Why we ask this question"
              accessibilityRole="button"
            >
              <Text style={STYLES.whyWeAskText}>Why we ask</Text>
            </TouchableOpacity>
          )}
          
          {optional && (
            <Text style={STYLES.optionalBadge}>Optional</Text>
          )}
        </View>

        {/* Input Component */}
        <View style={STYLES.inputContainer} testID={`${testID}-input`}>
          {input}
        </View>

        {/* Button Group */}
        <View style={STYLES.buttonGroup}>
          {onBack && (
            <Button
              variant="ghost"
              size="lg"
              style={STYLES.skipButton}
              onPress={handleBack}
              testID={`${testID}-back`}
            >
              Back
            </Button>
          )}
          
          {onSkip && !isLast && (
            <Button
              variant="ghost"
              size="lg"
              style={STYLES.skipButton}
              onPress={handleSkip}
              testID={`${testID}-skip`}
            >
              Not today
            </Button>
          )}
          
          <Button
            variant="primary"
            size="lg"
            style={isLast ? STYLES.lastButton : STYLES.nextButton}
            onPress={() => { /* Handled by input component */ }}
            testID={`${testID}-next`}
            disabled={false}
          >
            {isLast ? 'Complete' : 'Next →'}
          </Button>
        </View>
      </View>
    );
  }
);

QuestionCard.displayName = 'QuestionCard';

export default QuestionCard;