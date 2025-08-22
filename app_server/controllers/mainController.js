exports.loginPage = function(req, res) {
  res.render('login', { title: 'Login' });
};

exports.studentPage = function(req, res) {
  res.render('student', { title: 'Student' });
};

exports.servicePortalPage = function(req, res) {
  res.render('service_portal', { title: 'Service Portal' });
};

exports.feedbackFormPage = function(req, res) {
  res.render('feedbackform', { title: 'Feedback Form' });
};
