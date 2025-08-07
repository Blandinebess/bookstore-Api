function authenticate(req, res, next) {
  const authHeader = req.headers["authorization"];

  // Check if header exists and starts with 'Bearer '
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "Missing or malformed Authorization header." });
  }

  const token = authHeader.split(" ")[1];

  // For now, use a hardcoded token for simplicity
  const validToken = "mysecrettoken123";

  if (token !== validToken) {
    return res.status(401).json({ message: "Invalid token. Access denied." });
  }

  next(); // Token is valid, proceed to route handler
}

export default authenticate;
