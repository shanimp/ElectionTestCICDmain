import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
    reducerPath: "api",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5121/api",
    }),

    tagTypes: ["Users", "Roles"],

    endpoints: (builder) => ({

        // =========================
        // USERS
        // =========================

        getUsers: builder.query({
            query: () => "/user",
            providesTags: ["Users"],
        }),

        getUser: builder.query({
            query: (id) => `/user/${id}`,
            providesTags: ["Users"],
        }),

        createUser: builder.mutation({
            query: (user) => ({
                url: "/user",
                method: "POST",
                body: user,
            }),
            invalidatesTags: ["Users"],
        }),

        updateUser: builder.mutation({
            query: ({ id, ...user }) => ({
                url: `/user/${id}`,
                method: "PUT",
                body: user,
            }),
            invalidatesTags: ["Users"],
        }),

        deleteUser: builder.mutation({
            query: (id) => ({
                url: `/user/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Users"],
        }),

        // =========================
        // ROLES
        // =========================

        getRoles: builder.query({
            query: () => "/roles",
            providesTags: ["Roles"],
        }),

        getRole: builder.query({
            query: (id) => `/roles/${id}`,
            providesTags: ["Roles"],
        }),

        createRole: builder.mutation({
            query: (role) => ({
                url: "/roles",
                method: "POST",
                body: role,
            }),
            invalidatesTags: ["Roles"],
        }),

        updateRole: builder.mutation({
            query: ({ id, ...role }) => ({
                url: `/roles/${id}`,
                method: "PUT",
                body: role,
            }),
            invalidatesTags: ["Roles"],
        }),
    }),
});

export const {
    useGetUsersQuery,
    useGetUserQuery,
    useCreateUserMutation,
    useUpdateUserMutation,
    useDeleteUserMutation,

    useGetRolesQuery,
    useGetRoleQuery,
    useCreateRoleMutation,
    useUpdateRoleMutation,
} = api;