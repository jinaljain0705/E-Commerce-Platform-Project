const Product = require('../models/Product');
const Category = require('../models/Category');
const User = require('../models/User');

exports.getAllProducts = async (req, res) => {
    try {
        const queryFilter = {};
        if (req.query.category) queryFilter.category = req.query.category;

        const products = await Product.find(queryFilter).populate('category').populate('createdBy');
        const categories = await Category.find();
        
        res.render('productsList', { products, categories, selectedCategory: req.query.category });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.getProductForm = async (req, res) => {
    try {
        const categories = await Category.find();
        res.render('productsForm', { categories });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.createProduct = async (req, res) => {
    const { title, price, description, category } = req.body;
    try {
        const product = new Product({
            title, price, description, category, createdBy: req.user.id
        });
        const savedProduct = await product.save();

        await User.findByIdAndUpdate(req.user.id, { $push: { myProducts: savedProduct._id } });
        res.redirect('/products');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.getMyProducts = async (req, res) => {
    try {
        const populatedUser = await User.findById(req.user.id).populate({
            path: 'myProducts',
            populate: { path: 'category' }
        });
        res.render('myProducts', { products: populatedUser.myProducts });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('category').populate('createdBy');
        if (!product) return res.status(404).send('Product not found.');
        res.render('productItem', { product });
    } catch (err) {
        res.status(500).send(err.message);
    }
};
