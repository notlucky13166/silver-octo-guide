const path = require('path');

module.exports = function override(config, env) {
  config.devServer = {
    allowedHosts: ['localhost', '.localhost'],
    host: 'localhost',
    port: 3000,
    proxy: {
      '/api': 'http://localhost:5000'
    }
  };
  return config;
};