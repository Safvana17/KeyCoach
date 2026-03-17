import { NextFunction, Request, Response } from "express";
import { logger } from "shared/utils/logger";
import { ZodError } from "zod";
import { statusCode } from "shared/enumes/statusCode";

export const errorHandler = (
    err: unknown, 
    req: Request, 
    res: Response, 
    next: NextFunction
) => {
    if(err instanceof ZodError){

        logger.info('from error handler-1')
        res.status(statusCode.BAD_REQUEST).json({
            success: false,
            message: err.message
        })
    }else{
        res.status(500).json({
            success: false,
            message: 'Internal server error'
    })
    }
}