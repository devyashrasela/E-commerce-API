import express, { urlencoded } from "express";
import swagger from "swagger-ui-express";
import ProductRouter from "./src/features/product/product.routes.js";
import UserRouter from "./src/features/user/user.routes.js";
import bodyParser from "body-parser";
import jwtAuth from "./src/middlewares/jwt.middleware.js";
import cookieParser from "cookie-parser";
import CartRouter from "./src/features/cart/cart.routes.js";
import apiDocs from "./swagger.json" with { type: "json" };
import cors from "cors";
import loggerMiddleware from "./src/middlewares/logger.middleware.js";

const app = new express();

app.use(bodyParser.json());
app.use(cookieParser());
let corsOptions = {
    origin:"http://127.0.0.1:5500",
    credentials: true
};
app.use(cors(corsOptions));
app.use(loggerMiddleware);
app.use("/api-docs",swagger.serve,swagger.setup(apiDocs));
app.use("/api/product",jwtAuth,ProductRouter);
app.use("/api/cartItem",jwtAuth,CartRouter);
app.use("/api/user",UserRouter);
app.use((req,res)=>{
    res.status(404).send("API not found. Please check our documentation for more information at localhost:3000/api-dics"); 
})

export default app;
