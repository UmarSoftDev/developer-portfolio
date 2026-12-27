import dotenv from 'dotenv/config';
import connectDB from './config/db.js';
import app from './app.js';


// dotenv.config();

const PORT = process.env.PORT || 5000;


const serverStart = async function(){
    try {
        await connectDB();
        
        app.listen(PORT , ()=>{
            console.log("app is running on port: ", PORT);
        })
    } catch (error) {
        console.log("Database connection failed:", error.message);
        process.exit(1);
    }
}

serverStart();