// import Contract from "../models/contractModel.js";

// export const createContract = async (req, res) => {
//   try {
//     const contract = await Contract.create({ ...req.body, farmer: req.user.id });
//     res.status(201).json(contract);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// export const getContracts = async (req, res) => {
//   try {
//     const contracts = await Contract.find()
//       .populate("farmer contractor", "name email");
//     res.json(contracts);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
