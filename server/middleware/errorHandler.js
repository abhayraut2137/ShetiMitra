const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || err.status || 500;
    let message = err.message || "Internal Server Error";

    // Mongoose validation errors
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(", ");
    }

    // Invalid MongoDB ObjectId
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    }

    // Duplicate MongoDB values
    if (err.code === 11000) {
        statusCode = 409;
        const field = Object.keys(err.keyValue || {})[0];
        message = field
            ? `${field} already exists`
            : "Duplicate value already exists";
    }

    // Invalid JSON request body
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        statusCode = 400;
        message = "Invalid JSON request body";
    }

    // Log technical error details on the server
    console.error("API Error:", {
        method: req.method,
        path: req.originalUrl,
        message: err.message,
        stack: process.env.NODE_ENV === "production"
            ? undefined
            : err.stack
    });

    // Avoid exposing internal server details
    if (statusCode >= 500) {
        message = process.env.NODE_ENV === "production"
            ? "Internal Server Error"
            : message;
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorHandler;