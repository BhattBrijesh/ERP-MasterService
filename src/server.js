require('dotenv/config');

const { PrismaClient } = require('@prisma/client');
const app = require('./app');
const connectRedis = require('./config/redisServer');

const PORT = process.env.PORT || 3002;
const prisma = new PrismaClient();

async function start() {
  await prisma.$connect();
  await connectRedis();
  console.log('[Student-service] database connected');
}

start();

app.listen(PORT, () => console.log(`[Student-service] listening on :${PORT}`));

module.exports = app;
