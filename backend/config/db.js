import mongoose, { connect } from "mongoose";
  export  const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://Delivery:dhool68839197@cluster0.maxjc6n.mongodb.net/food-del').then(()=>console.log("DB connected"));
}