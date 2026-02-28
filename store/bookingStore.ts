import { create } from "zustand";

interface BookingState {
  providerId: number | null;
  date: string;
  time: string;
  setBooking: (id: number, date: string, time: string) => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  providerId: null,
  date: "",
  time: "",

  setBooking: (id, date, time) =>
    set({
      providerId: id,
      date,
      time,
    }),
}));