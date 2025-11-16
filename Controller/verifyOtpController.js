import { otp_verification_model } from "../model/otp_verificationSchema.js";
import { userModel } from "../model/userDataSchema.js";

export const verify_OTP_Controller = async (req, res) => {
    try {
        const { email, otp_code } = req.body;

        const findUser = await userModel.findOne({ email });

        if (!findUser) {
            return res.status(403).json(
                {
                    message: "Invalid OTP...",
                    status: false
                }
            );
        }

        const findOTP_User = await otp_verification_model.findOne(
            {
                user_Id: findUser._id,
                otp_code,
            }
        )

        if (!findOTP_User) {
            return res.status(403).json(
                {
                    message: "Invalid OTP !!",
                    status: false
                }
            );
        }

        await findUser.updateOne({ is_verified: true });
        await findOTP_User.deleteOne();

        res.status(200).json(
            {
                message: "OTP verified seccessfully...",
                status: true
            }
        );
    } catch (error) {
        res.status(500).json(
            {
                message: 'Internal server error',
                status: false
            }
        );
    }
};