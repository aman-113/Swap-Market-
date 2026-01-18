import http from 'http';
import { Server } from 'socket.io';

const server = http.createServer();

const io = new Server(server, {
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:5174'],
  },
});

const port = 3001;

io.on('connection', (socket) => {
  socket.on('new:user:connect', ({user_id}) => {
    socket.join(user_id)
  }); 

  socket.on('send:request',({from,title,user_id})=>{
    socket.to(user_id).emit('receive:request',{title,from})
  })

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(port, () => {
  console.log(`Server running at port ${port}`);
});
