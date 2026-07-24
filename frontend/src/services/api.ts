import axios from 'axios';
import type { AnalysisResponse } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const getHeaders = () => {
  const groqKey = localStorage.getItem('groqApiKey');
  return groqKey ? { 'X-Groq-Api-Key': groqKey } : {};
};

export const uploadLogFile = async (file: File): Promise<AnalysisResponse> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await axios.post<AnalysisResponse>(`${API_BASE_URL}/analyze`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      ...getHeaders()
    },
  });

  return response.data;
};

export const loadSampleLog = async (sampleType: 'normal_activity' | 'brute_force' | 'mixed_activity' | 'large_enterprise'): Promise<AnalysisResponse> => {
  const response = await axios.get<AnalysisResponse>(`${API_BASE_URL}/sample/${sampleType}`, {
    headers: getHeaders()
  });
  return response.data;
};
