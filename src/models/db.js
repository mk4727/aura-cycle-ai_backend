import mongoose from 'mongoose';
const { Schema, model } = mongoose;

const User = model('User', new Schema({
  name: String, email: { type: String, unique: true }, mobile: String,
  passwordHash: String, age: Number, language: { type: String, default: 'en' },
  onboarded: { type: Boolean, default: false },
}, { timestamps: true }));

const Period = model('Period', new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
  startDate: String, endDate: String,
  flowIntensity: { type: String, enum: ['light', 'medium', 'heavy'], default: 'medium' },
  symptoms: [String],
}, { timestamps: true }));

const Symptom = model('Symptom', new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
  date: String, symptoms: [String], mood: String, notes: String,
}, { timestamps: true }));

const Lifestyle = model('Lifestyle', new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', unique: true },
  exerciseFrequency: String, waterIntake: String, diet: String, stress: String, sleep: String,
}, { timestamps: true }));

const Pcos = model('Pcos', new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', unique: true },
  irregularPeriods: Boolean, weightGain: Boolean, excessHair: Boolean, severeAcne: Boolean,
}, { timestamps: true }));

const Chat = model('Chat', new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
  role: { type: String, enum: ['user', 'assistant'] },
  content: String, ts: Number,
}, { timestamps: true }));

export { User, Period, Symptom, Lifestyle, Pcos, Chat };
