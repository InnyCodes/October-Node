import mongoose from "mongoose";
import { type } from "os";

const cartSchema = new.mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        required:true,
        unique: true,
    },
    items:{
        product:{type: mongoose.Schema.Types.ObjectId, require: true},
        quantity:{type:Number, require: true}
    }
})

const cart = mongoose.model("cart", cartSchema);
export default cart;