import { NextFunction, Request, Response } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../auth.js";
import 'express';
import { User } from "better-auth";

declare module 'express-serve-static-core' {
  interface Request {
    user?: User
  }
}


export default async function requireAuth(req: Request, res: Response, next: NextFunction) {
    const session = await auth.api.getSession({
        headers: fromNodeHeaders(req.headers),
    });
    if (!session || !session.user){
        return res.status(401).json({ error: "Unauthorized" });
    }
    req.user = session.user;
    next();
}