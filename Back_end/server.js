const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');

const  app=express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/product")
.then(()=>console.log("Sucessfully connected"))
.catch(err=>console.log(err));

const prodschema=new mongoose.Schema({
    productCode:String,
    productName:String,
    category:String	,
    price:Number	
});

const pro=mongoose.model("products",prodschema);

app.get('/',async(req,res)=>{
    res.send("Hai from product server");
});

app.post("/api/products",async(req,res)=>{
    const pr=await pro.create(req.body);
    res.json({message:"data posted sucessfully"});
});

app.get("/api/products",async(req,res)=>{
    const prod=await pro.find();
    res.json(prod);
});

app.get("/api/products/:id", async (req, res) => {
    try {
        const product = await pro.findById(req.params.id);
        res.json(product);
    } catch (err) {
        res.status(400).json({ message: "Invalid MongoDB ID" });
    }
});

app.delete("/api/products/:id", async (req, res) => {
    try {
        const result = await pro.findByIdAndDelete(req.params.id);

        if (!result) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Deleted successfully" });
    } catch (err) {
        res.status(400).json({ message: "Invalid ID" });
    }
});
app.put("/api/products/:id", async (req, res) => {
  try {
    const updated = await pro.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Invalid ID" });
  }
});

app.listen(3000,()=>{
    console.log("Server is running at the port 3000");
});
