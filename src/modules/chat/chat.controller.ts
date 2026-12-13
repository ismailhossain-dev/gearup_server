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

export const chatController = {
    chat
}