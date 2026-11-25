import express, { json } from "express"
import { connectDB } from "./config/db.js";
import cors from "cors"
import productRoute from "./route/product.js"
import userRoute from "./route/user.js"
import { envConfig } from "./config/envConfig.js";

const port = envConfig.port;
const server = express()
server.use(cors());

server.get("/", (req,res)=>{
    res.status(200).send("Welcome to October Server")
})

server.use((req, res)=>{
    res.status(400).send("Route not found")
})

server.use("/uploads", express.static("uploads"));

server.use(json());
server.use("/product", productRoute)
server.use("/auth", userRoute)


connectDB();
server.listen(port, ()=> {
    console.log(`Server is running on port :${port}`);
})