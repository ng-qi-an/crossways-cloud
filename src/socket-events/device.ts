import { Server, Socket } from "socket.io";
import { db } from "../db.js";
import { devices } from "../schema/schema.js";
import { and, eq } from "drizzle-orm";

export default function registerDeviceSockets(io: Server, socket: Socket) {
    socket.on("device:connect", async({rootId}: {rootId: string})=>{
        const [device] = await db.select({id: devices.id}).from(devices).where(and(eq(devices.rootId, rootId), eq(devices.ownerId, socket.data.user.id)))
        if (!device) {
            return socket.emit("device:connected", { error: "Device not found or unauthorised." });
        }
        socket.join(`user-${socket.data.user.id}`)
        socket.join(`${socket.data.user.id}:device-${device.id}`);
        socket.emit("device:connected", { rootId: rootId, deviceId: device.id });
    })
    socket.on("device:getAllDevices", async()=>{
        const rooms = io.of("/").adapter.rooms;
        const devicesList = (await db.select().from(devices).where(eq(devices.ownerId, socket.data.user.id))).map((device)=> ({...devices, status: rooms.has(`${socket.data.user.id}:device-${device.rootId}`) ? "online" : "offline"}))
        io.to(`user-${socket.data.user.id}`).emit("device:deviceListChanged", devicesList);
    })
    io.of("/").adapter.on("create-room", (room) => {
        console.log(`room ${room} was created`);
        console.log("All rooms:", io.of("/").adapter.rooms);
    });
    io.of("/").adapter.on("join-room", (room, id) => {
        console.log(`socket ${id} has joined room ${room}`);
        console.log("All rooms:", io.of("/").adapter.rooms);
    });
    io.of("/").adapter.on("leave-room", (room, id) => {
        console.log(`socket ${id} has left room ${room}`);
        console.log("All rooms:", io.of("/").adapter.rooms);
    });
    io.of("/").adapter.on("delete-room", (room) => {
        console.log(`room ${room} was deleted`);
        console.log("All rooms:", io.of("/").adapter.rooms);
    });
}