const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Read an HTML file with fs and send it
function sendPage(res, fileName) {
  const filePath = path.join(__dirname, 'views', fileName);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Error reading file');
    res.type('html').send(data);
  });
}

app.get('/', (req, res) => sendPage(res, 'home.html'));
app.get('/about', (req, res) => sendPage(res, 'about.html'));
app.get('/contact', (req, res) => sendPage(res, 'contact.html'));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
