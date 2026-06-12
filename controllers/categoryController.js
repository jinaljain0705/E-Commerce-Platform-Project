const Category = require('../models/Category');

exports.getCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        res.render('categoryList', { categories });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.createCategory = async (req, res) => {
    try {
        const category = new Category({ name: req.body.name });
        await category.save();
        res.redirect('/categories');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.deleteCategory = async (req, res) => {
    try {
        await Category.findByIdAndDelete(req.params.id);
        res.redirect('/categories');
    } catch (err) {
        res.status(500).send(err.message);
    }
};
