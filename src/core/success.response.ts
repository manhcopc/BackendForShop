import { Response } from "express";
const StatusCode = {
    OK: 200,
    CREATED: 201,

}
const ReasonStatusCode =  {
    CREATED: "Created successfully",
    OK: "Success",
}
class SuccessResponse {
    public massage: string;
    public status: number;
    public metadata: object;
    constructor({message, statusCode = StatusCode.OK, reasonStatusCode = ReasonStatusCode.OK, metadata = {}}: {message: string, statusCode?: number, reasonStatusCode?: string, metadata?: object}) {
        this.massage = !message ? reasonStatusCode : message;
        this.status = statusCode;
        this.metadata = metadata;
    }
    send(res: Response, header: object = {}) {
        return res.status(this.status).json(this);
    }
}

class testResponse { 
    constructor({message, statusCode, reasonStatusCode, metadata}: {message: string, statusCode?: number, reasonStatusCode?: string, metadata?: object}) {
    }
}

class OK extends SuccessResponse { 
    constructor(message: string, metadata: object = {}) {
        super({message, statusCode: StatusCode.OK, reasonStatusCode: ReasonStatusCode.OK, metadata});
    }
}

class CREATED extends SuccessResponse { 
    constructor(message: string = ReasonStatusCode.CREATED, metadata: object = {}) {
        super({message, statusCode: StatusCode.CREATED, reasonStatusCode: ReasonStatusCode.CREATED, metadata});
    }
}

export {
    SuccessResponse,
    OK,
    CREATED
}