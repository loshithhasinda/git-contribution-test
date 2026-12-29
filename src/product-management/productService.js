const products = [];

function createProduct(name, price) {
    if (!name || typeof price !== "number" || price <= 0) {
        throw new Error("Valid product name and price are required");
    }

    const product = {
        id: products.length + 1,
        name,
        price,
        createdAt: new Date()
    };

    products.push(product);
    return product;
}

function getProducts() {
    return products;
}

function getProductById(id) {
    return products.find(product => product.id === Number(id));
}

function updateProduct(id, updatedData) {
    const product = getProductById(id);

    if (!product) {
        throw new Error("Product not found");
    }

    if (updatedData.name) {
        product.name = updatedData.name;
    }

    if (updatedData.price !== undefined) {
        if (typeof updatedData.price !== "number" ||
            updatedData.price <= 0) {
            throw new Error("Invalid product price");
        }

        product.price = updatedData.price;
    }

    return product;
}

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct
};