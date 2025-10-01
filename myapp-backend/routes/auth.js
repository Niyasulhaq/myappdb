const express = require('express');
const router = express.Router();

// Your login route
router.post('/login', (req, res) => {
  // login logic here
  res.send('Login route works');
});

module.exports = router;