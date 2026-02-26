import { io } from "socket.io-client";
const Socket_URL = "http://localhost:5000";

const socket = io(Socket_URL,{
autoConnect: false,
  withCredentials: true,
});
export default socket;