import { NextFunction, Request, Response } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../auth.js";
import 'express';

declare module 'express-serve-static-core' {
  interface Request {
    user?: { id: string; role: string }; // match your real user shape
  }
}


export default async function requireAuth(req: Request, res: Response, next: NextFunction) {
    const session = await auth.api.getSession({
        headers: fromNodeHeaders(req.headers),
    });
    if (!session || !session.user){
        return res.status(401).json({ error: "Unauthorized" });
    }
    next();
}