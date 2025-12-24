const cds = require('@sap/cds');

module.exports = srv => {

  const { Requests } = srv.entities;

  // Capture source & user for behavior analysis
  srv.before('CREATE', Requests, req => {
    req.data.createdBy = req.user.id || 'anonymous';
    req.data.source = req.headers['user-agent']?.includes('Postman')
      ? 'Postman'
      : 'Fiori';
  });
};
