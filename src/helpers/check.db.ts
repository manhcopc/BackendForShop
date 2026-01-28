import mongoose from "mongoose";
import os from "os";
import process from "process";
const _SECOND = 5000;

const countConnect = () => {
    const numConnections = mongoose.connections.length;
    console.log(`Number of database connections: ${numConnections}`);
    return numConnections;
}

const checkOverload = () => {
    setInterval(() => {
        const numConnections = mongoose.connections.length;
        const numCores = os.cpus().length;
        const memoryUsage = process.memoryUsage().rss / (1024 * 1024); // in MB
        const memoryLimit = 512; 
        const dbName = mongoose.connection.name;
        const dbHost = mongoose.connection.host;
        console.log(`Database connections: ${numConnections}, CPU cores: ${numCores}, Memory usage: ${memoryUsage.toFixed(2)} MB, Hostname: ${dbName}`);

        if (numConnections / numCores > 5) {
            console.warn('Warning: High number of database connections per CPU core');
        }
        if (memoryUsage > memoryLimit) {
            console.warn('Warning: High memory usage detected');
        }
    }, _SECOND);
}

export { countConnect, checkOverload };