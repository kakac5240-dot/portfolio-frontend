import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// RTK Query : gère les requêtes vers l'API Laravel, le cache et les états de chargement
export const portfolioApi = createApi({
  reducerPath: 'portfolioApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers) => {
      headers.set('Accept', 'application/json'); // Laravel renvoie ainsi les erreurs en JSON
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getPortfolio: builder.query({
      query: () => '/portfolio',
    }),
    sendContact: builder.mutation({
      query: (body) => ({ url: '/contact', method: 'POST', body }),
    }),
  }),
});

export const { useGetPortfolioQuery, useSendContactMutation } = portfolioApi;
