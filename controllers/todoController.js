const Todo = require('../models/Todo');

/**
 * @desc    Get all todos
 * @route   GET /api/todos
 * @access  Public
 */
exports.getTodos = async (req, res, next) => {
    try {
        const {
            search,
            completed,
            priority,
            category,
            sortBy = 'createdAt',
            order = 'desc'
        } = req.query;

        // Build filter
        let filter = {};

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        if (completed !== undefined) {
            filter.completed = completed === 'true';
        }

        if (priority) {
            filter.priority = priority;
        }

        if (category) {
            filter.category = category;
        }

        // Build sort
        const sortOrder = order === 'asc' ? 1 : -1;
        const sortOptions = { [sortBy]: sortOrder };

        const todos = await Todo.find(filter).sort(sortOptions);

        res.status(200).json({
            success: true,
            count: todos.length,
            data: todos
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Create new todo
 * @route   POST /api/todos
 * @access  Public
 */
exports.createTodo = async (req, res, next) => {
    try {
        const {
            title,
            description,
            dueDate,
            reminderTime,
            priority,
            category
        } = req.body;

        // Validate input
        if (!title || title.trim() === '') {
            res.status(400);
            throw new Error('Please provide a title for the todo');
        }

        const todoData = {
            title: title.trim(),
            description: description?.trim() || '',
            dueDate: dueDate || null,
            reminderTime: reminderTime || null,
            priority: priority || 'Medium',
            category: category || 'Personal'
        };

        const todo = await Todo.create(todoData);

        res.status(201).json({
            success: true,
            data: todo
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Update todo
 * @route   PUT /api/todos/:id
 * @access  Public
 */
exports.updateTodo = async (req, res, next) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            res.status(404);
            throw new Error('Todo not found');
        }

        // If body has fields to update, update them
        if (req.body.title !== undefined) todo.title = req.body.title.trim();
        if (req.body.description !== undefined) todo.description = req.body.description.trim();
        if (req.body.completed !== undefined) todo.completed = req.body.completed;
        if (req.body.dueDate !== undefined) todo.dueDate = req.body.dueDate;
        if (req.body.reminderTime !== undefined) todo.reminderTime = req.body.reminderTime;
        if (req.body.priority !== undefined) todo.priority = req.body.priority;
        if (req.body.category !== undefined) todo.category = req.body.category;

        const updatedTodo = await todo.save();

        res.status(200).json({
            success: true,
            data: updatedTodo
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Toggle todo completion status
 * @route   PUT /api/todos/:id/toggle
 * @access  Public
 */
exports.toggleTodo = async (req, res, next) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            res.status(404);
            throw new Error('Todo not found');
        }

        todo.completed = !todo.completed;
        const updatedTodo = await todo.save();

        res.status(200).json({
            success: true,
            data: updatedTodo
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete todo
 * @route   DELETE /api/todos/:id
 * @access  Public
 */
exports.deleteTodo = async (req, res, next) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            res.status(404);
            throw new Error('Todo not found');
        }

        await Todo.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Todo deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};