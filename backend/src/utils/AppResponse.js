class AppResponse {
  constructor(statusCode = 200, data = {}, message) {
    this.success = true;
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
  }

  send(res) {
    return res.status(this.statusCode).json({
      statusCode: this.statusCode,
      success: this.success,
      data: this.data,
      message: this.message,
    });
  }

  // Optional shortcut for cleaner controllers
  static success(res, statusCode, message, data = {}) {
    return new AppResponse(statusCode, data, message).send(res);
  }
}

module.exports = AppResponse;
