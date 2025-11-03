import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const clientAuthApi = createApi({
    reducerPath: "clientAuthApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/auth`,
        credentials: "include"
    }),
    endpoints: (builder) => {
        return {
            adminSignin: builder.mutation({
                query: userData => {
                    return {
                        url: "/admin-login",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.setItem("client-admin", JSON.stringify(data.result))
                    return data.result
                }
            }),
            adminSigout: builder.mutation({
                query: userData => {
                    return {
                        url: "/admin-logout",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.removeItem("client-admin")
                    return data.result
                }
            }),
        }
    }
})

export const { useAdminSigninMutation, useAdminSigoutMutation } = clientAuthApi
