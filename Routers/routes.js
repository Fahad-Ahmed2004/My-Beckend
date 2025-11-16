import express from 'express'
import { signUpController } from '../Controller/SignupController.js';
import { loginController } from '../Controller/loginController.js';
import { getAllUsersController } from '../Controller/getAllUsersController.js';
import { tokenVerify } from '../middleware/tokenVerify.js';
import { verify_OTP_Controller, } from '../Controller/verifyOtpController.js';
const Router = express.Router();

Router.post('/signup', signUpController);
Router.post('/login', loginController);
Router.get("/allusers", tokenVerify, getAllUsersController);
Router.post("/verify-otp", verify_OTP_Controller);

export default Router; 