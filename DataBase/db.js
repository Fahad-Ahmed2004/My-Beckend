import chalk from "chalk";
import mongoose from "mongoose";

export const dbconnected = async () => {
    try {
        await mongoose
            .connect(process.env.MONGODB_URI)
            .then(() => {
                console.log(chalk.white.underline("MongoDB Connected Seccessfully..."));

            })
            .catch((err) => {
                console.log(err);

            })

    } catch (error) {
        console.log(error);

    }
}