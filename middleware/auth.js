const jwt = require("jsonwebtoken");

// Verifikasi jika user telah login
const verifyToken = (req, res, next) => {
  // Ambil token dari header
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({
      success: false,
      error: "Token tidak ditemukan. Harap login terlebih dahulu.",
    });
  }

  try {
    // Ambil token
    const actualToken = token.startsWith("Bearer ") ? token.slice(7) : token;

    // Verifikasi token
    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);
    req.admin = decoded; // Add admin info to request
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: "Token invalid atau kadaluarsa. Tolong login ulang.",
    });
  }
};

module.exports = { verifyToken };
