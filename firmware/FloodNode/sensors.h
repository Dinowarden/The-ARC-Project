#ifndef SENSORS_H
#define SENSORS_H

#include "config.h"

float readWaterLevel() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long duration = pulseIn(ECHO_PIN, HIGH);
  float distance = duration * 0.034 / 2.0;  // cm
  return distance;
}

int readRain() {
  return analogRead(RAIN_PIN);  // higher value usually = more rain
}

int readSoil() {
  return analogRead(SOIL_PIN);  // lower value usually = wetter soil
}

#endif