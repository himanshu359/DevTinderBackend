const mongoose = require('mongoose')

const connectDb = async()=>{
    await mongoose.connect('mongodb+srv://himanshus359_db_user:XAFKpV4NSD1OMGFj@devtinder.dpbkmzx.mongodb.net/devtinder')
}

module.exports ={
   connectDb 
}

