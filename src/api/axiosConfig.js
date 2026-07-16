import axios from "axios"

const BASE_URL = process.env.NEXT_PUBLIC_DOTNET_SERVER_URL || "http://localhost:5000"

const API = axios.create({
  baseURL: BASE_URL,
})

export default API