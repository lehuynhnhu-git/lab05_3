const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const sessionConfig = require('./config/session');
const authRoutes = require('./routes/auth');
const indexRoutes = require('./routes/index');
const supplierRoutes = require('./routes/suppliers');
const productRoutes = require('./routes/products');
const authMiddleware = require('./middleware/auth');



const app = express();
app.use((req, res, next) => {
    res.locals.session = req.session; // mọi view EJS đều có biến session
    next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

app.use(sessionConfig);

app.use('/', indexRoutes);
app.use('/', authRoutes);
app.use('/suppliers', authMiddleware, supplierRoutes);
app.use('/products', authMiddleware, productRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB connected');
        app.listen(process.env.PORT || 3000, () =>
            console.log(`🚀 Server running at http://localhost:${process.env.PORT || 3000}`)
        );
    })
    .catch(err => console.error(err));