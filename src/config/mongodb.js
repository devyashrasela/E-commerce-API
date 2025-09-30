import {MongoClient} from "mongodb"
import dotenv from "dotenv"
dotenv.config();

const url = process.env.MONGODB_URI;

let client;
export const connectToMongodb = ()=>{
    MongoClient.connect(url)
    .then(clientInstance=>{
        client = clientInstance;
        console.log("MongoDb is Connected");
    })
    .catch(err=>{
        console.log(err);
    })
}

export const getDb = ()=>{
    return client.db();
}

