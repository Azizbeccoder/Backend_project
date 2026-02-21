const express = require("express");
const app = express();

const swaggerUi = require("swagger-ui-express");

// admin / full swagger
const swaggerSpec = require("./swagger");

// user swagger
const userSwaggerSpec = require("./swagger.user");


const { PORT, NODE_ENV } = require("./utils/secret");
const { connectDB } = require("./utils/database.config.js");
const { errorMiddleware } = require("./utils/error.middleware.js");

void connectDB();

const path = require("path");

app.use(express.static(path.join(__dirname, "public")));

const { app_router } = require("./routes/index");

console.log(require("fs").readdirSync(__dirname));

// Admin (or full) Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// User Swagger
app.use("/api-docs/user", swaggerUi.serve, swaggerUi.setup(userSwaggerSpec));

app.use("/", app_router);

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(
    `Server is running on http://localhost:${PORT} in ${NODE_ENV} mode`
  );
});