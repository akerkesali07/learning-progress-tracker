import api from "./axiosConfig";

export const getUserProfile = async (id) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};
