// server.mjs
import { createServer } from 'node:http';

const server = createServer((req, res) => {
  console.log(req.url, req.method, req.headers);
  if (req.url === '/products'){
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write('<html><title>Products Page</title><body><h1>Our Products</h1><p>Welcome to our products page!</p></body></html>');
    
  }
  else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write('<html><title>About Page</title><body><h1>About Us</h1><p>This is the about page.</p></body></html>');
  }

 res.writeHead(200,{ 'Content-Type': 'text/html' });
 res.write('<html><title>404 Not Found</title><body><h1>404 Not Found</h1><p>The page you are looking for does not exist.</p></body></html>');
  res.end();
});

// starts a simple http server locally on port 3001
server.listen(3001, '127.0.0.1', () => {
  console.log('Listening on 127.0.0.1:3001');
});

// run with `node server.mjs`~