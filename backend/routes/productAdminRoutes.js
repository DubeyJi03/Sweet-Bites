const express = require("express");
const Product = require("../models/Product");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

// @route POST /api/admin/products
// @desc Create a new product (admin only)
// @access private/admin
router.post("/", protect, admin, async (req, res) => {
    try {
        const { 
            name, 
            description, 
            price, 
            countInStock,
            sku, 
            category, 
            collections,
            weights, 
            flavours, 
            images,
        } = req.body;

        // Basic validation: Check for required fields
        if (!name || !price || !sku || !category) {
            return res.status(400).json({ message: "Name, price, SKU, and category are required fields." });
        }

        const newProduct = new Product({
            name,
            description,
            price,
            countInStock,
            sku,
            category,
            collections,
            weights,
            flavours,
            images,
            user: req.user._id, // Assign the logged-in admin's ID
        });

        const createdProduct = await newProduct.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        console.error("Error creating product:", error);
        res.status(500).json({ message: "Server Error" });
    }
});

// @route GET /api/admin/products
// @desc Get all products (admin only)
// @access private/admin
router.get("/", protect, admin, async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ message: "Server Error" });
    }
});

// @route PUT /api/admin/products/:id
// @desc Update a product (admin only)
// @access private/admin
router.put("/:id", protect, admin, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        const {
            name,
            description,
            price,
            countInStock,
            sku,
            category,
            collections,
            weights,
            flavours,
            images,
        } = req.body;

        product.name = name ?? product.name;
        product.description = description ?? product.description;
        product.price = price ?? product.price;
        product.countInStock = countInStock ?? product.countInStock;
        product.sku = sku ?? product.sku;
        product.category = category ?? product.category;
        product.collections = collections ?? product.collections;
        product.weights = weights ?? product.weights;
        product.flavours = flavours ?? product.flavours;
        product.images = images ?? product.images;

        const updatedProduct = await product.save();
        res.status(200).json(updatedProduct);
    } catch (error) {
        console.error("Error updating product:", error);
        res.status(500).json({ message: "Server Error" });
    }
});

// @route DELETE /api/admin/products/:id
// @desc Delete a product (admin only)
// @access private/admin
router.delete("/:id", protect, admin, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        await Product.deleteOne({ _id: req.params.id });
        res.status(200).json({ message: "Product removed" });
    } catch (error) {
        console.error("Error deleting product:", error);
        res.status(500).json({ message: "Server Error" });
    }
});

module.exports = router;