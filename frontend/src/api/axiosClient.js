import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost/Hotel_reservation/backend/public/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosClient;


