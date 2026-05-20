// const Cart = require('../models/cartModel');

// // Get cart for a user
// const getCart = async (req, res) => {
//   const cart = await Cart.findOne({ user: req.user._id });
//   res.status(200).json(cart || { items: [], totalPrice: 0 });
// };

// // Add/update cart items
// const addToCart = async (req, res) => {
//   const { items } = req.body; // Array of { productId, name, quantity, price }
//   const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   let cart = await Cart.findOne({ user: req.user._id });

//   if (cart) {
//     cart.items = items;
//     cart.totalPrice = totalPrice;
//     await cart.save();
//   } else {
//     cart = await Cart.create({
//       user: req.user._id,
//       items,
//       totalPrice
//     });
//   }

//   res.status(200).json(cart);
// };

// // Clear cart after payment
// const clearCart = async (req, res) => {
//   await Cart.findOneAndDelete({ user: req.user._id });
//   res.status(200).json({ message: 'Cart cleared after payment' });
// };

// module.exports = { getCart, addToCart, clearCart };
