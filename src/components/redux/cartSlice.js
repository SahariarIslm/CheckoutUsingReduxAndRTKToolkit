import {createSlice} from "@reduxjs/toolkit";

export let cartSlice = createSlice(
    {
        name: "cart",
        initialState: {
            cart:[]
        },
        reducers: {
            addToCart: (state,reqData) => {
                
            },
            deleteCart: (state,reqData) => {
                
            },
            changeQuantity: (state,reqData) => {
                
            }
        }
    }
)

export const { addToCart, deleteCart, changeQuantity } = cartSlice.actions;
export default cartSlice.reducer;