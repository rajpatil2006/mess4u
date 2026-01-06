const mongoose = require('mongoose')

const messDetailSchema = new mongoose.Schema(
  {
    messId: {
      type: String,
      unique: true,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    messOwnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'MessOwner', required: true },
    messName: { type: String, required: true },
    messType: { type: String, enum: ['Veg', 'Non-Veg', 'Mixed'], default: 'Veg' },
    messContact: { type: String },
    messLocation: { type: String },
    messGMap: { type: String },
    messImage: { type: [String], default: [] },
    messCard: { type: [String], default: [] },
  },
  { timestamps: true }
)

module.exports = mongoose.model('MessDetail', messDetailSchema)

