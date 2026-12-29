const express = require('express');
const helmet = require('helmet');
const routes = require('./routes/index');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
// const requireAuth = require('./comman/middleware/authMiddleware/requireAuth');

const app = express();

app.use(helmet());
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// app.use(requireAuth)
app.get('/', (req, res) => {
  res.send('JP Master API');
});
// Health
app.get('/health', (_req, res) =>
  res.json({ status: 'ok', service: 'Student-service' }),
);

// Routes
app.use('/api/v1/', routes);

module.exports = app;
