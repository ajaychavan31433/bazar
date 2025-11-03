// src/redux/productApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
    reducerPath: "productApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/public`,
        credentials: "include",
    }),
    endpoints: (builder) => ({
        getProduct: builder.query({
            query: () => "/product",
        }),

        getProductById: builder.query({
            query: (pid) => "/products/" + pid,
        }),
    }),
});

export const { useGetProductQuery, useGetProductByIdQuery } = productApi;