const User = require('../models/User');
const { signToken } = require('../utils/token');

// POST /api/auth/register  { name, email, password }
async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Nama, email, dan kata sandi wajib diisi' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Kata sandi minimal 8 karakter' });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({ message: 'Email sudah terdaftar' });
    }

    const user = new User({ name, email });
    await user.setPassword(password);
    await user.save();

    return res.status(201).json({
      token: signToken(user._id),
      user: user.toPublicJSON(),
    });
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/login  { email, password }
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email dan kata sandi wajib diisi' });
    }

    // passwordHash is select:false, so request it explicitly.
    const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash');
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Email atau kata sandi salah' });
    }

    return res.json({
      token: signToken(user._id),
      user: user.toPublicJSON(),
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/auth/me  (protected)
async function me(req, res) {
  return res.json({ user: req.user.toPublicJSON() });
}

module.exports = { register, login, me };
