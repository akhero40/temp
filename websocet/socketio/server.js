const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');

const app = express();
const server = createServer(app);

const io = new Server(server);

app.set("view engine", "ejs"); // or pug/hbs/etc.


app.get('/', (req, res) => {
  res.render("index")
});
io.on('connection', (socket) => {
  console.log('a user connected'+socket.id);
  socket.on('chat message', (msg) => {
    console.log(socket.id + " " +msg);
    io.emit("chat message",socket.id+" : "+msg)
})
});

server.listen(3000, () => {
  console.log('server running at http://localhost:3000');
});