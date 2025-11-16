import { userModel } from "../model/userDataSchema.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400).json({
                message: "required fields are missing",
                status: false,
            })
            return;
        }

        const getData = await userModel.findOne({ email })

        if (!getData) {
            res.json({
                message: 'Invalid Credentials !!'
            });
            return;
        }

        const comparePassword = await bcrypt.compare(password, getData.password);

        if (!comparePassword) {
            res.json({
                message: "Invalid Credentials !!"
            });
            return;

        }

        var token = jwt.sign({ email }, process.env.JWT_PRV_KEY);

        res.status(200).json({
            message: "Login Seccessfully...",
            token
        })

    } catch (error) {

        res.status(500).json({

            message: "Inernal Server Error",
            error
        })

    }

}