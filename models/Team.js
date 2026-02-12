const mongoose=require('mongoose');
const teamSchema=new mongoose.Schema({
    teamname:{
        type:String,
        require:true,
        maxLength:18,
        minLength:3,
        lowercase:true,
        trim:true
    },
    teamId:{
        type:String,
        required:true,
        unique:true,
    },
    isActive:{
        type:Boolean,
        default:true
    },
    activeParticipants:{
        type:Number,
        default:1,
    }
},
{
    timestamps:true
});
module.exports=mongoose.model('Team',teamSchema);