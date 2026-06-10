const { createProxyMiddleware } = require('http-proxy-middleware');

const proxyOPS = {
  target: 'https://stage-api-ops.mutuapps.com',
  changeOrigin: true
}

const proxySDM = {
  target: 'https://stage-api-sdm.mutuapps.com',
  changeOrigin: true
}

const proxyAPI = {
  target: 'http://stage-api-schedule.mutuapps.com:7700',
  changeOrigin: true
}

module.exports = function(app) {
  // app.use(
  //   '/v1/AppForm/service',
  //   createProxyMiddleware(proxyOPS)
  // );
};