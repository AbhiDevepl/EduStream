import type { CountryDemographic } from '../types';
import { fetchClient } from './apiClient';

export const fetchDemographics = async (): Promise<CountryDemographic[]> => {
  const data = await fetchClient<any[]>('https://restcountries.com/v3.1/all');

  return data.map((country) => {
    // Some countries don't have currency objects
    let currencyName = 'N/A';
    if (country.currencies) {
      const keys = Object.keys(country.currencies);
      if (keys.length > 0) {
        currencyName = country.currencies[keys[0]].name;
      }
    }

    return {
      name: country.name.common,
      code: country.cca2,
      flag: country.flags?.svg || '',
      currency: currencyName,
      population: country.population,
    };
  });
};
