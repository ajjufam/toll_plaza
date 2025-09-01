const dotenv = require("dotenv");

dotenv.config();

const env = {
  PORT: process.env.PORT || 8000,
  DB_URI: process.env.DB_URI,
  JWT_SECRET: process.env.JWT_SECRET,
};

module.exports = env;
