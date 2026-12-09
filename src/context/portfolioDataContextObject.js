import { createContext } from 'react';

export const PortfolioDataContext = createContext({
  siteData: {},
  loaded: false,
});
