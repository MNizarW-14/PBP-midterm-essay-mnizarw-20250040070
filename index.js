const express = require('express');
const { logger } = require('./middleware');
const studentsRouter = require('./routes/students');

const app = express();
const port = 3000;

// 1. Parser JSON & logger global
app.use(express.json());
app.use(logger);

// 2. Route utama (/)
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Selamat datang di Student Data REST API',
    author: 'Muhammad Nizar Wirapradana',
    theme: 'Student Data'
  });
});

// 3. Route named wildcard Express 5 (/files/*path)
app.get('/files/*path', (req, res) => {
  res.status(200).json({
    pathSegments: req.params.path
  });
});

// 4. Mount modular router (/students)
app.use('/students', studentsRouter);

// 5. 404 handler untuk URL yang tidak dikenal
app.use((req, res, next) => {
  const err = new Error(`Route ${req.originalUrl} tidak ditemukan`);
  err.status = 404;
  next(err);
});

// 6. 4-parameter error handler (wajib diletakkan paling akhir)
app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    error: err.message || 'Terjadi kesalahan pada server'
  });
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});