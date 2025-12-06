const CategorySchema = require("../models/CategorySchema");

const createCategory = async (req,res) => {
   console.log(req.body);
}

const updateCategory = async (req,res) => {
   console.log(req.body);
}

const deleteCategory = async (req,res) => {
   console.log(req.body);
}

const findCategoryById = async (req,res) => {
   console.log(req.body);
}

const findAllCategories = async (req,res) => {
   console.log(req.body);
}

module.exports = {
   createCategory,
   updateCategory,
   deleteCategory,
   findCategoryById,
   findAllCategories
}
