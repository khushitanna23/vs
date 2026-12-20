import { Router } from 'express';
import { connectDatabase, isDatabaseConnected } from '../config/db.js';
import { Enquiry } from '../models/Enquiry.js';
import { sendAdmissionEmail } from '../utils/sendAdmissionEmail.js';

const router = Router();

const COURSE_DETAILS = {
  institution: 'VEDANCO SCHOOL OF STUDIES',
  tagline: 'Every Dream Deserves a Chance.',
  title: 'AI Practical Training',
  fee: '₹5,999',
  duration: '2 Months',
  mode: 'Live Online',
  modulesCount: 10,
  projectsCount: '10+ Practical Projects',
  mentorship: '1 Year Mentorship',
  whatsapp: '+91 95107 74987',
  admissionsEmail: 'admissions@vedancoschool.com',
  infoEmail: 'info@vedancoschool.com',
  modules: [
    'AI Web Development',
    'AI App Development',
    'AI SaaS Development',
    'AI Call Agents',
    'AI Automation',
    'AI Marketing',
    'Personal Branding',
    'Freelancing',
    'AI Agency Building',
    'Sales & Client Acquisition',
  ],
};

function generateApplicationId() {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `VSS-2026-${randomDigits}`;
}

router.get('/course', (_req, res) => {
  res.json({ success: true, course: COURSE_DETAILS });
});

router.post('/enquiries', async (req, res) => {
  try {
    const {
      fullName = '',
      email = '',
      phone = '',
      city = '',
      background = 'Student',
      notes = '',
      acknowledged = false,
    } = req.body || {};

    const errors = {};
    if (String(fullName).trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(email).trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = String(phone).replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      errors.phone = 'Please enter a valid 10 to 15 digit mobile or WhatsApp number.';
    }
    if (String(city).trim().length < 2) {
      errors.city = 'Please enter your city.';
    }
    if (!acknowledged) {
      errors.acknowledged = 'Please confirm you understand the official admission review process.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed. Please check your form inputs.',
        errors,
      });
    }

    const requestedId = String(req.body?.applicationId || '').trim();
    const applicationId = /^VSS-2026-\d{6}$/.test(requestedId)
      ? requestedId
      : generateApplicationId();
    const payload = {
      applicationId,
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      city: String(city).trim(),
      background: String(background || 'Student').trim(),
      notes: String(notes || '').trim(),
      course: COURSE_DETAILS.title,
      fee: COURSE_DETAILS.fee,
      duration: COURSE_DETAILS.duration,
      mode: COURSE_DETAILS.mode,
      acknowledged: Boolean(acknowledged),
    };

    await connectDatabase();
    let savedToDatabase = false;

    if (isDatabaseConnected()) {
      await Enquiry.create(payload);
      savedToDatabase = true;
    }

    const emailResult = await sendAdmissionEmail(payload);

    return res.status(201).json({
      success: true,
      applicationId,
      savedToDatabase,
      emailSent: emailResult.sent,
      enquiry: payload,
      message: savedToDatabase
        ? 'Admission enquiry saved with a unique Application ID.'
        : 'Application ID generated. Configure MONGODB_URI to persist enquiries in MongoDB.',
    });
  } catch (err) {
    console.error('Error creating admission enquiry:', err);
    return res.status(500).json({
      success: false,
      message: 'Unable to process admission enquiry right now.',
    });
  }
});

router.get('/enquiries/:applicationId', async (req, res) => {
  try {
    await connectDatabase();
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        success: false,
        message: 'Database not configured (MONGODB_URI missing).',
      });
    }

    const enquiry = await Enquiry.findOne({
      applicationId: req.params.applicationId.trim(),
    }).lean();

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Application ID not found.',
      });
    }

    return res.json({ success: true, enquiry });
  } catch (err) {
    console.error('Error fetching enquiry:', err);
    return res.status(500).json({
      success: false,
      message: 'Unable to fetch enquiry.',
    });
  }
});

export default router;
