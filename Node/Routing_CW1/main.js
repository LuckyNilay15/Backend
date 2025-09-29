const express = require('express');
const app = express();

const yatriroute = require('./yatri');

app.use(express.json());

app.use('/student', yatriroute);
app.use('/professor', yatriroute);
app.use('/employee', yatriroute);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
