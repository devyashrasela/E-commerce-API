import productModel from "./product.model.js";
export default class ProductController{

    getAllProducts(req,res)
    {
        const products = productModel.getAll();
        res.status(200).send(products);
    }

    addProduct(req,res)
    {
        const {name,price,sizes} = req.body;
        const newProduct = {
            name,
            price:parseFloat(price),
            sizes:sizes.split(','),
            imageUrl:req.file.filename,
        };
        const createdRecord = productModel.add(newProduct);
        res.status(201).send(createdRecord);
    }

    rateProduct(req,res)
    {
        const userEmail = req.cookies.userEmail;
        const productId = req.query.productId;
        const rating = req.query.rating;
        const message = productModel.rateProduct(userEmail,productId,rating);
        if(message)
        {
            return res.status(400).send(message);
        }
        else
        {
            return res.status(200).send("Successfully Added!");
        }
    }

    getOneProduct(req,res)
    {
        const id = req.params.id;
        const result = productModel.get(id);
        if(!result){
            res.status(400).send("Product Not Found!");
        }
        else
        {
            res.status(200).send(result);
        }
    }

    filterProduct(req,res)
    {
        const minPrice = Number(req.query.minPrice); 
        const maxPrice = Number(req.query.maxPrice); 
        const category = req.query.category.toLowerCase();
        const result = productModel.filter(minPrice,maxPrice,category);
        if(result.length>0){
            res.status(200).send(result);
        } 
        else{
            res.status(400).send("No product found!");
        }
    }
}