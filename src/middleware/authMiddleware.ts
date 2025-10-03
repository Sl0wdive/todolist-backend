import jwt, { JwtPayload } from "jsonwebtoken";
import dotenv from "dotenv";
import { Request, Response, NextFunction } from "express";

dotenv.config();

interface TokenPayload extends JwtPayload {
  _id: string;
  email: string;
}

export default (req: Request, res: Response, next: NextFunction) => {
  const token = (req.headers.authorization || "").replace(/Bearer\s?/, "");

  if (token) {
    try {
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET as string
      ) as TokenPayload;

      if (!decoded._id || !decoded.email) {
        return res.status(401).json({
          message: "Invalid token",
        });
      }
      req.userId = decoded._id;
      next();
    } catch (e) {
      return res.status(403).json({
        message: "No access.",
      });
    }
  } else {
    return res.status(403).json({
      message: "No access.",
    });
  }
};
