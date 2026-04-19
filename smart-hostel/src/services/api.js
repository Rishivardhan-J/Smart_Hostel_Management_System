// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// Helper function to get auth token from localStorage
const getAuthToken = () => {
    return localStorage.getItem('token');
};

// Clear auth data and redirect to login on token expiry
const handleAuthError = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Redirect to login if not already there
    if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login';
    }
};

// Helper function to make API requests
const apiRequest = async (endpoint, options = {}) => {
    const token = getAuthToken();

    const config = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        },
    };

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        const data = await response.json();

        // Auto-logout on 401 (token invalid/expired)
        if (response.status === 401) {
            handleAuthError();
            throw new Error(data.message || 'Session expired. Please login again.');
        }

        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};


// Auth API
export const authAPI = {
    register: (userData) => apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
    }),

    login: (credentials) => apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
    }),

    getMe: () => apiRequest('/auth/me'),
};

// Complaints API
export const complaintsAPI = {
    getAll: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return apiRequest(`/complaints${queryString ? `?${queryString}` : ''}`);
    },

    getById: (id) => apiRequest(`/complaints/${id}`),

    create: (complaintData) => apiRequest('/complaints', {
        method: 'POST',
        body: JSON.stringify(complaintData),
    }),

    updateStatus: (id, statusData) => apiRequest(`/complaints/${id}/status`, {
        method: 'PUT',
        body: JSON.stringify(statusData),
    }),

    assign: (id, staffId) => apiRequest(`/complaints/${id}/assign`, {
        method: 'PUT',
        body: JSON.stringify({ staffId }),
    }),
};

// Leave Requests API
export const leavesAPI = {
    getAll: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return apiRequest(`/leaves${queryString ? `?${queryString}` : ''}`);
    },

    getById: (id) => apiRequest(`/leaves/${id}`),

    create: (leaveData) => apiRequest('/leaves', {
        method: 'POST',
        body: JSON.stringify(leaveData),
    }),

    approve: (id, approvalData) => apiRequest(`/leaves/${id}/approve`, {
        method: 'PUT',
        body: JSON.stringify(approvalData),
    }),
};

// Mess Reviews API
export const messAPI = {
    getReviews: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return apiRequest(`/mess/reviews${queryString ? `?${queryString}` : ''}`);
    },

    createReview: (reviewData) => apiRequest('/mess/reviews', {
        method: 'POST',
        body: JSON.stringify(reviewData),
    }),

    getStats: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return apiRequest(`/mess/stats${queryString ? `?${queryString}` : ''}`);
    },
};

export default {
    auth: authAPI,
    complaints: complaintsAPI,
    leaves: leavesAPI,
    mess: messAPI,
};
