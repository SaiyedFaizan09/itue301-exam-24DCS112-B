const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Book = require('./models/Book');
const Member = require('./models/Member');
const Borrowing = require('./models/Borrowing');

const app = express();
const port = process.env.MONGOOSE_PORT || 4001;
const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;

app.use(cors());
app.use(express.json());

function formatValidationError(error) {
  return {
    error: {
      message: 'Validation failed.',
      fields: Object.fromEntries(
        Object.entries(error.errors).map(([field, fieldError]) => [field, fieldError.message]),
      ),
    },
  };
}

app.get('/api/v1/mongoose/books', async (request, response, next) => {
  try {
    const books = await Book.find().lean();
    response.status(200).json({ data: books });
  } catch (error) {
    next(error);
  }
});

app.post('/api/v1/mongoose/borrowings', async (request, response, next) => {
  try {
    const borrowing = new Borrowing(request.body);
    await borrowing.validate();
    const savedBorrowing = await borrowing.save();
    response.status(201).json({ data: savedBorrowing });
  } catch (error) {
    next(error);
  }
});

app.post('/api/v1/mongoose/demo', async (request, response, next) => {
  try {
    const book = await Book.create({
      title: 'Database Systems',
      author: 'Abraham Silberschatz',
      category: 'Technology',
      isbn: `demo-${Date.now()}`,
    });
    response.status(201).json({ data: book });
  } catch (error) {
    next(error);
  }
});

app.use((error, request, response, next) => {
  if (error.name === 'ValidationError') {
    return response.status(400).json(formatValidationError(error));
  }

  if (error.code === 11000) {
    return response.status(409).json({
      error: {
        message: 'A record with this unique value already exists.',
        fields: error.keyValue,
      },
    });
  }

  console.error(error);
  return response.status(500).json({
    error: { message: 'An unexpected database error occurred.' },
  });
});

async function startServer() {
  if (!mongoUri) {
    throw new Error('MONGO_URI is not configured.');
  }

  await mongoose.connect(mongoUri);
  app.listen(port, () => {
    console.log(`Mongoose API listening on port ${port}`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error(`Unable to connect to MongoDB: ${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = { app, startServer, formatValidationError };