const API_BASE = '/api';

function getHeaders(isFormData = false) {
  const token = localStorage.getItem('token');
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (!isFormData) headers['Content-Type'] = 'application/json';
  return headers;
}

// Global request handler
async function request(endpoint, options = {}) {
  const isFormData = options.body instanceof FormData;
  const config = {
    ...options,
    headers: {
      ...getHeaders(isFormData),
      ...options.headers,
    },
  };

  const response = await fetch(`${API_BASE}${endpoint}`, config);
   
  if (!response.ok) {
    // Handle error responses - try to parse JSON for error message
    let errorMessage = 'Something went wrong';
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch (e) {
      // If response body is not JSON or empty, use default message
      console.error('Failed to parse error response as JSON', e);
    }
    
    if (response.status === 401 || response.status === 403) {
      if (localStorage.getItem('token')) {
        localStorage.removeItem('token');
        // Do not reload automatically - the app will handle state changes
      }
    }
    throw new Error(errorMessage);
  }
  
  // Parse JSON for successful responses
  let data;
  try {
    data = await response.json();
  } catch (e) {
    // If successful response has no body or invalid JSON, return empty object
    console.warn('Successful response had invalid or empty JSON body', e);
    data = {};
  }
  
  // The backend uses an ApiResponse format with { success, message, data }
  return data.data; 
}

export const api = {
  // Auth
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  
  // Dashboard
  getStats: () => request('/dashboard/stats'),

  // Config (Hero, About, Contact, home video)
  getConfig: () => request('/config'),
  updateConfigAll: (configObj) => request('/config', { method: 'PUT', body: JSON.stringify(configObj) }),
  updateConfigOne: (key, value) => request(`/config/${key}`, { method: 'PUT', body: JSON.stringify({ value }) }),
  uploadHomeVideo: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/config/upload-home-video', { method: 'POST', body: formData });
  },
  
  // Projects
  getProjects: () => request('/projects'),
  createProject: (data) => request('/projects', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id, data) => request(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProject: (id) => request(`/projects/${id}`, { method: 'DELETE' }),
  uploadProjectImage: (id, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request(`/projects/${id}/upload-image`, { method: 'POST', body: formData });
  },

  // Services
  getServices: () => request('/services'),
  createService: (data) => request('/services', { method: 'POST', body: JSON.stringify(data) }),
  updateService: (id, data) => request(`/services/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteService: (id) => request(`/services/${id}`, { method: 'DELETE' }),

  // Testimonials
  getTestimonials: () => request('/testimonials'),
  createTestimonial: (data) => request('/testimonials', { method: 'POST', body: JSON.stringify(data) }),
  updateTestimonial: (id, data) => request(`/testimonials/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteTestimonial: (id) => request(`/testimonials/${id}`, { method: 'DELETE' }),

  // Gallery
  getGallery: () => request('/gallery'),
  uploadGalleryImage: (file, caption) => {
    const formData = new FormData();
    formData.append('file', file);
    if (caption) formData.append('caption', caption);
    return request('/gallery/upload', { method: 'POST', body: formData });
  },
  deleteGallery: (id) => request(`/gallery/${id}`, { method: 'DELETE' }),

  // Blogs
  getBlogs: () => request('/blogs'),
  createBlog: (data) => request('/blogs', { method: 'POST', body: JSON.stringify(data) }),
  updateBlog: (id, data) => request(`/blogs/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteBlog: (id) => request(`/blogs/${id}`, { method: 'DELETE' }),
  uploadBlogImage: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/blogs/upload', { method: 'POST', body: formData });
  },

  // Inquiries
  getInquiries: () => request('/inquiries'),
  createInquiry: (data) => request('/inquiries', { method: 'POST', body: JSON.stringify(data) }),
  updateInquiry: (id, data) => request(`/inquiries/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteInquiry: (id) => request(`/inquiries/${id}`, { method: 'DELETE' }),
};
