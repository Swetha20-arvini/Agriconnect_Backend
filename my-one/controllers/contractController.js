// const Contract = require('../models/contractModel');

// // Get all contractors
// const getContracts = async (req, res) => {
//   const contracts = await Contract.find().populate('user', 'name email location');
//   // res.status(200).json(contracts);
// };

// // Create contractor profile
// const createContract = async (req, res) => {
//   const { service, experience, rating, location } = req.body;
//   const contract = await Contract.create({
//     user: req.user._id,
//     service,
//     experience,
//     rating,
//     location
//   });
//   res.status(201).json(contract);
// };

// module.exports = { getContracts, createContract };
