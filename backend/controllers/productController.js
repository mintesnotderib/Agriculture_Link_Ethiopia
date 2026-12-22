
import Product from "../models/Product.js";

// @desc Get all available products
// @route GET /api/products
export const getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      location,
      minPrice,
      maxPrice,
      page = 1,
      limit = 12
    } = req.query;

    const filter = { status: "available" };

    // Partial, case-insensitive product search
    if (search?.trim()) {
      const escapedSearch = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const searchRegex = new RegExp(escapedSearch, "i");

      filter.$or = [
        { name: searchRegex },
        { category: searchRegex },
        { description: searchRegex },
        { location: searchRegex }
      ];
    }

    if (category) {
      filter.category = category;
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const pageNumber = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(50, Math.max(1, Number(limit) || 12));

    const total = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .populate("farmer", "name location phone")
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize);

    res.status(200).json({
      success: true,
      total,
      page: pageNumber,
      pages: Math.ceil(total / pageSize),
      products
    });
  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch products"
    });
  }
};

// @desc Get single product
// @route GET /api/products/:id
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("farmer", "name location phone email");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      product
    });
  } catch (error) {
    console.error("Get product error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch product"
    });
  }
};

// @desc Create product
// @route POST /api/products
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      price,
      quantity,
      unit,
      location
    } = req.body;

    if (
      !name ||
      !category ||
      !description ||
      price === undefined ||
      quantity === undefined ||
      !unit ||
      !location
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required product fields"
      });
    }

    const product = await Product.create({
      farmer: req.user._id,
      name,
      category,
      description,
      price: Number(price),
      quantity: Number(quantity),
      unit,
      location,
      image: req.file ? req.file.path : ""
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });
  } catch (error) {
    console.error("Create product error:", error);

    res.status(400).json({
      success: false,
      message: error.message || "Failed to create product"
    });
  }
};

// @desc Update own product
// @route PUT /api/products/:id
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    if (product.farmer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own products"
      });
    }

    const allowedFields = [
      "name",
      "category",
      "description",
      "price",
      "quantity",
      "unit",
      "location",
      "status"
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    // Save the Cloudinary URL
    if (req.file) {
      product.image = req.file.path;
    }

    await product.save();

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    console.error("Update product error:", error);

    res.status(400).json({
      success: false,
      message: error.message || "Failed to update product"
    });
  }
};

// @desc Delete own product
// @route DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    if (product.farmer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own products"
      });
    }

    await product.deleteOne();

    res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });
  } catch (error) {
    console.error("Delete product error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete product"
    });
  }
};

// @desc Get products belonging to logged-in farmer
// @route GET /api/products/my-products
export const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({
      farmer: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    console.error("Get my products error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch your products"
    });
  }
};
