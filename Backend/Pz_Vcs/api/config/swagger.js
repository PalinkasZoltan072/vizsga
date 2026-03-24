const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Cipőbolt API",
      version: "1.0.0",
      description: "Cipőbolt backend dokumentáció",
    },
    servers: [
      {
        url: "http://localhost:4000",
      },
    ],
    components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
          },
        },
      },
      security: [
        {
          bearerAuth: [],
        },
      ],
  },
  apis: ["./routes/*.js"], // innen olvassa ki a kommenteket
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs };