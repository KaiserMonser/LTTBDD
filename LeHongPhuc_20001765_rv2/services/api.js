import axios from "axios";

const API_URL = "https://68ccca1bda4697a7f3038ef7.mockapi.io/Revie2_BanGiay";

export const getProducts = () => axios.get(API_URL);

export const addProduct = (product) => axios.post(API_URL, product);

export const updateProduct = (id, product) => axios.put(`${API_URL}/${id}`, product);

export const deleteProduct = (id) => axios.delete(`${API_URL}/${id}`);
