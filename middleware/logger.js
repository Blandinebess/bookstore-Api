function logger(req, res, next) {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  const body = JSON.stringify(req.body);

  console.log(`[${timestamp}] ${method} ${url} - Body: ${body}`);

  next(); // Pass control to the next middleware or route
}

export default logger;
