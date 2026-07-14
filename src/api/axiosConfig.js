import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_DOTNET_SERVER_URL;

const API = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;