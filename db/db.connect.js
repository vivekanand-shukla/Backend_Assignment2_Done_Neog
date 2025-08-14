require('dotenv').config()
const mongoose = require('mongoose')
const mongoUri  = process.env.MONGODB

async function connectDb (){

await    mongoose.connect(mongoUri).then(()=>{
    console.log("mongodb connected successfuly")
}).catch((error)=>{
    console.log("an error while conection" ,error)
})
}

module.exports = {connectDb}


