const express = require('express');
const app = express();

app.use(express.json()); // REQUIRED for POST/PATCH bodies

const articlesRouter = require('./routes/articles');
app.use('/articles', articlesRouter);

app.listen(8080);
