import mongoose, { Types } from "mongoose";

const otp_verification_schema = new mongoose.Schema({
    user_Id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "user"
    },
    otp_Code: {
        type: String,
        required: true
    },
}, { timestamps: true });

export const otp_verification_model = mongoose.model("otp_codes", otp_verification_schema);
