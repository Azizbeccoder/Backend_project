const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My API - User",
      version: "1.0.0",
      description: "User API documentation",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },

  apis: ["./routes/user/**/*.js"],
};

module.exports = swaggerJSDoc(options);