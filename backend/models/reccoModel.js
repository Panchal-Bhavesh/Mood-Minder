const mongoose = require("mongoose");

const RecommendationMetricSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  precision: {
    type: Number,
    required: true,
  },
  f1Score: {
    type: Number,
    required: true,
  },
  accuracy: {
    type: Number,
    required: true,
  },
  recall: {
    type: Number,
    required: true,
  },
  tp: {
    type: Number,
    required: true,
  },
  fp: {
    type: Number,
    required: true,
  },
  fn: {
    type: Number,
    required: true,
  },
  sr: {
    type: Number,
    required: true,
  },
});

module.exports = mongoose.model("RecommendationMetric", RecommendationMetricSchema);
