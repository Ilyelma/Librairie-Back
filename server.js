import express from 'express';import cors from 'cors';import multer from 'multer';import dotenv from 'dotenv';
dotenv.config();const app=express();app.use(cors());app.use(express.json());
const upload=multer({dest:'uploads/'});
app.post('/api/devis',upload.single('fichier'),(req,res)=>{console.log('Devis:',req.body,req.file?.filename);res.json({ok:true});});
const PORT=process.env.PORT||5173;app.listen(PORT,()=>console.log('API sur http://localhost:'+PORT));