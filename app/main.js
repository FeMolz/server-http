import { error } from 'node:console';
import net from 'node:net';

// Etapa 1: Bind to a port
// Suba seu servidor TCP na porta 4221 e aceite conexões HTTP/1.1.
// Rode `server-http test` para validar localmente ou `server-http submit` para avançar!

console.log('Iniciando servidor HTTP na porta 4221...');

const server = net.createServer((socket) => {
  // Evita crash caso o cliente feche a conexão abruptamente
  socket.on('error', () => {
    console.error();
  });

  socket.on('data', (chunk) => {
    const strData = chunk.toString('utf-8');
    const requestLine = strData.split("\r\n")[0];
    const [method, target, version] = requestLine.split(' ');
    console.log({ method, target, version });

    if (target === '/') {
      socket.write('HTTP/1.1 200 OK\r\n\r\n');
      socket.end();
    } 

    socket.write('HTTP/1.1 404 Not Found\r\n\r\n');
  });
});

server.listen(4221, '127.0.0.1', () => {
  console.log('Servidor escutando em 127.0.0.1:4221');
});
