import axios from "axios"

const agent = axios.create({
  baseURL: "https://localhost:7009/api",
  withCredentials: true, // Sends ASP.NET Identity cookies with every request
})

export default agent
