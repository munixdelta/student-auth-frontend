import axios from 'axios';

const API = axios.create({
    baseURL: 'https://student-auth-backend-ohoo.onrender.com/api',
});

// Attach JWT token to requests if available
API.interceptors.request.use((req) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        const parsedUserInfo = JSON.parse(userInfo);
        req.headers.Authorization = `Bearer ${parsedUserInfo.token}`;
    }
    return req;
});

export default API;
