const express = require('express');
const router = express.Router();
const {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
} = require('../controllers/itemController');

// Routes
router.route('/')
  .get(getAllItems)      // GET /api/items
  .post(createItem);     // POST /api/items

router.route('/:id')
  .get(getItemById)      // GET /api/items/:id
  .put(updateItem)       // PUT /api/items/:id
  .delete(deleteItem);   // DELETE /api/items/:id

module.exports = router;
