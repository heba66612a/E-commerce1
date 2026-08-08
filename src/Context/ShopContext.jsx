import React, { createContext ,useState } from "react";
import all_product from "../Components/Assets/all_product"

export const ShopContext = createContext(null);
  {/* بيعمل سلة فاضية فيها كل المنتجات، وكل منتج يبدأ بكمية 0*/}
const getDefaulCart =()=>{
    let cart ={};
    for (let index =0; index < all_product.length+1; index++){
        cart[index]=0;
    }
    return cart
  }
const ShopContextProvider = (props)=>{
  {  /*بيعمل state للسلة، ويخلي قيمتها في البداية = سلة فاضية*/}
    const [cartItems,setCartItems] = useState(getDefaulCart());
    {/*تزود العدد للمنتج اللي اخترتيه في السلة بمقدار 1 */}
     const addToCart = (itemId) =>{
       setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1})) 
     }
       {/*للحذف  */}
      const removeFromCart = (itemId) =>{
       setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1})) 
     }
    
     {/*لحساب ال total */}  
     const getTotalCartAmount = () =>{
        let totalAmount =0 ;
        for (const item in cartItems)
        {
            if (cartItems [item]>0)
            {
              
              let itemInfo =all_product.find((product)=>product.id===Number(item))
             totalAmount += itemInfo.new_price * cartItems[item]
            }
        }
         return totalAmount;
     }

      
     {/*بيقعد يعد كل ما اضيف حاجة في السلة بلاقي عند السلة اللي في الناف بار بيزيد */}
     const getTotalCartItems =() =>{
        let totalItem =0;
        for (const item in cartItems)
        {
            if(cartItems[item]>0)
            {
                totalItem+= cartItems[item];
            
            }
        }
        return totalItem
     }

      const contextValue = {   getTotalCartItems, getTotalCartAmount, all_product,cartItems,addToCart,removeFromCart}; 

return (
    <ShopContext.Provider value={contextValue}>
        {props.children}
    </ShopContext.Provider>
)
}
export default ShopContextProvider;
