import axios from "axios";

const API_URL = "http://localhost:8081/students";

export const getStudents = () => {
  return axios.get(API_URL);
};
export const deleteStudent = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
export const searchStudents = (name) => {
  return axios.get(`${API_URL}/search?name=${name}`);
};
export const updateStudent = (id, student) => {
  return axios.put(`${API_URL}/${id}`, student);
};
export const getStudentsPage = (page, size) => {
  return axios.get(
    `${API_URL}/page?page=${page}&size=${size}`
  );
};
export const sortStudents = (field) => {
  return axios.get(
    `${API_URL}/sort?field=${field}`
  );
};

export const filterByDepartment = (department) => {
  return axios.get(
    `${API_URL}/department?department=${department}`
  );
};

export const filterByAge = (age) => {
  return axios.get(
    `${API_URL}/age?age=${age}`
  );
};