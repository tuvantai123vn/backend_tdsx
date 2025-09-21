import { Server } from 'socket.io'

export function registerChat(io: Server) {
  const nsp = io.of('/chat')
  nsp.on('connection', socket => {
    socket.on('join', (room: string) => socket.join(room))
    socket.on('message', ({ room, user, text }) => {
      nsp.to(room).emit('message', { user, text, at: Date.now() })
    })
  })
}
