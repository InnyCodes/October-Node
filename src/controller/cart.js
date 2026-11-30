import Cart from "../models/cart.js"
import Product from "../models/product.js"


export const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.userId }).populate('items.product', 'title price image')

        return res.status(200).json({
            status: true,
            cart: cart || { items: [] },
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ status: false, message: 'Something went wrong' })
    }
}

export const addToCart = async (req, res) => {
    try {
        const { id } = req.params
        const { quantity = 1 } = req.body

        const productData = await Product.findById(id)
        if (!productData) {
            return res.status(404).json({ message: 'Product not found' })
        }

        let cart = await Cart.findOne({ user: req.userId })
        if (!cart) cart = new Cart({ user: req.userId, items: [] })

        const existing = cart.items.find((i) => i.product.toString() === id)
        if (existing) existing.quantity += quantity
        else cart.items.push({ product: id, quantity })

        await cart.save()
        res.status(201).json({ cart })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Something went wrong' })
    }
}

export const clearCart = async (req, res) => {
    try {
        await Cart.findOneAndUpdate({ user: req.userId }, { items: [] })
        return res.status(200).json({ status: true, message: 'Cart cleared' })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ status: false, message: 'Something went wrong' })
    }
}