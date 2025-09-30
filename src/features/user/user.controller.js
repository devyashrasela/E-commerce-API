import UserModel from "./user.model.js";
import jwt from "jsonwebtoken";


export default class UserController {
    async signUp(req, res) {
        const { name, email, password, type } = req.body;
        const user = await UserModel.SignUp(name, email, password, type);
        if (user) {
            res.status(201).send(user);
        }
        else {
            res.status(400)
        }
    }
    signIn(req, res) {
        const result = UserModel.SignIn(
            req.body.email,
            req.body.password
        );
        if (!result) {
            return res.status(400).send("Incorrect Credentials");
        }
        else {
            const token = jwt.sign({ 
                userID: result.id, 
                email: result.email 
            },
                "82d53967e4a53b4fd4a855f128ca09a4ab8883d6a76c578c9574a8580e84b8a44e1de825764f5d670f5352ace85784fbb2d7d1a812457d3603bfc4640e69dcd4f334b1fa9d03a90e943dc1efda4f88e7c4723418bd7621533481314f96a61a9d50cc51a6de6a1f9839d97dc9209d3cfca2c49990331bddeb971f72dd426724292fc342146cc55ab54fd1bee5b0c712d4e31e4dda788c0df556ea9a67645fee87d56045a33182eb686677deed235c35911d24f3138441fd55d8278b371ef6e1f9e8ef9a1a2323dd3cf947d6bf582a506497466c18f955269117788a74286196c945d205f8ab3efd23a03af2ded6f0b588d2a249ca871eec5762fe3362bc5242e7",
                {
                    expiresIn: "1h",
                }
            );
            res.cookie("jwtToken",token,{
                httpOnly:true,
                secure:false,
                sameSite:"None"
            });
            res.cookie("userEmail",result.email,{
                httpOnly:true,
                secure:false,
                sameSite:"None"
            });
            return res.send(token);
        }
    }
}