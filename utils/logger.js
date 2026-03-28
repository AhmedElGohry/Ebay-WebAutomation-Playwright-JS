class Logger {
  static info(message) {
    console.log(`[INFO] ${message}`);
  }

  static resultCount(count) {
    console.log(`${count}`);
  }
}

module.exports = { Logger };
