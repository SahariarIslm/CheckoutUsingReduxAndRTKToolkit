import {createSlice} from "@reduxjs/toolkit";

export let cartSlice = createSlice(
    {
        name: "cart",
        initialState: {
            cart:localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : []
        },
        reducers: {
            addToCart: (state,reqData) => {
                let {cartObj} = reqData.payload;
                state.cart = [cartObj,...state.cart]
                localStorage.setItem('cart',JSON.stringify(state.cart))
            },
            deleteCart: (state,reqData) => {
                let {id} = reqData.payload;
                state.cart = state.cart.filter(item => item.id !== id);
                localStorage.setItem('cart',JSON.stringify(state.cart))
            },
            changeQuantity: (state,reqData) => {
                let {id, qty} = reqData.payload;
                state.cart = state.cart.filter((obj)=>
                    {
                        if(obj.id === id){
                            obj.qty = qty;
                        }
                        return obj;
                    }
                )

                localStorage.setItem('cart',JSON.stringify(state.cart))
            }
        }
    }
)

export const { addToCart, deleteCart, changeQuantity } = cartSlice.actions;
export default cartSlice.reducer;