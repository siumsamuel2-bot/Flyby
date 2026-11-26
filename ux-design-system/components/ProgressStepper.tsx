/**
 * Firstweeks Design System — ProgressStepper Component
 * Multi-step progress indicator
 * React Native + Expo + TypeScript
 */

import React, { forwardRef } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { theme } from '@/theme';

export interface ProgressStepperProps {
  /** Steps */
  steps: Array<{ id: string; label: string; icon?: string }>;
  /** Current step index (0-based) */
  currentStep: number;
  /** Show progress line */
  showProgress?: boolean;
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
    alignItems: 'flex-start',
  },
  progressLineContainer: {
    position: 'absolute',
    top: 16,
    left: '8%',
    right: '8%',
    height: 2,
    zIndex: -1,
  },
  progressLine: {
    position: 'absolute',
    top: 16,
    left: '50%',
    right: '50%',
    height: 2,
    backgroundColor: '#f5ddc0',
    zIndex: -1,
  },
  progressLineActive: {
    backgroundColor: '#3b82f6',
  },
  progressLineCompleted: {
    backgroundColor: '#10b981',
  },
  stepsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepContainer: {
    flex: 1,
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#f5ddc0',
    backgroundColor: '#fefaf6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepCircleActive: {
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',
  },
  stepCircleCompleted: {
    borderColor: '#10b981',
    backgroundColor: '#10b981',
  },
  stepNumber: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    color: '#6b4831',
  },
  stepNumberActive: {
    color: '#ffffff',
  },
  stepNumberCompleted: {
    color: '#ffffff',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  stepLabel: {
    fontSize: 12,
    lineHeight: 16,
    color: '#a6784d',
    textAlign: 'center',
    marginTop: 4,
  },
  stepLabelActive: {
    color: '#3b82f6',
    fontWeight: '500',
  },
  stepLabelCompleted: {
    color: '#10b981',
    fontWeight: '500',
  },
  progressLine: {
    position: 'absolute',
    top: 16,
    left: '50%',
    right: '50%',
    height: 2,
    backgroundColor: '#f5ddc0',
    zIndex: -1,
  },
  progressLineActive: {
    backgroundColor: '#3b82f6',
  },
  progressLineCompleted: {
    backgroundColor: '#10b981',
  },
  stepsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepContainer: {
    flex: 1,
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#f5ddc0',
    backgroundColor: '#fefaf6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepCircleActive: {
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',
  },
  stepCircleCompleted: {
    borderColor: '#10b981',
    backgroundColor: '#10b981',
  },
  stepNumber: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    color: '#6b4831',
  },
  stepNumberActive: {
    color: '#ffffff',
  },
  stepNumberCompleted: {
    color: '#ffffff',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  stepLabel: {
    fontSize: 12,
    lineHeight: 16,
    color: '#a6784d',
    textAlign: 'center',
    marginTop: 4,
  },
  stepLabelActive: {
    color: '#3b82f6',
    fontWeight: '500',
  },
  stepLabelCompleted: {
    color: '#10b981',
    fontWeight: '500',
  },
  progressLine: {
    position: 'absolute',
    top: 16,
    left: '50%',
    right: '50%',
    height: 2,
    backgroundColor: '#f5ddc0',
    zIndex: -1,
  },
  progressLineActive: {
    backgroundColor: '#3b82f6',
  },
  progressLineCompleted: {
    backgroundColor: '#10b981',
  },
  stepsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepContainer: {
    flex: 1,
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#f5ddc0',
    backgroundColor: '#fefaf6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepCircleActive: {
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',
  },
  stepCircleCompleted: {
    borderColor: '#10b981',
    backgroundColor: '#10b981',
  },
  stepNumber: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    color: '#6b4831',
  },
  stepNumberActive: {
    color: '#ffffff',
  },
  stepNumberCompleted: {
    color: '#ffffff',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  stepLabel: {
    fontSize: 12,
    lineHeight: 16,
    color: '#a6784d',
    textAlign: 'center',
    marginTop: 4,
  },
  stepLabelActive: {
    color: '#3b82f6',
    fontWeight: '500',
  },
  stepLabelCompleted: {
    color: '#10b981',
    fontWeight: '500',
  },
})

export const ProgressStepper = ({
  steps,
  currentStep,
  showProgress = true,
  style,
  testID,
  accessibilityLabel,
} = {} as ProgressStepperProps) => {
  return (
    <View style={[styles.container, style]} testID={testID} accessibilityLabel={accessibilityLabel}>
      {showProgress && steps.length > 1 && (
        <View style={styles.progressLineContainer}>
          {steps.slice(0, -1).map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressLine,
                index < currentStep && styles.progressLineCompleted,
                index === currentStep - 1 && currentStep < steps.length - 1 && styles.progressLineActive,
              ]}
            />
          ))}
        </View>
      )}
      
      <View style={styles.stepsContainer}>
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          
          return (
            <View key={step.id} style={styles.stepContainer}>
              <View style={[
                styles.stepCircle,
                isActive && styles.stepCircleActive,
                isCompleted && styles.stepCircleCompleted,
              ]}>
                {isCompleted ? (
                  <Text style={styles.checkmark}>✓</Text>
                ) : (
                  <Text style={[
                    styles.stepNumber,
                    isActive && styles.stepNumberActive,
                    isCompleted && styles.stepNumberCompleted,
                  ]}>
                    {index + 1}
                  </Text>
                )}
              </View>
              
              <Text style={[
                styles.stepLabel,
                isActive && styles.stepLabelActive,
                isCompleted && styles.stepLabelCompleted,
              ]}>
                {step.label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

ProgressStepper.displayName = 'ProgressStepper';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  progressLineContainer: {
    position: 'absolute',
    top: 16,
    left: '8%',
    right: '8%',
    height: 2,
    zIndex: -1,
  },
  progressLine: {
    position: 'absolute',
    top: 16,
    left: '50%',
    right: '50%',
    height: 2,
    backgroundColor: '#f5ddc0',
    zIndex: -1,
  },
  progressLineActive: {
    backgroundColor: '#3b82f6',
  },
  progressLineCompleted: {
    backgroundColor: '#10b981',
  },
  stepsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepContainer: {
    flex: 1,
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#f5ddc0',
    backgroundColor: '#fefaf6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepCircleActive: {
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',
  },
  stepCircleCompleted: {
    borderColor: '#10b981',
    backgroundColor: '#10b981',
  },
  stepNumber: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    color: '#6b4831',
  },
  stepNumberActive: {
    color: '#ffffff',
  },
  stepNumberCompleted: {
    color: '#ffffff',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  stepLabel: {
    fontSize: 12,
    lineHeight: 16,
    color: '#a6784d',
    textAlign: 'center',
    marginTop: 4,
  },
  stepLabelActive: {
    color: '#3b82f6',
    fontWeight: '500',
  },
  stepLabelCompleted: {
    color: '#10b981',
    fontWeight: '500',
  },
})

export default ProgressStepper;