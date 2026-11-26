import mongoose from "mongoose";

const cartSchema = new.mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        required:true,
        unique: true,
    },
    items:{
        product:{type: mongoose.Schema.Types.ObjectId, require: true}
    }
})