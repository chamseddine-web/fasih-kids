const express = require('express');
const path = require('path');
const app = express();
const PORT = 3660;

app.use(express.static(path.join(__dirname, 'dist')));

app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🦊 Fasih Kids running on port ${PORT}`);
});
