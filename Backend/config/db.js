const mongoose=require('mongoose');

const connectDb=async()=>{
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/myData")
        console.log('mongodb is connected')
    } catch (error) {
        console.log(error.message)
        process.exit(1)
    }
}
module.exports = connectDb