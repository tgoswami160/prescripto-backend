import mongoose from "mongoose";

const connectDB = async () => {

  try {

    await mongoose.connect(`${process.env.MONGODB_URL}/doctorAppointment`);
    console.log("Database connected!!");

  } catch (error) {
    console.log("Database connection failed!!");
    console.error(error);
    process.exit(1)
  }
};

export default connectDB;


