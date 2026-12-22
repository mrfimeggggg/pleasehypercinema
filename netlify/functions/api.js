// Netlify serverless entry point for the existing HYPERCINEMA Node HTTP server.
process.env.NETLIFY = 'true';
module.exports = require('../../server');
