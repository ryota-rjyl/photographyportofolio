const express = require('express');
const router = express.Router();

const aboutData = {
  name: 'Your Name',
  tagline: 'Bringing Stories to Life Through Portraits',
  bio: [
    'With over 8 years of experience in professional photography, I specialize in capturing the authentic essence of people. My passion lies in creating meaningful portraits that tell stories and evoke emotions.',
    'Every session is a collaborative journey to create images that you\'ll treasure for a lifetime. I believe in the power of genuine connection and using natural light to highlight the best in every subject.',
  ],
  stats: [
    { label: 'Projects Completed', value: '150+' },
    { label: 'Happy Clients', value: '200+' },
    { label: 'Years Experience', value: '8+' },
  ],
  contact: {
    email: 'hello@photography.com',
    phone: '+1 (555) 123-4567',
    location: 'New York, USA',
  },
  socials: [
    { platform: 'Instagram', url: 'https://instagram.com' },
    { platform: 'Facebook', url: 'https://facebook.com' },
    { platform: 'Twitter', url: 'https://twitter.com' },
  ],
};

// GET /api/about
router.get('/', (req, res) => {
  res.json({ success: true, data: aboutData });
});

module.exports = router;
