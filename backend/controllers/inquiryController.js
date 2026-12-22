import Inquiry from "../models/Inquiry.js";
import Product from "../models/Product.js";

// @desc Send an inquiry about a product
// @route POST /api/inquiries
export const createInquiry = async (req, res) => {
  try {
    const { productId, message } = req.body;

    if (!productId || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Product and message are required"
      });
    }

    const product = await Product.findById(productId);

    if (!product || product.status !== "available") {
      return res.status(404).json({
        success: false,
        message: "Available product not found"
      });
    }

    if (product.farmer.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot inquire about your own product"
      });
    }

    const inquiry = await Inquiry.create({
      product: product._id,
      buyer: req.user._id,
      farmer: product.farmer,
      message: message.trim()
    });

    const populatedInquiry = await Inquiry.findById(inquiry._id)
      .populate("product", "name price unit image")
      .populate("buyer", "name email phone location")
      .populate("farmer", "name email phone location");

    res.status(201).json({
      success: true,
      message: "Inquiry sent successfully",
      inquiry: populatedInquiry
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc Get inquiries sent or received by the logged-in user
// @route GET /api/inquiries/my-inquiries
export const getMyInquiries = async (req, res) => {
  try {
    const filter =
      req.user.role === "farmer"
        ? { farmer: req.user._id }
        : { buyer: req.user._id };

    const inquiries = await Inquiry.find(filter)
      .populate("product", "name price unit image status")
      .populate("buyer", "name email phone location")
      .populate("farmer", "name email phone location")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: inquiries.length,
      inquiries
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc Update inquiry status
// @route PATCH /api/inquiries/:id/status
export const updateInquiryStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["responded", "closed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry status"
      });
    }

    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found"
      });
    }

    if (inquiry.farmer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this inquiry"
      });
    }

    inquiry.status = status;
    await inquiry.save();

    res.status(200).json({
      success: true,
      message: "Inquiry status updated successfully",
      inquiry
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};