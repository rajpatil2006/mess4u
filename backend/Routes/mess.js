const express = require('express')
const Joi = require('joi')
const { requireAuth } = require('../Middlewares/auth')
const MessDetail = require('../Models/messDetail')

const router = express.Router()

const messSchema = Joi.object({
  messName: Joi.string().required(),
  messType: Joi.string().valid('Veg', 'Non-Veg', 'Mixed').default('Veg'),
  messContact: Joi.string().allow('', null),
  messLocation: Joi.string().allow('', null),
  messGMap: Joi.string().allow('', null),
  messImage: Joi.array().items(Joi.string()).default([]),
  messCard: Joi.array().items(Joi.string()).default([]),
})

// Create mess detail for this owner (generates messId)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { error } = messSchema.validate(req.body)
    if (error) return res.status(400).json({ message: error.message })

    const payload = { ...req.body, messOwnerId: req.user.sub }

    const detail = await MessDetail.create(payload)

    return res.status(201).json({ message: 'Mess detail saved', detail })
  } catch (err) {
    console.error('Mess save error:', err.message)
    return res.status(500).json({ message: 'Server error' })
  }
})

// Get mess details for current owner
router.get('/mine', requireAuth, async (req, res) => {
  try {
    const details = await MessDetail.find({ messOwnerId: req.user.sub }).sort({ createdAt: -1 })
    return res.json({ details })
  } catch (err) {
    console.error('Mess fetch error:', err.message)
    return res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router

