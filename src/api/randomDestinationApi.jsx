import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const randomDestinationAPI = createApi({
  reducerPath: "apiRandomDestination",
  baseQuery: fetchBaseQuery({ baseUrl: "https://randomuser.me/api/" }),
  endpoints: (builder) => ({
    getRandomDestination: builder.query({
      query: () => ({
        url: "",
        method: "GET",
        params: {},
      }),
      transformResponse: (res) => {
        // Extract only city and country from the random user data
        const user = res.results[0];
        return {
          city: user.location.city,
          country: user.location.country,
        };
      },
    }),
  }),
});
export const { useGetRandomDestinationQuery } = randomDestinationAPI;
