import app from "./index.js";
import dotenv from "dotenv";
dotenv.config();
import {connectToMongodb} from "../Ecom-api/src/config/mongodb.js";

app.listen(process.env.PORT || 3000,()=>{
    console.log(`Server is listening in ${process.env.PORT || 3000 }!`);
    connectToMongodb();
})