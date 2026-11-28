import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((request) => {
  const token = sessionStorage.getItem("token");
  if (token) request.headers.Authorization = `Bearer ${token}`;
  return request;
});

export const loginUser = (credentials) => axios.post("/auth/signin", credentials);
export const signupUser = (details) => api.post("/users", details);
export const logoutUser = () => axios.get("/auth/signout");
export const getUsers = () => api.get("/users");
export const deleteUser = (id) => api.delete(`/users/${id}`);

export const getProjects = () => api.get("/projects");
export const createProject = (project) => api.post("/projects", project);
export const updateProject = (id, project) => api.put(`/projects/${id}`, project);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

export const getQualifications = () => api.get("/education");
export const createQualification = (qualification) => api.post("/education", qualification);
export const updateQualification = (id, qualification) => api.put(`/education/${id}`, qualification);
export const deleteQualification = (id) => api.delete(`/education/${id}`);

export const getContacts = () => api.get("/contacts");
export const createContact = (contact) => api.post("/contacts", contact);
export const updateContact = (id, contact) => api.put(`/contacts/${id}`, contact);
export const deleteContact = (id) => api.delete(`/contacts/${id}`);

export default api;
