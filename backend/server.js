require('dotenv').config();
const app = require('./src/app');
const { connectDB, closeDB } = require('./src/config/db');

const PORT = process.env.PORT || 5000;

// Server instance
let server;

// Start server
const startServer = async () => {
    try {
        // Connect to database
        await connectDB();

        // Start listening
        server = app.listen(PORT, () => {
            console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
            console.log(`📡 Health check available at http://localhost:${PORT}/health`);
            console.log(`📋 API endpoints available at http://localhost:${PORT}/api/v1`);
        });
    } catch (error) {
        console.error(`❌ Server startup failed: ${error.message}`);
        process.exit(1);
    }
};

// Graceful shutdown
const gracefulShutdown = async (signal) => {
    console.log(`\n⚠️ ${signal} received, shutting down gracefully...`);

    if (server) {
        server.close(async () => {
            console.log('✅ HTTP server closed');

            try {
                await closeDB();
                console.log('✅ Graceful shutdown complete');
                process.exit(0);
            } catch (error) {
                console.error(`❌ Error during shutdown: ${error.message}`);
                process.exit(1);
            }
        });

        // Force close after 10 seconds
        setTimeout(() => {
            console.error('⚠️ Forcefully shutting down after timeout');
            process.exit(1);
        }, 10000);
    } else {
        process.exit(0);
    }
};

// Handle shutdown signals
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error(`❌ Unhandled Promise Rejection: ${err.message}`);
    gracefulShutdown('UNHANDLED_REJECTION');
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    console.error(`❌ Uncaught Exception: ${err.message}`);
    gracefulShutdown('UNCAUGHT_EXCEPTION');
});

// Start the server
startServer();
