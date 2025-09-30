import CartModel from "./cart.model.js";

export default class CartController{
    add(req,res){
        const { productId , quantity } = req.query;
        const userId = req.userId;
        if(!productId){
            res.status(400).send("ProductId not found!");
        }
        if(!quantity){
            res.status(400).send("Quantity not found!");  
        }
        CartModel.add(userId,productId,quantity);
        res.status(201).send("Cart is updated!");
    }

    get(req,res){
        const cartItems =  CartModel.get(req.userId);
        if(cartItems.Items.length==0){
            res.status(200).send("Cart is empty!");
        }
        else
        {
            res.status(200).send(cartItems);
        }
    }

    delete(req,res)
    {
        const { productId } = req.query;
        const userId = req.userId;
        if(!productId){
            res.status(400).send("ProductId not found!");
        }
        const message = CartModel.deleteItem(userId,productId);
        return res.send(message);
    }
}