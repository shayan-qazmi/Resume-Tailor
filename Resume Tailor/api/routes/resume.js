const express = require('express');
const axios = require('axios');
const { authenticateUser } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

// Tailor resume for job description
router.post('/tailor', authenticateUser, async (req, res) => {
  try {
    const { originalResume, jobDescription, jobTitle, company } = req.body;
    const { email } = req.user;

    if (!originalResume || !jobDescription || !jobTitle || !company) {
      return res.status(400).json({ 
        error: 'Missing required fields: originalResume, jobDescription, jobTitle, company' 
      });
    }

    // Find or create user
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ email });
    }

    // Create new resume entry with pending status
    const newResume = {
      originalResume,
      jobDescription,
      tailoredResume: '', // Will be filled by n8n
      jobTitle,
      company,
      status: 'pending'
    };

    user.resumes.unshift(newResume);
    await user.save();

    // Trigger n8n workflow
    try {
      const n8nPayload = {
        userId: user._id.toString(),
        resumeId: user.resumes[0]._id.toString(),
        originalResume,
        jobDescription,
        jobTitle,
        company,
        email
      };

      const n8nResponse = await axios.post(process.env.N8N_WEBHOOK_URL, n8nPayload, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 30000 // 30 second timeout
      });

      console.log('n8n webhook triggered successfully');
    } catch (n8nError) {
      console.error('n8n webhook error:', n8nError);
      // Don't fail the request if n8n is down, just log it
    }

    res.json({
      message: 'Resume tailoring started',
      resumeId: user.resumes[0]._id,
      status: 'pending'
    });

  } catch (error) {
    console.error('Tailor resume error:', error);
    res.status(500).json({ error: 'Failed to start resume tailoring' });
  }
});

// Get resume history
router.get('/history', authenticateUser, async (req, res) => {
  try {
    const { email } = req.user;
    const user = await User.findOne({ email }).select('resumes');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Return resumes sorted by date (newest first)
    const resumes = user.resumes.sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json({
      resumes: resumes.map(resume => ({
        id: resume._id,
        jobTitle: resume.jobTitle,
        company: resume.company,
        date: resume.date,
        status: resume.status,
        originalResume: resume.originalResume.substring(0, 200) + '...', // Preview
        tailoredResume: resume.tailoredResume ? resume.tailoredResume.substring(0, 200) + '...' : null
      }))
    });

  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({ error: 'Failed to get resume history' });
  }
});

// Get specific resume
router.get('/:resumeId', authenticateUser, async (req, res) => {
  try {
    const { resumeId } = req.params;
    const { email } = req.user;

    const user = await User.findOne({ 
      email,
      'resumes._id': resumeId 
    });

    if (!user) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    const resume = user.resumes.find(r => r._id.toString() === resumeId);
    
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    res.json({
      id: resume._id,
      jobTitle: resume.jobTitle,
      company: resume.company,
      date: resume.date,
      status: resume.status,
      originalResume: resume.originalResume,
      jobDescription: resume.jobDescription,
      tailoredResume: resume.tailoredResume
    });

  } catch (error) {
    console.error('Get resume error:', error);
    res.status(500).json({ error: 'Failed to get resume' });
  }
});

// Update resume status (called by n8n)
router.put('/:resumeId/status', async (req, res) => {
  try {
    const { resumeId } = req.params;
    const { status, tailoredResume } = req.body;

    // Simple webhook authentication (in production, use proper webhook signing)
    const webhookSecret = req.headers['x-webhook-secret'];
    if (webhookSecret !== process.env.N8N_WEBHOOK_SECRET) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const user = await User.findOne({ 'resumes._id': resumeId });
    
    if (!user) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    const resume = user.resumes.find(r => r._id.toString() === resumeId);
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    resume.status = status;
    if (tailoredResume) {
      resume.tailoredResume = tailoredResume;
    }

    await user.save();

    res.json({ message: 'Resume status updated successfully' });

  } catch (error) {
    console.error('Update resume status error:', error);
    res.status(500).json({ error: 'Failed to update resume status' });
  }
});

module.exports = router; 