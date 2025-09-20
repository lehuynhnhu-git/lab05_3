const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// 📍 Hiển thị danh sách sản phẩm
router.get('/', productController.index);

// 📍 Form thêm sản phẩm
router.get('/new', productController.new);

// 📍 Xử lý thêm sản phẩm
router.post('/new', productController.create);

// 📍 Form sửa sản phẩm
router.get('/:id/edit', productController.edit);

// 📍 Xử lý cập nhật sản phẩm
router.post('/:id/edit', productController.update);

// 📍 Xóa sản phẩm
router.get('/:id/delete', productController.delete);

module.exports = router;