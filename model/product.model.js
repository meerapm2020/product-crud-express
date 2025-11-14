import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required:true,
    trim:true,
  },
});



const Product =mongoose.model("product", productSchema);
export default Product;