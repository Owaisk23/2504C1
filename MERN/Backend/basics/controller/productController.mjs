import express from "express";
import Product from "../model/productSchema.mjs";


let create = async (req, res) => {
    try {
        const{
            title,
            description,
            price,
            discountedPercentage,
            rating,
            stock,
            brand,
            category,
            thumbnail,
            images
        } = req.body;

        const product = new Product({
            title,
            description,
            price,
            discountedPercentage,
            rating,
            stock,
            brand,
            category,
            thumbnail,
            images
        });

        const addProd = await product.save();

        console.log("Request Body:", req.body);
        console.log("Content-Type:", req.headers['content-type']);

        res.status(201).json({
            message: "Product created successfully",
            product: addProd
        });
    } catch (error) {
        console.error("Error creating product:", error);
        if (error.name === 'ValidationError') {
            res.status(400).json({
                message: "Validation Error",
                error: error.message
            });
        } else {
            res.status(500).json({
                message: "INTERNAL SERVER ERROR",
                error: error.message
            });
        }
    }
}

const productController = {
    create
}

export default productController;