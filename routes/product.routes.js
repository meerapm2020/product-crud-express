import express, { Router } from 'express'
import { getAllProducts } from '../controllers/product.controllers.js'
import { addProducts } from '../controllers/product.controllers.js'
import { deleteProducts } from '../controllers/product.controllers.js'
import { editProducts } from '../controllers/product.controllers.js'


const router=Router()

router.get("/",getAllProducts)
//router.get("/cart") localhost:3000/products/cart
router.post("/",addProducts)
router.delete("/:id",deleteProducts)
router.put("/:id",editProducts)


export default router