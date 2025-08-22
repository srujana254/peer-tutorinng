
var express = require('express');
var router = express.Router();
var mainController = require('../controllers/mainController');

// Home page
router.get('/', function(req, res, next) {
  console.log('Home page route hit');
  res.render('index', { title: 'PEER-TUTORING' });
});

// Main routes
router.get('/login', function(req, res, next) {
  console.log('Login route hit');
  mainController.loginPage(req, res, next);
});
router.get('/student', function(req, res, next) {
  console.log('Student route hit');
  mainController.studentPage(req, res, next);
});
router.get('/service_portal', function(req, res, next) {
  console.log('Service Portal route hit');
  mainController.servicePortalPage(req, res, next);
});
router.get('/feedbackform', function(req, res, next) {
  console.log('Feedback Form route hit');
  mainController.feedbackFormPage(req, res, next);
});

module.exports = router;
