#ifndef CONFIG_H
#define CONFIG_H

// Sensor pins
#define TRIG_PIN   5
#define ECHO_PIN   18
#define RAIN_PIN   34
#define SOIL_PIN   35

// Alert pins
#define LED_PIN    2
#define BUZZER_PIN 4

// Confidence threshold (0.0 to 1.0)
#define CONFIDENCE_THRESHOLD 0.70f

// Sleep times in milliseconds
#define SLEEP_NORMAL_MS   300000   // 5 minutes
#define SLEEP_ELEVATED_MS 120000   // 2 minutes
#define SLEEP_HIGH_MS     30000    // 30 seconds

#endif