import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const clientAdminApi = createApi({
    reducerPath: "clientAdminApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/admin`,
        credentials: "include"
    }),
    tagTypes: ["product"],
    endpoints: (builder) => {
        return {
            clientAdminGetProducts: builder.query({
                query: () => {
                    return {
                        url: "/products",
                        method: "GET"
                    }
                },
                providesTags: ["product"]
            }),
            clientAdminCreateProduct: builder.mutation({
                query: productData => {
                    return {
                        url: "/create-product",
                        method: "POST",
                        body: productData
                    }
                },
                invalidatesTags: ["product"]
            }),
            clientAdminUpdateProduct: builder.mutation({
                query: productData => {
                    return {
                        url: "/update-product/" + productData._id,
                        method: "PUT",
                        body: productData
                    }
                },
                invalidatesTags: ["product"]
            }),
            clientAdminDeleteProduct: builder.mutation({
                query: _id => {
                    return {
                        url: "/delete-product/" + _id,
                        method: "DELETE",
                    }
                },
                invalidatesTags: ["product"]
            }),
        }
    }
})

export const {
    useClientAdminCreateProductMutation,
    useClientAdminDeleteProductMutation,
    useClientAdminGetProductsQuery,
    useClientAdminUpdateProductMutation
} = clientAdminApi
