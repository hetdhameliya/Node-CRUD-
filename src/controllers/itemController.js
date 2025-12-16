const Item = require('../models/Item');

// @desc    Create a new item
// @route   POST /api/create
// @access  Public
const createItem = async (req, res) => {
  try {
    const { name, description, status } = req.body;

    // Validation
    if (!name || !description || !status) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, description, status',
      });
    }

    // Create item
    const item = await Item.create({
      name,
      description,
      status,
    });

    res.status(201).json({
      success: true,
      message: 'Item created successfully',
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Get all items
// @route   GET /api/get
// @access  Public
const getAllItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Update an item
// @route   PUT /api/update/:id
// @access  Public
const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, status } = req.body;

    // Check if item exists
    let item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    // Update item
    item = await Item.findByIdAndUpdate(
      id,
      { name, description, status },
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: 'Item updated successfully',
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Delete an item
// @route   DELETE /api/delete/:id
// @access  Public
const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if item exists
    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    // Delete item
    await Item.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Item deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

module.exports = {
  createItem,
  getAllItems,
  updateItem,
  deleteItem,
};
