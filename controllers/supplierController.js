const Supplier = require('../models/supplier');

// 📍 Hiển thị danh sách nhà cung cấp
exports.index = async(req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render('suppliers/index', { suppliers });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching suppliers');
    }
};

// 📍 Form thêm mới
exports.new = (req, res) => {
    res.render('suppliers/form', { supplier: {} });
};

// 📍 Xử lý thêm mới
exports.create = async(req, res) => {
    try {
        await Supplier.create(req.body);
        res.redirect('/suppliers');
    } catch (err) {
        console.error(err);
        res.status(400).send('Error creating supplier');
    }
};

// 📍 Form sửa
exports.edit = async(req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        if (!supplier) return res.status(404).send('Supplier not found');
        res.render('suppliers/form', { supplier });
    } catch (err) {
        console.error(err);
        res.status(400).send('Error fetching supplier');
    }
};

// 📍 Xử lý cập nhật
exports.update = async(req, res) => {
    try {
        await Supplier.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/suppliers');
    } catch (err) {
        console.error(err);
        res.status(400).send('Error updating supplier');
    }
};

// 📍 Xóa
exports.delete = async(req, res) => {
    try {
        await Supplier.findByIdAndDelete(req.params.id);
        res.redirect('/suppliers');
    } catch (err) {
        console.error(err);
        res.status(400).send('Error deleting supplier');
    }
};