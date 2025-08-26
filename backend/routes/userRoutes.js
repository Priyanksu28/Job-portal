const express = require('express')
const { register, login, updateProfile, logout } = require('../controllers/userController')
const authMiddleware = require('../middlewares/authMiddleware')
const { registerValidation, loginValidation } = require('../middlewares/authValidation')
const router = express.Router()

router.post('/register', registerValidation, register)
router.post('/login', loginValidation ,login)
router.get('/logout', logout)
router.post('/profile/update', authMiddleware, updateProfile)

module.exports = router