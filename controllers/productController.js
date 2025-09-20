const Product = require('../models/product');
const Supplier = require('../models/supplier');

// 📍 Hiển thị danh sách sản phẩm
exports.index = async(req, res) => {
    try {
        const products = await Product.find().populate('supplierId');
        res.render('products/index', { products });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching products');
    }
};

// 📍 Form thêm mới
exports.new = async(req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render('products/form', { product: {}, suppliers });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error loading form');
    }
};

// 📍 Xử lý thêm mới
exports.create = async(req, res) => {
    try {
        await Product.create(req.body);
        res.redirect('/products');
    } catch (err) {
        console.error(err);
        res.status(400).send('Error creating product');
    }
};

// 📍 Form sửa
exports.edit = async(req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).send('Product not found');
        const suppliers = await Supplier.find();
        res.render('products/form', { product, suppliers });
    } catch (err) {
        console.error(err);
        res.status(400).send('Error fetching product');
    }
};

// 📍 Xử lý cập nhật
exports.update = async(req, res) => {
    try {
        await Product.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/products');
    } catch (err) {
        console.error(err);
        res.status(400).send('Error updating product');
    }
};

// 📍 Xóa
exports.delete = async(req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect('/products');
    } catch (err) {
        console.error(err);
        res.status(400).send('Error deleting product');
    }
};