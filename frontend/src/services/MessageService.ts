import axios from "axios";
import type { Message } from "../types/Message";

const API_BASE_URL = "http://localhost:8080/api/messages";

export const getAllMessages = async (): Promise<Message[]> => {
  try {
    const response = await axios.get(API_BASE_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching messages:", error);
    throw error;
  }
};

export const getMessageById = async (id: string): Promise<Message> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching message ${id}:`, error);
    throw error;
  }
};

export const createMessage = async (
  subject: string,
  text: string
): Promise<Message> => {
  try {
    const response = await axios.post(API_BASE_URL, {
      subject,
      text,
    });
    return response.data;
  } catch (error) {
    console.error("Error creating message:", error);
    throw error;
  }
};

export const deleteMessage = async (id: string): Promise<void> => {
  try {
    await axios.delete(`${API_BASE_URL}/${id}`);
  } catch (error) {
    console.error(`Error deleting message ${id}:`, error);
    throw error;
  }
};
