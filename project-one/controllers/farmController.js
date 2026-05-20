// import Farm from "../models/farmModel.js";

// export const createFarm = async (req, res) => {
//   try {
//     const farm = await Farm.create({ ...req.body, owner: req.user.id });
//     res.status(201).json(farm);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// export const getFarms = async (req, res) => {
//   try {
//     const farms = await Farm.find().populate("owner", "name email");
//     res.json(farms);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
