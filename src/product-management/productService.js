const products = [];

function createProduct(name, price) {
    if (!name || typeof name !== "string" || !name.trim()) {
        throw new Error("Valid product name is required");
    }

    if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
        throw new Error("Valid product price is required");
    }

    if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    throw new Error("Price must be a valid positive number");
}

    const product = {
        id: products.length + 1,
        name: name.trim(),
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

function deleteProduct(id) {
    const index = products.findIndex(
        product => product.id === Number(id)
    );

    if (index === -1) {
        throw new Error("Product not found");
    }

    return products.splice(index, 1)[0];
}

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
};