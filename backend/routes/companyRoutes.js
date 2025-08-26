const express = require('express')
const authMiddleware = require('../middlewares/authMiddleware.js')
const { registerCompany, getCompany, getCompanybyId, updateCompany } = require('../controllers/companyController.js')
const router = express.Router()

router.post('/registercompany', authMiddleware, registerCompany)
router.get('/getcompany', authMiddleware, getCompany)
router.get('/getcompany/:id', authMiddleware, getCompanybyId)
router.put('/update/:id', authMiddleware, updateCompany)

module.exports = router