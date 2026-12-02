import express, { json } from "express"
import { connectDB } from "./config/db.js";
import cors from "cors"
import productRoute from "./route/product.js"
import userRoute from "./route/user.js"
import cartRoute from "./route/cart.js"
import { envConfig } from "./config/envConfig.js";
import http from 'http'
import {Server, Socket} from "socket.io"
import { log } from "console";

const port = envConfig.port;
const app = express()
app.use(json());
app.use(cors());
const server = http.createServer(app)

const io = new Server(server, {
    cors: {origin: '*'}
})

let userCount = 0

io.on("connection", (Socket)=>{
    userCount++
    const userNumber = userCount
    console.log(`user ${userNumber} connected`, Socket.id);
    Socket.emit("welcome", `Hello! user ${userNumber} You are welcome to the Group`)

    Socket.on("sender", (msg)=>{
        console.log(msg);

        Socket.broadcast.emit("sender", msg)
    })
})

app.get("/", (req,res)=>{
    res.status(200).send("Welcome to October Server")
})

app.use("/uploads", express.static("uploads"));

app.use("/product", productRoute)
app.use("/auth", userRoute)
app.use("/cart", cartRoute)

app.use((req, res)=>{
    res.status(400).send("Route not found")
})


connectDB();
server.listen(port, ()=> {
    console.log(`Server is running on port :${port}`);
})