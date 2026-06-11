import bcrypt from "bcryptjs";
import prisma from "../config/prisma.js";

import generateToken from "../utils/generateToken.js";

export const signup = async(req,res)=>{
    try{
        const {name,email,password} = req.body;

        const exits = await prisma.users.findUnique({where:{email}});

        if(exits){return res.status(400).json({message:"user already exists"})};

        const hashedpassword = await bcrypt.hash(password,10);

        const user = await prisma.users.create({data:{name,email,password:hashedpassword}});
        
        res.status(200).json(user);
    }catch(error){
        res.status(500).json({message:error.message});
    }
};
export const login = async(req,res) =>{
    try{
        const{email,password} = req.body;
        console.log("Prisma keys:", Object.keys(prisma));

        const user = await prisma.users.findUnique({
        where: { email },
        });
        
        if(!user){
            return res.status(400).json({message:"User not found"});
        }

        const match = await bcrypt.compare(password,user.password);

        if(!match){
            return res.status(400).json({message:"Invalid Password"})
        }

        res.json({token:generateToken(user.id),user});

    }catch(error){
        res.status(500).json({message:error.message});
    }
}
export const getProfile = async (req, res) => {
  try {
    const user = await prisma.users.findUnique({
      where: {
        id: req.user.id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        coins: true,
      },
    });

    res.status(200).json(user);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

