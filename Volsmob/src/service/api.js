// export const BASE_URL = "http://192.168.1.233:8000/api"; 
export const BASE_URL = "http://192.168.2.233:8000/api"; 

export const apiService = {

    // 1. Connexion (LoginScreen)
    login: async (email, password) => {
        const response = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        return await response.json();
    },

    // 2. Inscription (RegisterScreen)
    register: async (userData) => {
        const response = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData),
        });
        return await response.json();
    },

    // 3. Liste des Vols (HomeScreen)
    getVols: async () => {
        const response = await fetch(`${BASE_URL}/vols-mobile`);
        const json = await response.json();
        return json.data || json;
    },
    
    // 4. Réservation (BookingScreen) 
    storeReservation: async (bookingData) => {
        const response = await fetch(`${BASE_URL}/reserver-mobile`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData),
        });
        return await response.json();
    }
};