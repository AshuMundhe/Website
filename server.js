const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5500;

// This tells the server to serve all files in your current folder 
// (so it can find your style.css and script.js automatically)
app.use(express.static(__dirname));

// This sends your index.html file when someone visits the main link
app.get('/', (code, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`
🚀 Server is running!
📱 Access it here: http://localhost:5500
    `);
});