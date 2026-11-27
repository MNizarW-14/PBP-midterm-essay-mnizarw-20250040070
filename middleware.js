const logger = (req, res, next) => {
  console.log(`[${req.method}] ${req.originalUrl}`);
  next();
};

const requireAuth = (req, res, next) => {
  const token = req.headers['authorization'];
  const validToken = 'Bearer nizar-midterm-token';

  if (!token || token !== validToken) {
    return res.status(401).json({
      error: 'Unauthorized: token autentikasi diperlukan untuk menghapus data'
    });
  }

  next();
};

module.exports = { logger, requireAuth };