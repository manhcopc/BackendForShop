const StatusCode = {
    FORBIDDEN: 403,
    CONFLICT: 409,

}
const ReasonStatusCode =  {
    FORBIDDEN: "Bad request error",
    CONFLICT: "Conflict Request",
}
class ErrorResponse extends Error {
    constructor(public statusCode: number, public message: string) {
        super(message);
        this.statusCode = statusCode;
        this.message = message;
    }
}

class ConflictRequestError extends ErrorResponse {
    constructor(public message: string = ReasonStatusCode.CONFLICT, statusCode: number = StatusCode.FORBIDDEN) {
        super(statusCode, message);
    }
}

class BadRequestError extends ErrorResponse { 
    constructor(public message: string = ReasonStatusCode.FORBIDDEN, statusCode: number = StatusCode.FORBIDDEN) {
        super(statusCode, message);
    }
}

export {
    ErrorResponse,
    ConflictRequestError,
    BadRequestError
}