import { ExtendedError, Socket } from "socket.io";
import { auth } from "../auth.js";

export async function requireSocketAuth(socket: Socket, next: (err?: ExtendedError | undefined) => void){
    console.log("Socket connection attempt:", socket.id);
    try {
        const token = socket.handshake.auth.token as string || "";
        const session = await auth.api.getSession({
            headers: new Headers({
                "Authorization": `Bearer ${token}`
            })
        })
        if (!session || !session.user){
            console.log("Unauthorized socket connection attempt:", socket.id);
            return next(new Error("Unauthorized"));
        }
        socket.data.user = session.user;
        next();
    } catch (error) {
        console.error("Error when connecting socket:", error);
        if (error instanceof Error) {
            return next(error);
        }
        return next(new Error("Unknown error"));
    }
}