const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end('Welcome to our home page');
    }
    if (req.url === '/about') {
        res.end('This is our short history')
    }
    res.end(`
    <h1>Oops we can't find what you are looking for<h1>
    <p>Try another way<p>
    <a href='/'>Back home<a> `);
});

server.listen(5000);

