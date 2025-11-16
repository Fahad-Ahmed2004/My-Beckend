import { userModel } from "../model/userDataSchema.js";

export const getAllUsersController = async (req, res) => {
    try {
        const getallUsers = await userModel.find();

        res.json({
            message: "all users get",
            getallUsers,
        });
    } catch (error) {
        console.log(error);
    }
};