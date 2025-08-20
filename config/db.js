const mongoose = require("mongoose")

const connection = (async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/usres')
        console.log("DB connection succesfully" + mongoose.connection.readyState)

    } catch (error) {
        console.log(error)
        console.log("DB conection faild" + mongoose.connection.readyState)
    }
})

module.exports = connection;