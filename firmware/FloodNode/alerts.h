#ifndef ALERTS_H
#define ALERTS_H

#include "config.h"

void updateAlert(int riskClass, float confidence) {
  bool strong = shouldStrongAlert(riskClass, confidence);

  if (strong) {
    // High risk + confident → strong alert
    digitalWrite(LED_PIN, HIGH);
    // tone(BUZZER_PIN, 1000);   // uncomment later if you have a buzzer
  } else if (riskClass >= 1 && confidence >= CONFIDENCE_THRESHOLD) {
    // Elevated but confident → mild alert
    digitalWrite(LED_PIN, HIGH);
    delay(100);
    digitalWrite(LED_PIN, LOW);
  } else {
    // Normal or low confidence → no strong alert
    digitalWrite(LED_PIN, LOW);
  }
}

#endif