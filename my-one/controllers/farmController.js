// const Farm = require('../models/farmModel');

// // Get all farms
// const getFarms = async (req, res) => {
//   const farms = await Farm.find().populate('user', 'name email location');
//   res.status(200).json(farms);
// };

// // Create a farm
// // const createFarm = async (req, res) => {
//   const { farmName, crops, size, location } = req.body;
//   const farm = await Farm.create({ user: req.user._id, farmName, crops, size, location });
//   res.status(201).json(farm);
// };

// module.exports = { getFarms, createFarm };
