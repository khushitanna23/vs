import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    applicationId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Mobile or WhatsApp number is required'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    background: {
      type: String,
      default: 'Student',
      trim: true,
    },
    notes: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1000,
    },
    course: {
      type: String,
      default: 'AI Practical Training',
    },
    fee: {
      type: String,
      default: '₹5,999',
    },
    duration: {
      type: String,
      default: '2 Months',
    },
    mode: {
      type: String,
      default: 'Live Online',
    },
    acknowledged: {
      type: Boolean,
      required: true,
    },
    status: {
      type: String,
      enum: ['Enquiry Received', 'Under Review', 'Confirmed'],
      default: 'Enquiry Received',
    },
  },
  {
    timestamps: true,
  }
);

export const Enquiry =
  mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
