const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const logger = require("./src/utils/logger");
const asyncHandler = require("./src/utils/asyncHandler");
const AppError = require("./src/utils/AppError");
const AppResponse = require("./src/utils/AppResponse");
const errorHandler = require("./src/middlewares/errorHandler");
const connectDb = require("./src/config/database");

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

const userData = {
  name: "Devil",
  age: 22,
};

//Sample Route
app.get(
  "/user/profiles",
  asyncHandler(async (req, res, next) => {
    // logger.info(`GET : ${req.method} ${req.originalUrl}`);
    const entity = req.query.entity;
    if (!entity) {
      logger.error(`Query param entity is required`);
      return next(new AppError("Query param entity is required", 400));
    }

    if (entity !== "all") {
      logger.error(`User not found`);
      return next(new AppError("User not found", 404));
    }

    logger.info(`User found`);
    return new AppResponse(200, userData, "User found").send(res);
  })
);

connectDb();
app.use(errorHandler);

module.exports = app;
