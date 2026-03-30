
const jwt = require("jsonwebtoken");

const authMiddleware=(req,res,next)=>{
        const token =req.headers.token;
        if(token){
              const decoded=JsonWebTokenError.verify(token,process.env.JWT_SECRET);
              req.username=decoded.username;
              req._userid=decoded._userid;
              next();
        }
        else{
            res.status(403).send("Invalid token");
        }
}
