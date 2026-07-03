import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0, limit: 20 });

  const fetchItems = useCallback(async ({page = 1, limit = 20, query = '', signal}) => {

    const params = new URLSearchParams({
      page,
      limit,
      q: query,
    });

    const res = await fetch(`http://localhost:4001/api/items?${params.toString()}`, {signal});
    const json = await res.json();
    if (Array.isArray(json)) {
      setItems(json);
      setPagination({ page, totalPages: 1, total: json.length, limit });
    } else {
      setItems(json.data);
      setPagination({ page: json.page, totalPages: json.totalPages, total: json.total, limit: json.limit });
    }
  }, []);

  return (
    <DataContext.Provider value={{ items, pagination, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);