import mongoose from "mongoose";


export const connectDB =async()=>{
    // await mongoose.connect('mongodb+srv://<db_username>:007007007@cluster0.v4tbpfk.mongodb.net/blog-app')
    await mongoose.connect('mongodb://localhost:27017')
    console.log('DB connected ✅');
    
}