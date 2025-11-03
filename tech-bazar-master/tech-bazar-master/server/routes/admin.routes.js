const {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/admin.controller")

const router = require("express").Router()

router
    .get("/products", getProducts)
    .post("/create-product", createProduct)
    .put("/update-product/:pid", updateProduct)
    .delete("/delete-product/:pid", deleteProduct)

module.exports = router