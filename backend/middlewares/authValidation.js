const Joi = require('joi')

const registerValidation = (req, res, next) => {
    console.log("Incoming Register Data:", req.body);
    const schema = Joi.object ({
        fullName: Joi.string().min(3).max(100).required(),
        email: Joi.string().email().required(),
        phoneNumber: Joi.string()
            .pattern(/^[0-9]{10}$/)   
            .required()
            .messages({
                "string.pattern.base": "Phone number must be exactly 10 digits"
            }),
        password: Joi.string().min(4).max(100).required(),
        role: Joi.string().valid("admin", "student", "recruiter").required()
    })

    const {error} = schema.validate(req.body)
    if (error) {
        return res.status(400) .json({message: 'Bad Request', error})
    }
    next()
}

const loginValidation = (req, res, next) => {
    const schema = Joi.object ({
        email: Joi.string().email().required(),
        password: Joi.string().min(4).max(100).required(),
        role: Joi.string().valid("admin", "student", "recruiter").required(),
    })

    const {error} = schema.validate(req.body)
    if (error) {
        return res.status(400) .json({message: 'Bad Request', error})
    }
    next()
}

module.exports = { registerValidation, loginValidation }