const productService = require("./productService");

function addProduct(req, res) {
    try {
        const { name, price } = req.body;
        const product = productService.createProduct(name, price);

        res.status(201).json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
}

function listProducts(req, res) {
    try {
        res.json({
            success: true,
            data: productService.getProducts()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve products"
        });
    }
}

module.exports = {
    addProduct,
    listProducts
};