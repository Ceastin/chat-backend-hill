const mongoose=require('mongoose');
const particpantSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        lowercase:true
    },
    role:{
        type:String,
        enum:["admin","member"],
        default:"member"
    },
    joinedOn:{
        type:Date,
        default:Date.now
    }
});


const teamInfoSchema=new mongoose.Schema({
    team:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Team",
        required:true,
        unique:true
    },
    participants:[particpantSchema]
},
{
    timestamps:true
});
module.exports=mongoose.model('TeamInfo',teamInfoSchema);
