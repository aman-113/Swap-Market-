import { io } from "socket.io-client"

class socketService{
    constructor(){
        this.socket = io("http://localhost:3001")
    }
}

export default new socketService()