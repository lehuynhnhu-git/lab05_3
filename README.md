# Lab05_3 - CRUD + Authentication (Node.js + Express + MongoDB + EJS)

## 📖 Giới thiệu
Dự án Lab05_3 xây dựng website theo mô hình MVC với các chức năng chính:
- **CRUD Nhà cung cấp (Supplier)**: tên, địa chỉ, số điện thoại.
- **CRUD Sản phẩm (Product)**: tên, giá, số lượng, tham chiếu đến nhà cung cấp.
- **Authentication (User)**: đăng ký, đăng nhập, đăng xuất, hồ sơ người dùng.
- Quản lý session và cookie để kiểm tra đăng nhập.
- Giao diện render bằng **EJS** + CSS.

---

## 🏗️ Kiến trúc thư mục
lab05_3/
│── app.js
│── package.json
│── .env
│── .gitignore
│
├── models/
│ ├── user.js
│ ├── supplier.js
│ └── product.js
│
├── controllers/
│ ├── authController.js
│ ├── supplierController.js
│ └── productController.js
│
├── routes/
│ ├── auth.js
│ ├── suppliers.js
│ └── products.js
│
├── middleware/
│ └── auth.js
│
├── views/
│ ├── index.ejs
│ ├── profile.ejs
│ ├── login.ejs
│ ├── register.ejs
│ ├── products/
│ │ ├── index.ejs
│ │ ├── new.ejs
│ │ └── edit.ejs
│ ├── suppliers/
│ │ ├── index.ejs
│ │ ├── new.ejs
│ │ └── edit.ejs
│ └── partials/
│ ├── header.ejs
│ └── footer.ejs
│
└── public/
└── css/
└── style.css

Tên sinh viên: Lê Huỳnh Như
MSSV: 22651101
