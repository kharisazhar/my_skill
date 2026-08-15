// 404 handler for unmatched routes.
function notFound(req, res, next) {
  res.status(404).json({ message: `Rute tidak ditemukan: ${req.originalUrl}` });
}

// Central error handler. Normalises Mongoose / JWT errors to clean JSON.
function errorHandler(err, req, res, next) {
  let status = err.statusCode || 500;
  let message = err.message || 'Terjadi kesalahan pada server';

  // Duplicate key (e.g. email already registered)
  if (err.code === 11000) {
    status = 409;
    const field = Object.keys(err.keyValue || { field: '' })[0];
    message = `${field === 'email' ? 'Email' : field} sudah terdaftar`;
  }

  // Mongoose validation
  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  }

  if (process.env.NODE_ENV !== 'production' && status === 500) {
    console.error(err);
  }

  res.status(status).json({ message });
}

module.exports = { notFound, errorHandler };
