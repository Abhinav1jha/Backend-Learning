const mongodb=require("mogodb");
const MongoClient=mongodb.MongoClient;

const url="mongodb+srv://abhinav_jha:password@cluster0.8f32sss.mongodb.net/?appName=Cluster0";
 let _db;

const mongoconnect=(callback)=>{
    MongoClient.connect(url)
    .then((client)=>{
        console.log("connected to mongodb");
        _db=client.db("airbnb");
        callback();
    })
    .catch((err)=>{
        console.log(err);
        throw err;
    });
};

const getdb=()=>{
    if(!_db){
        throw new Error("database not connected");
    }
    return _db;
};

module.exports={mongoconnect,getdb}
