const mongoose = require('mongoose')

const messOwnerSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phone: { type: String, trim: true },
    messId: { type: String, default: null },
  },
  { timestamps: true }
)

module.exports = mongoose.model('MessOwner', messOwnerSchema)

