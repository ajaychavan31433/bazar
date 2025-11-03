const expressAsyncHandler = require("express-async-handler");
const Product = require("../models/Product");
const productUpload = require("../utils/upload");
const cloud = require("../utils/cloud");

const path = require("path")

exports.getProducts = expressAsyncHandler(async (req, res) => {
    const result = await Product.find()
    res.json({ message: "product fetch success", result })
})
exports.createProduct = expressAsyncHandler(async (req, res) => {
    productUpload(req, res, async err => {
        if (err) {
            console.log(err)
            return res.status(400).json({ message: "unable to upload" })
        }
        const image = []
        for (const item of req.files) {
            const { secure_url } = await cloud.uploader.upload(item.path)
            image.push(secure_url)
        }
        await Product.create({ ...req.body, varients: JSON.parse(req.body.varients), image })
        res.json({ message: "product create success" })
    })
})
exports.updateProduct = expressAsyncHandler(async (req, res) => {
    productUpload(req, res, async err => {
        if (err) {
            console.log(err)
            return res.status(400).json({ message: "unable to upload" })

        }
        const { remove } = req.body
        const { pid } = req.params
        const result = await Product.findById(pid)
        const img = result.image.filter(item => !remove.includes(item))
        // 🤞 expecting array from frontend
        // remove imagesss
        const p = []
        for (const item of JSON.parse(remove)) {
            const name = path.basename(item).split(".")[0]
            p.push(cloud.uploader.destroy(name))
        }
        await Promise.all(p)
        //upload 
        const image = []
        for (const item of req.files) {
            const { secure_url } = await cloud.uploader.upload(item.path)
            image.push(secure_url)
        }
        const allImage = img.concat(image)
        await Product.findByIdAndUpdate(pid, { ...req.body, image: allImage })
        res.json({ message: "product update success" })

    })
})
exports.deleteProduct = expressAsyncHandler(async (req, res) => {
    const { pid } = req.params
    const result = await Product.findById(pid)

    const p = []
    for (const item of result.image) {
        const name = path.basename(item).split(".")[0]
        p.push(cloud.uploader.destroy(name))
    }
    await Promise.all(p)
    await Product.findByIdAndDelete(pid)

    res.json({ message: "product delete success" })
})


