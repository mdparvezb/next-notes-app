const { mongoose } = require("mongoose")

export const ConnectDB = async () => {
    try {
    await mongoose.connect(process.env.DB_URL)
        console.log('DB connected successfully')
    } catch (error) {
        console.log('Internal server error')
    }
}