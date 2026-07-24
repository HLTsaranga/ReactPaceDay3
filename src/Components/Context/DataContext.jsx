import React, { useContext, useState } from 'react'
import { createContext } from 'react'

const DataContext = createContext();

export function DataProvider ({children}){
    const [items, setItems] = useState([]);
    const addItem = (newItem) => {
        setItems((prevItems) => [...prevItems , newItem]);
    };
    const deleteItem = (id) => {
        setItems((prevItems) => prevItems.filter((item, index) => index !== id));
        return items;
    };
    const updateItem = (id) => {

    }

return(
    <DataContext.Provider value={{items, addItem, deleteItem, updateItem}}>
        {children}
    </DataContext.Provider>
);

}

export const useDataNew = () => useContext(DataContext); // useDataNew is hook created us. not react library