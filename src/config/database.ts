'use strict'
import mongoose from 'mongoose';
import config from './config.mongodb';
const { host, port, name } = config.db;
const connectString = `mongodb://${host}:${port}/${name}`
// mongoose.connect(connectString)
//     .then(() => {
//         console.log('Database connected successfully');
//     }).catch((err) => {
//         console.error('Database connection error:', err);
//     });

// export default mongoose;

class Database {
    private static instance: Database;
    constructor() {
        this.connect();
    }

    connect() {
        mongoose.connect(connectString)
            .then(() => {
                console.log('Database connected successfully');
            })
            .catch((err) => {
                console.error('Database connection error:', err);
            });
    }
    static getInstance() {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }
}

const instanceMongoDb = Database.getInstance();