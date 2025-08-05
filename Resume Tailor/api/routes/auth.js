const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const User = require('../models/User');

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Send magic link
router.post('/login', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    // Send magic link via Supabase
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/auth/callback`
      }
    });

    if (error) {
      console.error('Supabase auth error:', error);
      return res.status(500).json({ error: 'Failed to send magic link' });
    }

    // Create or update user in MongoDB
    await User.findOneAndUpdate(
      { email },
      { 
        email,
        lastLogin: new Date()
      },
      { upsert: true, new: true }
    );

    res.json({ message: 'Magic link sent successfully' });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get user profile
router.get('/profile', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.substring(7);
    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Get user from MongoDB
    const dbUser = await User.findOne({ email: user.email });
    
    if (!dbUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      id: dbUser._id,
      email: dbUser.email,
      resumeCount: dbUser.resumes.length,
      createdAt: dbUser.createdAt,
      lastLogin: dbUser.lastLogin
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ error: 'Failed to get profile' });
  }
});

module.exports = router; 