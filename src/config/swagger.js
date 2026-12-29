// const swaggerUi = require('swagger-ui-express');
// require('dotenv/config');

const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Master Data API',
      version: '1.0.0',
      description: 'API documentation for the master data service',
    },
    servers: [
     
      {
        url: 'http://localhost:3002/api/v1',
      
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },

    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/modules/program/*.js'], // Path to the API docs
};

const specs = swaggerJsdoc(options);

module.exports = specs;
