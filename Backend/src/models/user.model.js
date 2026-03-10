import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: [true, "Name must be unique"],
    },
  email: {
    type: String,
    required: true,
    unique: [true, "Email must be unique"],
    },
  password: {
    type: String,
    required: true,
    }
  },
  {
    timestamps: true,
    }
  );
  
  export default mongoose.model("User", userSchema);
  