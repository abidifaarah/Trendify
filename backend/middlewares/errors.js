const ErrorHandler = require('../utils/errorhandler');


module.exports = (err, req, res, next) => {
    // log the error
    err.statusCode = err.statusCode || 500;
    if (process.env.NODE_ENV === 'DEVELOPMENT') {
        res.status(err.statusCode).json({
            success: false,
            error: err,
            errMessage: err.message,
            stack: err.stack
        })
    }
    if (process.env.NODE_ENV === 'PRODUCTION') {
        let error = {...err}

        error.message = err.message;

        //wrong mongoose object id error
        if (err.name === 'CastError') {
            const message = `Resource not found. Invalid : ${err.path}`;
            error = new ErrorHandler(message, 400);
        }

        // handling validation error
        if (err.name === 'ValidationError') {
            const message = Object.values(err.errors).map(value => value.message);
            error = new ErrorHandler(message, 400);
        }

        // Handling mongoose dublication key error
        if (err.code === 11000) {
            const message =`Duplicate ${Object.keys(err.keyValue)} entered`;
            error = new ErrorHandler(message, 400);
        }

        // Handling wrong jwt error
        if (err.name === 'JsonWebTokenError') {
            const message = 'Invalid token. Please try again';
            error = new ErrorHandler(message, 401);
        }

        // Handling Exprired jwt error
        if (err.name === 'TokenExpiredError') {
            const message = 'Token is expired. Please try again';
            error = new ErrorHandler(message, 401);
        }

        res.status(error.statusCode).json({
            success: false,
            message: err.message || 'Internal server Error'
        })
    }
}