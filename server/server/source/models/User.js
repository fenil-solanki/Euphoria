const mongooseObj2=require("mongoose")

const UserSchema=new mongooseObj2.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    contactno:{
        type:Number,
        required:true
    },
    wishlist:{
        type:Array,
        required:false,
        default:[]
    },
    isAdmin:{
        type:Boolean,
        required:true
    }
}

)

const User=new mongooseObj2.model("User",UserSchema)

module.exports=User