import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [guests, setGuests] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [reservations, setReservations] = useState([]);

  return (
    <AppContext.Provider
      value={{
        guests, setGuests,
        rooms, setRooms,
        reservations, setReservations
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
