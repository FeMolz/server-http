import net from 'node:net';

// Etapa 1: Bind to a port
// Suba seu servidor TCP na porta 4221 e aceite conexões HTTP/1.1.
// Rode `server-http test` para validar localmente ou `server-http submit` para avançar!

console.log('Iniciando servidor HTTP na porta 4221...');

const server = net.createServer((socket) => {
  // Evita crash caso o cliente feche a conexão abruptamente
  socket.on('error', () => {});

  socket.on('data', (chunk) => {
    socket.write('HTTP/1.1 200 OK\r\n\r\n');
  });
});

server.listen(4221, '127.0.0.1', () => {
  console.log('Servidor escutando em 127.0.0.1:4221');
});
