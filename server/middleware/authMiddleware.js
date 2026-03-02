const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    // Bypassing auth for now
    req.user = { _id: '65f0a1b2c3d4e5f600000000', name: 'DevBoard User' };
    next();
};

module.exports = { protect };
