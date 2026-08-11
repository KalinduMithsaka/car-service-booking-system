import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { supabase } from "./supabase.js";


dotenv.config();


const app = express();


app.use(cors());
app.use(express.json());



app.get("/", (req,res)=>{
    res.json({
        message:"Car Service Booking API Running 🚗"
    });
});



// Test Supabase connection

app.get("/api/test", async(req,res)=>{

    try{

        const {data,error}= await supabase
        .from("services")
        .select("*");


        if(error){
            throw error;
        }


        res.json({
            success:true,
            data:data
        });


    }catch(error){

        res.status(500).json({
            success:false,
            error:error.message
        });

    }

});





const PORT = process.env.PORT || 5002;


app.listen(PORT,()=>{

console.log(
`Backend running on port ${PORT}`
);

});