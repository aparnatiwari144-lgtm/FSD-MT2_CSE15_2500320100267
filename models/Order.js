const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({

    userName: {
        type: String,
        required: true,
        trim: true
    },

    products: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },

    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },

    orderStatus: {
        type: String,
        enum: ['Placed', 'Shipped', 'Delivered'],
        default: 'Placed'
    },

    orderDate: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model('Order', orderSchema);