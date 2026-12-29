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

module.exports = {
    createProduct,
    getProducts,
    getProductById
};