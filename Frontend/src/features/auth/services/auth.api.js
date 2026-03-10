import axios from "axios";

//we can also create an instance of axios with default configuration

export async function register({name , email, password}) {
    try {
        const response = await axios.post('http://localhost:3000/api/auth/register', {
            name,
            email,
            password
        },{
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export async function login({email, password}) {
    try {
        const response = await axios.post('http://localhost:3000/api/auth/login', {
            email,
            password
        },{
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export async function logout() {
    try {
        const response = await axios.post('http://localhost:3000/api/auth/logout', {}, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export async function getCurrentUser() {
    try {
        const response = await axios.get('http://localhost:3000/api/auth/get-me', {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}