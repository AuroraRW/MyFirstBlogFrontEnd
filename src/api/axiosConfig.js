import axios from "axios";

console.log("DOTNET =", process.env.NEXT_PUBLIC_DOTNET_SERVER_URL);

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_DOTNET_SERVER_URL,
});

export default API;