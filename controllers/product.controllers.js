import Product from "../model/product.model.js";

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ succes: false, message: "unnexpected system erro" });
  }
};

export const addProducts= async(req,res)=>{
    try{
        const newName = req.body.name;
  const newPrice = req.body.price;
  if (newName && newName.trim() !== "") {
    const newProduct = await Product.create({
      name: newName.trim(),
      price: newPrice,
    });
    res.status(201).json(newProduct);
  } else {
    res.status(400).json({ message: "Name cannot be empty" });
  }

    }catch(error){
        res.status(500).json({success:false, message:"unexpected system error"});
    }
}

export const deleteProducts=async(req,res)=>{
    try{
    const id = req.params.id;
  await Product.deleteOne({ _id: id });
  res.json({ success: true });

    }catch(error){
        res.status(500).json({success:false, message:"unexpected system error"});
    }
}

export const editProducts=async(req,res)=>{
      try {
    const id = req.params.id;
    const { name, price } = req.body;

    const updateFields = {};
    if (name !== undefined) updateFields.name = name;
    if (price !== undefined) updateFields.price = price;

    const result = await Product.updateOne({ _id: id }, { $set: updateFields });

    if (result.modifiedCount > 0) {
      res.json({ success: true, message: "Product updated successfully" });
    } else {
      res.status(404).json({ success: false, message: "Product not found" });
    }
  } catch (error) {
    console.error("Error updating todo:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }

}
