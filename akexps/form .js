const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    fs.readFile('form.html', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error loading form');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
      }
    });
  }

  if (req.method === 'POST' && req.url === '/submit') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const formData = querystring.parse(body);
      const formattedData = `Name: ${formData.username}\nEmail: ${formData.email}\n\n`;

      fs.appendFile('info.txt', formattedData, err => {
        if (err) {
          console.error('Error writing to file:', err);
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          res.end('Error saving form data');
        } else {
          res.writeHead(200, { 'Content-Type': 'text/plain' });
          res.end('Form submitted and data saved!');
        }
      });
    });
  }
});

server.listen(3000, () => {
  console.log('Server listening on http://localhost:3000');
});
