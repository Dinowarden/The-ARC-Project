#ifndef POWER_H
#define POWER_H

#include "config.h"

// Returns the sleep time in milliseconds based on risk class and confidence
unsigned long getSleepTime(int riskClass, float confidence) {
  // riskClass: 0 = Normal, 1 = Elevated, 2 = High

  if (confidence < CONFIDENCE_THRESHOLD) {
    // Low confidence → stay conservative
    return SLEEP_ELEVATED_MS;
  }

  if (riskClass == 2) return SLEEP_HIGH_MS;      // High
  if (riskClass == 1) return SLEEP_ELEVATED_MS;  // Elevated
  return SLEEP_NORMAL_MS;                        // Normal
}

// Returns true only if we should give a strong alert
bool shouldStrongAlert(int riskClass, float confidence) {
  return (riskClass == 2 && confidence >= CONFIDENCE_THRESHOLD);
}

#endif