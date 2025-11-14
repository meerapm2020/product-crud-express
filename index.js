import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./database.js";
import Product from "./model/product.model.js";
import productRoutes from "./routes/product.routes.js";


const app = express();


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("App started");
});

app.use("/products", productRoutes);





//create a product-post



//update product


//delete product



connectDB().then(() => {
  app.listen(3000, () => {
    console.log(`✅ Server running at http://localhost:3000`);
  });
});
