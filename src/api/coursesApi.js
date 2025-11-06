import api from "./axiosConfig";

export const getCourses = async () => {
  const res = await api.get("/courses");
  return res.data;
};
