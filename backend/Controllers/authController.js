const bcrypt = require('bcrypt')
const MessOwner = require('../Models/messOwner')

/**
 * Handle MessOwner signup:
 * - Check if email already exists
 * - Hash password
 * - Create record
 */
async function registerOwner(req, res) {
  try {
    const { firstName, lastName, email, password, phone = '', messId = null } = req.body

    const existing = await MessOwner.findOne({ email })
    if (existing) {
      return res.status(409).json({ message: 'User already exists' })
    }

    const hashed = await bcrypt.hash(password, 10)

    await MessOwner.create({
      firstName,
      lastName,
      email,
      password: hashed,
      phone: phone || undefined,
      messId: messId ?? null,
    })

    return res.status(201).json({ message: 'Signup successful' })
  } catch (err) {
    console.error('Signup error:', err.message)
    return res.status(500).json({ message: 'Server error' })
  }
}

module.exports = { registerOwner }

