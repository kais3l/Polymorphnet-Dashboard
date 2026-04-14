const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  session_id: { type: String, required: true, unique: true },
  src_ip: String,
  src_port: Number,
  dst_ip: String,
  dst_port: Number,
  sensor: String,
  uuid: String,
  protocol: String,
  start_time: Date,
  end_time: Date,
  duration_sec: Number,
  // fingerprint
  client_version: String,
  hassh: String,
  os_hint: String,
  arch: String,
  term_width: Number,
  term_height: Number,
  // auth
  login_success: { type: Boolean, default: false },
  username: String,
  password: String,
  // activity
  commands: [String],
  commands_blocked: Number,
  commands_allowed: Number,
  events_count: Number,
  // threat score
  threat_score: { type: Number, default: 0 },
  threat_level: { type: String, enum: ['LOW','MEDIUM','HIGH','CRITICAL'], default: 'LOW' },
  // kex
  kex_algorithms: [String],
  ciphers: [String],
  mac_algorithms: [String],
}, { timestamps: true });

sessionSchema.index({ src_ip: 1 });
sessionSchema.index({ start_time: -1 });
sessionSchema.index({ threat_score: -1 });

module.exports = mongoose.model('Session', sessionSchema);
