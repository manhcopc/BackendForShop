const dev = {
    app: {
        port: process.env.DEV_PORT || 5355
    },
    db: {
            host: process.env.DEV_DB_HOST || 'localhost',
            port: process.env.DEV_DB_PORT || 27017,
            name: process.env.DEV_DB_NAME || 'devDB',
        }
}

const pro = {
    app: {
        port: process.env.PRO_PORT || 5355
    },
    db: {
            host: process.env.PRO_DB_HOST || 'localhost',
            port: process.env.PRO_DB_PORT || 27017,
            name: process.env.PRO_DB_NAME || 'proDB',
        }
}

type Environment = 'dev' | 'pro';

const config: Record<Environment, typeof dev> = { dev, pro };
const env = (process.env.NODE_ENV as Environment) || 'dev';
export default config[env];