import accountModel from "../models/account.model.js";
import mongoose from "mongoose";

const accountCreateController = async(req,res)=>{
    const user = req.user
    if(!user){
        return res.status(400).json({
            message:"input invalid"
        })
    }
    try {
        const account = await accountModel.create({
            user:user._id

        })
        if(!account){
            return res.status(500).json({message:"account not created"})
        }
        res.status(200).json({
            message:"account created",
            account
        })
    } catch (err) {
        console.log('account:',err)
        res.status(400).json({
            message:"account not created"

        })
    }
}
const userAcountGet = async(req,res)=>{
    try{
    const account = await accountModel.find({
        user:req.user._id
    })
    res.status(200).json({
        account
    })
  
}
catch(err){
    res.status(500).json({
        message:"something went wrong"
    })
}
}
const getAccountBalance = async(req,res)=>{
    const {accountId} = req.params
    if(!accountId || !mongoose.isValidObjectId(accountId)){
       return res.status(400).json({
            message:"account id is missing"
        })
    }
    try{
    const account = await accountModel.findOne({
        _id:accountId,
        user:req.user._id
    })
    if(!account){
        return res.status(404).json({
            message:"account not found"
        })
    }
    const balance = await account.getBalance()
    res.status(200).json({
        accountId: account._id,
        currency: account.currency,
        balance
    })
}
catch(err){
    console.log(err)
    res.status(500).json({
        message:"unable to get the Account balance"
        
    })
}

}
export default {
    accountCreateController,userAcountGet,getAccountBalance
}