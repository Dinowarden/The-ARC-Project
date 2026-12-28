#ifndef MODEL_H
#define MODEL_H

#include <Arduino.h>
#include <edge_impulse_model.h>   // the library you export from Edge Impulse

// Returns risk class: 0 = Normal, 1 = Elevated, 2 = High
// Also returns confidence (max class probability)
int runModel(float water, float rain, float soil, float &confidence) {
  signal_t signal;
  float features[3] = {water, rain, soil};

  // Edge Impulse expects a signal wrapper
  signal.total_length = 3;
  signal.get_data = [&features](size_t offset, size_t length, float *out) -> int {
    memcpy(out, features + offset, length * sizeof(float));
    return 0;
  };

  ei_impulse_result_t result = {0};
  EI_IMPULSE_ERROR res = run_classifier(&signal, &result, false);

  if (res != EI_IMPULSE_OK) {
    confidence = 0.0f;
    return 0; // fallback to Normal
  }

  // Find the class with highest probability
  float max_prob = 0.0f;
  int predicted = 0;
  for (size_t i = 0; i < EI_CLASSIFIER_LABEL_COUNT; i++) {
    if (result.classification[i].value > max_prob) {
      max_prob = result.classification[i].value;
      predicted = i;
    }
  }

  confidence = max_prob;
  return predicted; // 0=Normal, 1=Elevated, 2=High (match your label order)
}

#endif