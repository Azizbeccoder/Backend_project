const express = require("express");
const app = express();

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const { PORT, NODE_ENV } = require("./utils/secret");
const { connectDB } = require("./utils/database.config.js");
const { errorMiddleware } = require("./utils/error.middleware.js");

void connectDB();

const { app_router } = require("./routes/index");

// Swagger route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/", app_router);

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(
    `Server is running on http://localhost:${PORT} in ${NODE_ENV} mode`
  );
});
