import bcrypt from 'bcrypt';
import { userModel } from '../model/userDataSchema.js';
import jwt from 'jsonwebtoken';

export const signUpController = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body

        if (!firstName || !lastName || !email || !password) {
            res.status(400).json({
                message: "required fields are missing",
                status: false,
            });
        };

        const encryptPassword = await bcrypt.hash(password, 10);

        const userObJ = {
            firstName,
            lastName,
            email,
            password: encryptPassword,
        };

        const saveData = await userModel.create(userObJ)

        var token = jwt.sign({ email, password }, process.env.JWT_PRV_KEY);

        res.status(200).json({
            message: "User Created Seccessfully..",
            token

        });

    } catch (error) {

        res.status(500).json({
            message: "Internal Server Error",
            error,
        });

    };

};