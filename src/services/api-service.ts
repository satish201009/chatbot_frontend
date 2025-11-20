// src/services/api-service.ts

import axios, { AxiosInstance } from 'axios';
import { API_ENDPOINTS } from '../config/api';
import { ChatResponse, Message, ConversationMetadata } from '../types/index';

/**
 * API Service - Handles all backend communication
 * Implements: Service Layer Pattern, Singleton Pattern
 */
class APIService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Response Interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Health check
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.client.get(API_ENDPOINTS.HEALTH);
      return response.data.success;
    } catch (error) {
      console.error('Health check failed', error);
      return false;
    }
  }

  /**
   * Create new conversation
   */
  async createConversation(): Promise<string> {
    try {
      const response = await this.client.post<{ success: boolean; data: { conversationId: string } }>(
        API_ENDPOINTS.CREATE_CHAT
      );
      return response.data.data.conversationId;
    } catch (error) {
      throw new Error('Failed to create conversation');
    }
  }

  /**
   * Send message and get response
   */
  async sendMessage(message: string, conversationId: string): Promise<ChatResponse> {
    try {
      const response = await this.client.post<ChatResponse>(API_ENDPOINTS.SEND_MESSAGE, {
        message,
        conversationId,
      });
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return {
          success: false,
          error: error.response?.data?.error || 'Failed to send message',
          statusCode: error.response?.status || 500,
        };
      }
      throw error;
    }
  }

  /**
   * Get conversation history
   */
  async getHistory(conversationId: string): Promise<Message[]> {
    try {
      const response = await this.client.get<{
        success: boolean;
        data: Message[];
      }>(API_ENDPOINTS.GET_HISTORY(conversationId));
      return response.data.data;
    } catch (error) {
      console.error('Failed to fetch history', error);
      return [];
    }
  }

  /**
   * Get conversation metadata
   */
  async getMetadata(conversationId: string): Promise<ConversationMetadata | null> {
    try {
      const response = await this.client.get<{
        success: boolean;
        data: ConversationMetadata;
      }>(API_ENDPOINTS.GET_METADATA(conversationId));
      return response.data.data;
    } catch (error) {
      console.error('Failed to fetch metadata', error);
      return null;
    }
  }
}

// Singleton instance
export const apiService = new APIService();

export default apiService;
