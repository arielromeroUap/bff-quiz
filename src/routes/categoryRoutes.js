const { Router } = require('express');
const { getCategories } = require('../controllers/categoryController');

// const express = require('express');
// console.log(express); 

const router = Router();

// GET /api/categories
router.get('/', getCategories);

module.exports = router;
