#include "config.h"
#include "sensors.h"
#include "power.h"
#include "alerts.h"
#include "mqtt.h"
#include "model.h"

void setup() {
  Serial.begin(115200);
  setupMQTT();
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);

  Serial.println("FloodNode ready");
}

void loop() {
  // Read sensors
  float water = readWaterLevel();
  float rain  = readRain();
  float soil  = readSoil();

  // Run model
  float confidence = 0.0f;
  int riskClass = runModel(water, rain, soil, confidence);

  // Convert class to text
  const char* riskText;
  if (riskClass == 0)      riskText = "Normal";
  else if (riskClass == 1) riskText = "Elevated";
  else if (riskClass == 2) riskText = "High";
  else                     riskText = "Unknown";

  // Adaptive sleep
  uint32_t sleepMs = getSleepTime(riskClass, confidence);

  // Print in the exact format of the figures
  Serial.printf("Water: %.1f cm  Rain: %.0f  Soil: %.0f  Risk: %s  Confidence: %.2f  Sleep: %lus\n",
                water, rain, soil, riskText, confidence, sleepMs / 1000);

  // Alerts and sleep
  updateAlert(riskClass, confidence);
  delay(sleepMs);   // temporary; replace with deep sleep later
}