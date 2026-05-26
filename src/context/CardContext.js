import { createContext, useContext, useReducer } from "react";
import { cartReducer } from "../reducer/cardReducer";

const initialState = 
{
    cartList: [],
    total: 0
}

 export const CartContext = createContext(initialState);

export const CartProvider = ({children}) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    const addToCart = (product) => {
       const updatedCartList = state.cartList.concat(product);

       dispatch({
        type: "ADD_TO_CART",
        payload: {
            products: updatedCartList
        }
      })

      updateTotal(updatedCartList);
    }

    const removeFromCart = (product) => {
        const updatedCartList = state.cartList.filter(current => current.id !== product.id);
 
        dispatch({
         type: "REMOVE_FROM_CART",
         payload: {
             products: updatedCartList
         }
       })

       updateTotal(updatedCartList);
     }
 

     
    const updateTotal = (product) => {
        let total = 0;
        product.ForEach(product => total = total + product.price)
        
        dispatch({
         type: "UPDATE_TOTAL",
         payload: {
             total
         }
       })
     }


    const value = {
        total: state.total,
        cartList: state.cartList,
        addToCart,
        removeFromCart
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    return context;
}