const express = require('express');
const router = express.Router();
const {
  createItem,
  getAllItems,
  updateItem,
  deleteItem,
} = require('../controllers/itemController');

// Routes
router.post('/create', createItem);
router.get('/get', getAllItems);
router.put('/update/:id', updateItem);
router.delete('/delete/:id', deleteItem);

module.exports = router;
