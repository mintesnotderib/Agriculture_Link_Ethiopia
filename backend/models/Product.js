
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: 100
    },

    category: {
      type: String,
      required: true,
      enum: [

        "Cereals",
        "Vegetables",
        "Fruits",
        "Coffee",
        "Pulses",
        "Oilseeds",
        "Livestock",
        "Other"
      ]
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    quantity: {
      type: Number,
      required: true,
      min: 0
    },

    unit: {
      type: String,
      required: true,
      enum: ["kg", "quintal", "ton", "piece", "liter", "bag"]
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    image: {
      type: String,
      default: ""
    },

   status: {
  type: String,
  enum: ["available", "unavailable"],
  default: "available"
}
  },
  { timestamps: true }
);

productSchema.index({ name: "text", description: "text" });
productSchema.index({ category: 1, location: 1, status: 1 });

const Product = mongoose.model("Product", productSchema);

export default Product;
