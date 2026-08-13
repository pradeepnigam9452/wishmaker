import mongoose from 'mongoose';

const StoryItemSchema = new mongoose.Schema({
  id: { type: String },
  title: { type: String },
  description: { type: String },
  image: { type: String },
});

const TimelineItemSchema = new mongoose.Schema({
  id: { type: String },
  date: { type: String },
  title: { type: String },
  description: { type: String },
  image: { type: String },
});

const WishSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    occasion: {
      type: String,
      required: true,
      default: 'Birthday',
    },
    senderName: {
      type: String,
      required: true,
    },
    recipientName: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    images: [{ type: String }],
    music: {
      url: { type: String, default: '' },
      filename: { type: String, default: '' },
      startTime: { type: String, default: '00:00' },
      autoPlayTrigger: { type: String, default: 'Immediately' }, // Immediately, After surprise reveal, After first interaction
    },
    theme: {
      type: String,
      default: 'Romantic',
    },
    template: {
      type: String,
      default: 'Romantic', // Romantic, Birthday, Anniversary, Friendship, Graduation, Minimal
    },
    customColors: {
      primary: { type: String, default: '#e11d48' },
      secondary: { type: String, default: '#f43f5e' },
      bgStyle: { type: String, default: 'gradient-rose' },
      font: { type: String, default: 'sans' },
      buttonStyle: { type: String, default: 'rounded-full' },
    },
    story: [StoryItemSchema],
    timeline: [TimelineItemSchema],
    secretMessage: {
      enabled: { type: Boolean, default: false },
      content: { type: String, default: '' },
      title: { type: String, default: '💌 One More Thing...' },
    },
    surpriseReveal: {
      enabled: { type: Boolean, default: true },
      boxText: { type: String, default: 'Someone created a special surprise for you...' },
      buttonText: { type: String, default: 'Open Your Surprise ❤️' },
      countdown: { type: Boolean, default: true },
    },
    passwordProtected: {
      type: Boolean,
      default: false,
    },
    passwordHash: {
      type: String,
      default: '',
    },
    countdown: {
      enabled: { type: Boolean, default: false },
      targetDate: { type: Date, default: null },
      title: { type: String, default: 'Countdown to the Special Day' },
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Wish || mongoose.model('Wish', WishSchema);
