import { httpClientUserSerivce } from "../config/AxiosHelper";

export const registerUser = async (userData) => {
  try {
    const response = await httpClientUserSerivce.post("/register", userData);  
    return response.data;
  } catch (error) {
    console.error("Error registering user:", error);
    throw error;
  } 
};

export const loginUser = async (credentials) => {
  try {
    const response = await httpClientUserSerivce.post("/login", credentials);
    return response.data;
  } catch (error) {
    console.error("Error logging in user:", error);
    throw error;
  }
};