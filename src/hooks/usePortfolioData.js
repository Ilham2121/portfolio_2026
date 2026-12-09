import { useContext } from 'react';
import { PortfolioDataContext } from '../context/portfolioDataContextObject';

export function usePortfolioData(section, defaultData) {
  const { siteData, loaded } = useContext(PortfolioDataContext);
  const sectionData = siteData?.[section];
  return {
    data: sectionData !== undefined && sectionData !== null ? sectionData : defaultData,
    loaded,
  };
}

export function useSiteVisibility() {
  const { siteData } = useContext(PortfolioDataContext);
  return {
    certifications: Boolean(siteData?.certifications?.items?.length),
    activities: Boolean(siteData?.activities?.items?.length),
    writing: Boolean(siteData?.writing?.items?.length),
    stats: Boolean(siteData?.stats?.items?.length),
  };
}
