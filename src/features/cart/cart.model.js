import productModel from "../product/product.model.js";

export default class CartModel{
    constructor(
        userId,
        productId,
        quantity,
        price
    ){
        this.userId=userId;
        this.productId=productId;
        this.quantity=quantity;
        this.price = productModel.get(productId).price;
        this.id=cartItems.length;
    }

    static add(
        userId,
        productId,
        quantity
    ){
        const presentItemIndex = cartItems.findIndex(i=>i.userId==userId && i.productId==productId);
        if(presentItemIndex>=0)
        {
            return cartItems[presentItemIndex].quantity = quantity; 
        }else{
            const cartItem = new CartModel(
                userId,
                productId,
                quantity
            );
            cartItems.push(cartItem);
            return cartItem;
        }
    }

    static get(userId){
        const userCartItems = cartItems.filter(itme=>itme.userId==userId);
        return {"Items":userCartItems,"Total Price" : this.getTotalPrice(userId) };
    }

    static getTotalPrice(userId)
    {
        const userCartItems = cartItems.filter(item=>item.userId==userId);
        if(!userCartItems){
            return 0;
        }
        else
        {
            const totalAmount = userCartItems.reduce((sum,item)=>sum+item.price,0);
            return totalAmount;
        }
    }
    static deleteItem(
        userId,
        productId,
    ){
        const presentItemIndex = cartItems.findIndex(i=>i.userId==userId && i.productId==productId);
        console.log(presentItemIndex);
        if(presentItemIndex<0){
            return "Item not found!"; 
        }
        else{
            return cartItems.splice(presentItemIndex,1);
        }
    }

    static getCartItems(){
        return cartItems;
    }
}

const cartItems = [];
