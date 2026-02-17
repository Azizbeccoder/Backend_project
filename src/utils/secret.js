const { config } = require('dotenv'); 

config()

const PORT = process.env.PORT
const MONGO_URI = process.env.MONGO_URI
const NODE_ENV = process.env.NODE_ENV
const JWT_SECRET = process.env.JWT_SECRET

module.exports = {
    PORT,
    NODE_ENV,
    MONGO_URI,
    JWT_SECRET
};