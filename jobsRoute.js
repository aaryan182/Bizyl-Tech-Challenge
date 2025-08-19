// jobsRoute.js
// Sanitized for Bizyl Tech Challenge

const express = require('express');
const router = express.Router();

// Dummy job data (no real user/company data)
let jobs = [
  { id: 1, title: "Frontend Developer", type: "full-time", salary: 80000, postedDate: "2024-08-01" },
  { id: 2, title: "Backend Developer", type: "part-time", salary: 40000, postedDate: "2024-08-02" },
  { id: 3, title: "Full Stack Dev", type: "remote", salary: 90000, postedDate: "2024-08-03" }
];

// Helper functions
const sortJobsByDate = (jobsArray) => {
  return [...jobsArray].sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
};

const validateJobInput = ({ title, salary }) => {
  const errors = [];
  
  if (!title || title.trim() === '') {
    errors.push('Title is required');
  }
  
  if (salary !== undefined && (isNaN(Number(salary)) || Number(salary) < 0)) {
    errors.push('Salary must be a positive number');
  }
  
  return errors;
};

const createJobObject = ({ title, type, salary, postedDate }) => {
  return {
    id: jobs.length + 1,
    title: title.trim(),
    type: type || 'full-time',
    salary: salary ? Number(salary) : 0,
    postedDate: postedDate || new Date().toISOString().split('T')[0]
  };
};

const getCurrentDate = () => {
  return new Date().toISOString().split('T')[0];
};

// Routes
// GET /jobs - Returns all jobs sorted by postedDate (newest first)
router.get('/jobs', (req, res) => {
  try {
    const sortedJobs = sortJobsByDate(jobs);
    res.json(sortedJobs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// POST /jobs - Creates a new job with validation
router.post('/jobs', (req, res) => {
  try {
    const { title, type, salary, postedDate } = req.body;
    
    // Validate input
    const validationErrors = validateJobInput({ title, salary });
    if (validationErrors.length > 0) {
      return res.status(400).json({ errors: validationErrors });
    }
    
    // Create and save new job
    const newJob = createJobObject({ title, type, salary, postedDate });
    jobs.push(newJob);
    
    res.status(201).json(newJob);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create job' });
  }
});

module.exports = router;
