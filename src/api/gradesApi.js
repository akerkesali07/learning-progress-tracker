// src/api/gradesApi.js
import api from "./axiosConfig";

// Барлық бағаларды алу
export const getGrades = async () => {
  const res = await api.get("/grades");
  return res.data;
};

// Белгілі бір студенттің транскриптін алу
export const getTranscript = async (userId) => {
  const res = await api.get(`/grades/transcript/${userId}`);
  return res.data;
};

// Орташа бағаны жеке алу (егер керек болса)
export const getAverageGrade = async (userId) => {
  const res = await api.get(`/grades/average/${userId}`);
  return res.data;
};

// Баға қосу (тест үшін қолдануға болады)
export const addGrade = async (gradeData) => {
  const res = await api.post("/grades", gradeData);
  return res.data;
};
