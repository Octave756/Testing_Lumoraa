import { io } from 'socket.io-client'

// single shared socket instance
export const socket = io('http://localhost:4000', { autoConnect: true })
