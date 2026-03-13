const mongoose = require("mongoose");

const connectdb= async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to mongo");
    }catch(e){
        console.error(`Unable to connect to mongo: ${e}`);
        process.exit(1);
    }
};

module.exports=connectdb;