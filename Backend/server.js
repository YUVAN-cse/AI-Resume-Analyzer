import dotenv from "dotenv";
dotenv.config();


import { resume, selfDescription, jobDescription } from "./src/services/temp.js";

import app from "./src/app.js";
import connectDB from "./src/config/database.js";
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
})
.catch((error) => console.log(error));

