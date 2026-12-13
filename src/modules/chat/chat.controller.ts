import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status"
import { chatService } from "./chat.service";
const chat = catchAsync(async(req:Request, res:Response, next:NextFunction)=> {
    const result = await chatService.chat(); 
    sendResponse(res, {
        success: true,
        statusCode:httpStatus.OK,
        message: "Gemeni chat get successfully",
        data: result
    })
})

const stream = catchAsync(async(req:Request, res:Response, next:NextFunction)=> {
    res.setHeader("Content-type", "text/plain")
    const result = await chatService.stream(); 
    sendResponse(res, {
        success: true,
        statusCode:httpStatus.OK,
        message: "streaming completed!",
        data: result
    })
    res.end()
})

export const chatController = {
    chat,
    stream
}