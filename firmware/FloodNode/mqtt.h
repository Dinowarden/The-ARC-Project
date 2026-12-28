#ifndef MQTT_H
#define MQTT_H

#include <WiFi.h>
#include <PubSubClient.h>
#include "config.h"

// ---- Change these to your network ----
const char* WIFI_SSID     = "YOUR_WIFI_NAME";
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";

// Free public broker for testing (or use your own)
const char* MQTT_SERVER   = "broker.hivemq.com";
const int   MQTT_PORT     = 1883;
const char* MQTT_TOPIC    = "floodnode/status";

WiFiClient espClient;
PubSubClient mqttClient(espClient);

void setupMQTT() {
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  mqttClient.setServer(MQTT_SERVER, MQTT_PORT);
}

bool mqttConnected() {
  if (WiFi.status() != WL_CONNECTED) return false;
  if (!mqttClient.connected()) {
    mqttClient.connect("FloodNode");
  }
  return mqttClient.connected();
}

void sendStatus(int riskClass, float confidence, float water, int rain, int soil) {
  if (!mqttConnected()) return;

  char payload[120];
  snprintf(payload, sizeof(payload),
           "{\"risk\":%d,\"conf\":%.2f,\"water\":%.1f,\"rain\":%d,\"soil\":%d}",
           riskClass, confidence, water, rain, soil);

  mqttClient.publish(MQTT_TOPIC, payload);
  mqttClient.loop();
}

#endif