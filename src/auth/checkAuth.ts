'use strict'
import { Request, Response, NextFunction } from 'express';
// Verify that the file '../../types/express' exists and contains the necessary type declarations.
import { findById } from '../services/apikey.service';
const HEADER = {
    API_KEY: 'x-api-key',
    AUTHORIZATION: 'authorization'
}
const apiKey = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const key = req.header([HEADER.API_KEY]?.toString());
        if (!key) {
            return res.status(401).json({
                code: 'xxx',
                message: 'Unauthorized'
            });
        }
        //check objectKey
        const objKey = await findById(key);
        if (!objKey) { 
            return res.status(401).json(
                {
                    message: 'Forbidden error',
                }
            )
        }
        req.objKey = objKey;
        
        console.log('API key validated successfully');

        console.log(`Request made by: ${req.ip} with API key: ${key}`);
        return next();
    } catch (error) {
        
        console.error(error);
        return res.status(500).json({
            message: 'Internal server error',
        });
    }
}

const permission = (permission: string) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.objKey.permissions) {
            return res.status(403).json({
                message: 'Permission denied',
            })
        }
        console.log('Permissions in request object:', req.objKey.permissions);
        const validPermission = req.objKey.permissions.includes(permission);
        if (!validPermission) {
            return res.status(403).json({
                message: 'Permission denied',
            })
        }
        return next();
    }
}

const asyncHandler = (fn: Function) => {
    
    return (req: Request, res: Response, next: NextFunction) => {
        fn(req, res, next).catch(next);
    }
}
export {
    apiKey,
    permission,
    asyncHandler
}