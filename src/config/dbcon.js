require('dotenv').config()
const mongoose=require('mongoose')

const DbConnection=async()=>{
    try{

       const conn=await mongoose.connect(process.env.MONGO_URL)
       if(!conn){
        console.log('failed to connect')
       }else{
        console.log('database connected successfully')
       }

    }catch(error){
        console.log(error.message)
    }

}

module.exports=DbConnection