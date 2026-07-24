const express = require('express')
const { metricsMiddleware, metricsHandler } = require('./metrics')

const app = express()
const PORT = 5001

app.use(express.json())
app.use(metricsMiddleware)

app.get('/', (req, res) => {
  res.send('Demo API đang chạy 🚀')
})

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Xin chào từ demo API', time: new Date().toISOString() })
})

app.get('/api/slow', (req, res) => {
  const delay = 100 + Math.random() * 900
  setTimeout(() => res.json({ delayMs: Math.round(delay) }), delay)
})

// Endpoint phát metrics cho Prometheus
app.get('/metrics', metricsHandler)

app.listen(PORT, () => console.log('🚀 API chạy tại http://localhost:' + PORT))
