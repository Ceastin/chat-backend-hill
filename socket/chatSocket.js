const websocket=require("ws");
const Message=require("../models/Message");
const rooms={};

module.exports=function initWebSocket(wss){
    wss.on("connection",(ws)=>{
        console.log("connected");

        ws.on("message",async (msg)=>{
            console.log("in event message");
            try{
                const data=JSON.parse(msg);

                if(data.type==="join"){
                    const {teamId}=data;
                    if(!rooms[teamId]){
                        rooms[teamId]=new Set();
                    }

                    rooms[teamId].add(ws);
                    ws.teamId=teamId;
                    console.log("Joined room:",teamId);
                }


                if(data.type=="message")
                {
                    const {teamId,sender,text}=data;
                    const message=await Message.create({
                        team:teamId,
                        sender,
                        text
                    });
                    
                    if(rooms[teamId])
                    {
                        rooms[teamId].forEach(client => {
                          if(client.readyState===websocket.OPEN)
                            client.send(JSON.stringify({
                                type:"recieve",
                                message
                            }));
                        });
                    }
                }
            }
            catch(err)
            {
                console.log(err);
            }
        });
        ws.on("close", () => {
            if (ws.teamId && rooms[ws.teamId]) {
                rooms[ws.teamId].delete(ws);
            }
            console.log("Client disconnected");
        });
    });
};
