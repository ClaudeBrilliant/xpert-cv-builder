export const BASE_URL = 'http://localhost:5000';    

//routes used for frontend
export const API_PATHS = {
    AUTH :{
        LOGIN: '/api/auth/login',
        REGISTER: '/api/auth/register',
        GET_PROFILE: '/api/auth/profile',
    },

    RESUME : {
        CREATE : '/api/resume',
        GET_ALL : '/api/resume',
        GET_BY_ID : (id) => `/api/resume/${id}`,
        UPDATE : (id) => `/api/resume/${id}`,
        DELETE : (id) => `/api/resume/${id}`,
        UPLOAD_IMAGES : (id) => `/api/resume/${id}/upload-images`,
    },

    IMAGE: {
        UPLOAD: '/api/auth/upload-image',
    },

    AI: {
        GENERATE: '/api/ai/generate',
        ENHANCE: '/api/ai/enhance',
        SUGGESTIONS: '/api/ai/suggestions',
        AUTOFILL: '/api/ai/autofill',
    }
}
