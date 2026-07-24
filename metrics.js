const client = require('prom-client')

client.collectDefaultMetrics()

const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Thời gian xử lý HTTP request (giây)',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.01, 0.05, 0.1, 0.3, 0.5, 1, 3]
})

function metricsMiddleware(req, res, next) {
  const end = httpRequestDuration.startTimer()
  res.on('finish', () => {
    end({
      method: req.method,
      route: req.route ? req.baseUrl + req.route.path : req.path,
      status: res.statusCode
    })
  })
  next()
}

async function metricsHandler(req, res) {
  res.set('Content-Type', client.register.contentType)
  res.end(await client.register.metrics())
}

module.exports = { metricsMiddleware, metricsHandler }
