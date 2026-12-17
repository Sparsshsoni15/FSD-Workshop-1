import mongoose from "mongoose";
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL, )
        console.log("Database connected successfully");
    }catch (error) {
        console.error("Database not Connected.",error.message);
    }

}
  export default connectDB;
//ems
//npm init
//npm install express mongoose 
//npm install nodemon --save-dev nodemon 
