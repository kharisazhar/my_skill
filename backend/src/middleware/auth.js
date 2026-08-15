const User = require('../models/User');
const { verifyToken } = require('../utils/token');

/**
 * Protect routes: require a valid `Authorization: Bearer <token>` header.
 * On success attaches the full user document to req.user.
 */
async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Tidak ada token, akses ditolak' });
    }

    const token = header.split(' ')[1];
    const decoded = verifyToken(token);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'Pengguna tidak ditemukan' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token tidak valid atau kedaluwarsa' });
  }
}

module.exports = { protect };
