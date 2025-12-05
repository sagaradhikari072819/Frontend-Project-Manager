import axios from "axios";

export const apiClient = axios.create({
  baseURL: "http://localhost:4000",
  headers: {
    Authorization:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6IjY5MzMxOTU5NzQ2M2IyNDIyZTYzNTc3MyIsInVzZXJuYW1lIjoibWlsYW4iLCJlbWFpbCI6Im1pbGFuMkBnbWFpbC5jb20iLCJyb2xlIjoidXNlciJ9LCJpYXQiOjE3NjQ5NTY1MzQsImV4cCI6MTc2NDk2MzczNH0.CZ6D3saRMFlEPuqcYfVL4fKdjv2rdpHmxyLloFyzh9E",
  },
});
