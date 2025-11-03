import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const mauthApi = createApi({
    reducerPath: "mauthApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${process.env.EXPO_PUBLICE_BACKEND_URL}/api/auth`,
        Credential: "include"
    }),
    tagTypes: ["tagName"],
    endpoints: (builder) => {
        return {

            addUser: builder.mutation({
                query: userData => {
                    return {
                        url: "/apiEndPoint",
                        method: "POST",
                        body: userData
                    }
                },
            }),

        }
    }
})

export const { useGetUsersQuery, useAddUserMutation } = mauthApi
