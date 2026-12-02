import mongoose from "mongoose";
import Product from "../models/product.js";
import User from "../models/user.js"
import cloudinary from "../config/cloudinary.js";
import { validationResult } from "express-validator";

export const addProduct = async (req, res) => {
    // Inside your addProduct controller:
    try {
        const image = req.file;
        console.log(image);
        const validate = validationResult(req);
        if (!validate.isEmpty()) {
            return res.status(400).json({ status: false, message: "Validation error", errors: validate.array()?.[0].msg })
        }
        const { title, description, price, stock } = req.body;

        const stream = cloudinary.uploader.upload_stream(
            { folder: "october-cohort" },
            async (error, result) => {
                if (error) {
                    console.log("error_message: ", error);

                    return res.status(500).json({ status: false, message: error.message })
                }

                const productData = {
                    ...req.body,
                    userId: req.id,
                    image: result.secure_url,
                    imageId: result.public_id
                }

                const product = await Product.create(productData)
                return res
                    .status(200)
                    .json({ status: true, message: "Product Created Successfully", product });
            }
        )

        stream.end(req.file.buffer)
    } catch (error) {
        console.log(error);
        return res.status(500).json({ status: false, message: error.message });
    }
};

export const getAllProduct = async (req, res) => {
    try {
        const product = await Product.find();
        if (!product) {
            return res
                .status(404)
                .json({ status: false, message: "Product not Found" });
        }
        return res
            .status(200)
            .json({
                status: true,
                message: "Fetch Products SuccessFully",
                product,
                length: product.length,
            });
    } catch (error) {
        +
            console.log(error);
        return res.status(500).json({ status: false, message: error.message });
    }
};

export const getSingleProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res
                .status(404)
                .json({ status: false, message: "Product not Found" })
        }

        return res
            .status(200)
            .json({
                status: true,
                message: "Product Fetched Successfully",
                product
            })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ status: false, message: error.message })
    }
}

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res
                .status(400)
                .json({ status: false, message: "Invalid product id" });
        }

        const product = await Product.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true,
        })
        if (!product) {
            return res
                .status(404)
                .json({ status: false, message: "Product not Found" })
        }

        return res.status(200).json({
            status: true,
            message: "Product Updated Succesfully",
            product
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ status: false, message: error.message })
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res
                .status(400)
                .json({ status: false, message: "Invalid product id" })
        }


        const productData = await Product.findById(id)
        if (productData.userId.toString() !== req.userId) {
            return res.status(403).json({ message: "Not allowed" });
        }
        console.log(productData.imageId);

     

        cloudinary.uploader
            .destroy(productData.imageId, { invalidate: true },
                async (error, result) => {
                    if (error) {
                        console.log("Error: ", error);

                        return res.status(500).json({ status: false, message: error.message })

                    }
                    const product = await Product.findByIdAndDelete(id);
                    return res
                        .status(200)
                        .json({
                            status: true, message: "Product Deleted Successfully",
                            product
                        })
                }
            )




    } catch (error) {
        console.log(error);
        return res
            .status(500)
            .json({ status: false, message: error.message })
    }
}

