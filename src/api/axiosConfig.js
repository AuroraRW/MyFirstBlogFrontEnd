import axios from "axios"
import { isHyperlink } from '@/lib/isHyperlink'

// DOTNET_SERVER_URL is available during server-side rendering (getStaticProps, etc).
// Client-side calls (e.g. form submissions) run in the browser, where only
// NEXT_PUBLIC_-prefixed vars are inlined into the bundle, so we fall back to that.
const BASE_URL = process.env.DOTNET_SERVER_URL || process.env.NEXT_PUBLIC_DOTNET_SERVER_URL

const AXIOS_BASE = axios.create({
    baseURL: BASE_URL,
  })

const JSON_CLIENT = isHyperlink(BASE_URL) ? AXIOS_BASE : false

export default JSON_CLIENT
