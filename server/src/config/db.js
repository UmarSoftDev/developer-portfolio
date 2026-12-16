import mongoose from 'mongoose';



const connectDB = async function(){
    try{
       await mongoose.connect(process.env.MONGODB_URI);
       console.log("MongoDB connected successfully!");
    } catch(err){
        
         throw err;
    }
}

export default connectDB;




