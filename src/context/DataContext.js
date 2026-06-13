import { createContext, useState } from "react";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {

  const [inventoryData, setInventoryData] =
    useState([]);

  return (
    <DataContext.Provider
      value={{
        inventoryData,
        setInventoryData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};