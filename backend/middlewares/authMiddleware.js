const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({
                message: 'User not Authenticated',
                success: false
            })
        }
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        if (!decode) {
            return res.status(401).json({
                message: 'User not Authenticated',
                success: false
            })
        }
        req.id = decode.id
        next()
    } catch (error) {
        console.log(error);
    } 
}
module.exports = authMiddleware;