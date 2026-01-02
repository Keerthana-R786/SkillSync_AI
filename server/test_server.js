const express = require('express');
const app = express();
const PORT = 5001;

app.get('/', (req, res) => {
    res.send('Server works!');
});

app.listen(PORT, () => {
    console.log(`Test Server running on port ${PORT}`);
});
