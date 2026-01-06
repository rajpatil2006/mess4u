const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Joi = require('joi')
const MessOwner = require('../Models/messOwner')
const { registerOwner } = require('../Controllers/authController')

const router = express.Router()

const signupSchema = Joi.object({
  firstName: Joi.string().pattern(/^[A-Za-z]+$/).required(),
  lastName: Joi.string().pattern(/^[A-Za-z]+$/).required(),
  email: Joi.string().email().required(),
  password: Joi.string()
    .pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/)
    .required(),
  phone: Joi.string().allow('', null),
  messId: Joi.string().allow(null),
})

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
})

router.post('/signup', async (req, res) => {
  try {
    const { error } = signupSchema.validate(req.body)
    if (error) return res.status(400).json({ message: error.message })

    return registerOwner(req, res)
  } catch (err) {
    console.error('Signup error:', err.message)
    return res.status(500).json({ message: 'Server error' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { error } = loginSchema.validate(req.body)
    if (error) return res.status(400).json({ message: error.message })

    const { email, password } = req.body
    const user = await MessOwner.findOne({ email })
    if (!user) return res.status(401).json({ message: 'Invalid credentials' })

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' })

    const token = jwt.sign(
      { sub: user._id, role: 'messprovider' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    )

    return res.json({
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    })
  } catch (err) {
    console.error('Login error:', err.message)
    return res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router

