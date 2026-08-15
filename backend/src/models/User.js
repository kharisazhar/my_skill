const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Nama wajib diisi'],
      trim: true,
      minlength: [2, 'Nama minimal 2 karakter'],
    },
    email: {
      type: String,
      required: [true, 'Email wajib diisi'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Format email tidak valid'],
    },
    passwordHash: {
      type: String,
      required: true,
      select: false, // never returned by default
    },
    bookmarks: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Content',
      },
    ],
  },
  { timestamps: true }
);

// Hash a plain password and store it. Used at register / password change.
userSchema.methods.setPassword = async function setPassword(plain) {
  const salt = await bcrypt.genSalt(10);
  this.passwordHash = await bcrypt.hash(plain, salt);
};

// Compare a candidate password against the stored hash.
userSchema.methods.matchPassword = function matchPassword(plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

// Strip sensitive fields from any JSON output.
userSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    bookmarks: this.bookmarks,
    createdAt: this.createdAt,
  };
};

module.exports = mongoose.model('User', userSchema);
