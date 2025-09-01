const http = require("http");
const app = require("./app");
const logger = require("./src/utils/logger");
const env = require("./src/config/env");

const PORT = env.PORT;

// create server
const server = http.createServer(app);

// start listening
server.listen(PORT, () => {
  logger.info(`Server runnig on http://localhost:${PORT}`);
});
