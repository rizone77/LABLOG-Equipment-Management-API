import { RequestHandler } from "express"
import { prisma } from "../../lib/prisma"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { UserService } from "./user.service"

const register: RequestHandler = async (req, res)=>{
    const payload = req.body;
   const user = await UserService.register(payload)
   
    res.send({message: "Register Successfully", data: user})
}

const login : RequestHandler = async (req, res) =>{
        const {email, password} = req.body

       const token = await UserService.login(email,password)
      res.send({message: "log in successfullly", token})
}

export const userController = {
    register,
    login
}