const productService = require("./productService");

function addProduct(req, res) {
    try {
        const { name, price } = req.body;

        if (!name || price === undefined) {
            return res.status(400).json({
                success: false,
                message: "Product name and price are required"
            });
        }

        const product = productService.createProduct(name, price);

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
}

function listProducts(req, res) {
    return res.status(200).json({
        success: true,
        data: productService.getProducts()
    });
}

function getProductById(req, res) {
    try {
        const { id } = req.params;
        const product = productService.getProductById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
}

function updateProduct(req, res) {
    try {
        const { id } = req.params;
        const updatedData = req.body;
        const product = productService.updateProduct(id, updatedData);

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: product
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
}

function deleteProduct(req, res) {
    try {
        const { id } = req.params;
        const product = productService.deleteProduct(id);

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: product
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = {
    addProduct,
    listProducts,
    getProductById,
    updateProduct,
    deleteProduct
};