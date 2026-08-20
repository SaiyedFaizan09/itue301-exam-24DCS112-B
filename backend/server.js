const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 4000;

const books = [
	{
		id: 1,
		title: 'The Midnight Library',
		author: 'Matt Haig',
		category: 'Fiction',
		available: true,
	},
	{
		id: 2,
		title: 'Atomic Habits',
		author: 'James Clear',
		category: 'Self-development',
		available: false,
	},
	{
		id: 3,
		title: 'The Design of Everyday Things',
		author: 'Don Norman',
		category: 'Design',
		available: true,
	},
];

const borrowings = [];

function requestLogger(request, response, next) {
	console.log(`[${request.method}] ${request.path} [${new Date().toISOString()}]`);
	next();
}

app.use(requestLogger);
app.use(cors());
app.use(express.json());

app.get('/api/v1/borrowings', (request, response) => {
	response.status(200).json(borrowings);
});

app.post('/api/v1/borrowings', (request, response) => {
	const borrowing = {
		id: borrowings.length + 1,
		...request.body,
		createdAt: new Date().toISOString(),
	};

	borrowings.push(borrowing);
	response.status(201).json(borrowing);
});

app.get('/api/v1/books', (request, response) => {
	response.status(200).json(books);
});

app.use((error, request, response, next) => {
	console.error(error);
	response.status(500).json({
		error: {
			message: 'An unexpected server error occurred.',
			status: 500,
		},
	});
});

app.listen(port, () => {
	console.log(`Library API listening on port ${port}`);
});
