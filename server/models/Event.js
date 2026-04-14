const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  eventid: { type: String, required: true },
  src_ip: String,
  src_port: Number,
  dst_ip: String,
  dst_port: Number,
  session: String,
  protocol: String,
  sensor: String,
  uuid: String,
  timestamp: { type: Date, default: Date.now },
  message: String,
  // login fields
  username: String,
  password: String,
  // command fields
  input: String,
  // kex fields
  hassh: String,
  hasshAlgorithms: String,
  // rl action fields
  action_code: Number,
  action_name: String,
  state_summary: String,
  // client fields
  version: String,
  width: Number,
  height: Number,
  arch: String,
}, { timestamps: true });

eventSchema.index({ session: 1 });
eventSchema.index({ src_ip: 1 });
eventSchema.index({ eventid: 1 });
eventSchema.index({ timestamp: -1 });

module.exports = mongoose.model('Event', eventSchema);
