import { configureStore } from "@reduxjs/toolkit";
import { clientAuthApi } from "./apis/client-auth-api";

import clientAuthSlice from "./slices/client-auth-slice"
// import cartSlice from "./slices/addToCart.slice"
import { clientAdminApi } from "./apis/client-admin-api";
import { productApi } from "./apis/product.api";

const reduxStore = configureStore({
    reducer: {
        [clientAuthApi.reducerPath]: clientAuthApi.reducer,
        [clientAdminApi.reducerPath]: clientAdminApi.reducer,
        [productApi.reducerPath]: productApi.reducer,
        auth: clientAuthSlice,

    },
    middleware: def => [
        ...def(),
        clientAuthApi.middleware,
        clientAdminApi.middleware,
        productApi.middleware
    ]
})

export default reduxStore