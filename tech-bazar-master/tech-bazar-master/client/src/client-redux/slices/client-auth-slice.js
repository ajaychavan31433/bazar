import { createSlice } from "@reduxjs/toolkit";
import { clientAuthApi } from "../apis/client-auth-api";

const clientAuthSlice = createSlice({
    name: "clientAuthSlice",
    initialState: {
        admin: JSON.parse(localStorage.getItem("client-admin")),
        cart: JSON.parse(localStorage.getItem("cart")) || []
    },
    reducers: {
        addToCart: (state, { payload }) => {
            const x = state.cart.findIndex(item => item._id === payload._id)
            if (x !== -1) {
                state.cart[x].qty = state.cart[x].qty === 8 ? 8 : state.cart[x].qty + 1
            } else {

                state.cart = [...state.cart, { ...payload, qty: 1 }]
            }
            localStorage.setItem("cart", JSON.stringify(state.cart))
        },
        removefromCart: (state, { payload }) => {
            state.cart = state.cart.filter(item => item._id !== payload)
            localStorage.setItem("cart", JSON.stringify(state.cart))
        },
        clearCart: (state, { payload }) => {
            state.cart = [];
            localStorage.removeItem("cart", JSON.stringify(state.cart)); // 🔹 Remove from storage
        },
    },
    extraReducers: builder => builder
        .addMatcher(clientAuthApi.endpoints.adminSignin.matchFulfilled, (state, { payload }) => {
            state.admin = payload
        })
        .addMatcher(clientAuthApi.endpoints.adminSigout.matchFulfilled, (state, { payload }) => {
            state.admin = null
        })

})

export const { addToCart, removefromCart, clearCart } = clientAuthSlice.actions
export default clientAuthSlice.reducer