import jwt from "jsonwebtoken";
const jwtAuth=(req,res,next)=>
{
    const token = req.cookies.jwtToken;
    if(!token){
        return res.status(401).send("Unauthorized");
    }
    try{
        const payLoad = jwt.verify(
            token,
            process.env.JWT_SECRET,
        );
        req.userId = payLoad.userID;
    }
    catch(err)
    {
        return res.status(401).send("Unauthorized");
    }
    next();
}

export default jwtAuth;