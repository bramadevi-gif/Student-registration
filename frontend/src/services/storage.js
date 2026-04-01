/**
 * Storage Service
 * Handles all localStorage operations with error handling and data validation
 */

class StorageService {
  constructor() {
    this.prefix = 'sms_'; // Prefix to avoid collisions with other apps
  }

  /**
   * Get item from localStorage with prefix
   * @param {string} key - Storage key
   * @returns {any} - Parsed data or null if not found
   */
  get(key) {
    try {
      const prefixedKey = this.prefix + key;
      const item = localStorage.getItem(prefixedKey);
      
      if (!item) {
        return null;
      }
      
      return JSON.parse(item);
    } catch (error) {
      console.error(`Error getting item ${key} from storage:`, error);
      return null;
    }
  }

  /**
   * Set item in localStorage with prefix
   * @param {string} key - Storage key
   * @param {any} value - Data to store
   * @returns {boolean} - Success status
   */
  set(key, value) {
    try {
      const prefixedKey = this.prefix + key;
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(prefixedKey, serializedValue);
      return true;
    } catch (error) {
      console.error(`Error setting item ${key} in storage:`, error);
      return false;
    }
  }

  /**
   * Remove item from localStorage
   * @param {string} key - Storage key
   * @returns {boolean} - Success status
   */
  remove(key) {
    try {
      const prefixedKey = this.prefix + key;
      localStorage.removeItem(prefixedKey);
      return true;
    } catch (error) {
      console.error(`Error removing item ${key} from storage:`, error);
      return false;
    }
  }

  /**
   * Clear all items with prefix from localStorage
   * @returns {boolean} - Success status
   */
  clear() {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(this.prefix)) {
          localStorage.removeItem(key);
        }
      });
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }

  /**
   * Check if item exists in localStorage
   * @param {string} key - Storage key
   * @returns {boolean} - Existence status
   */
  has(key) {
    const prefixedKey = this.prefix + key;
    return localStorage.getItem(prefixedKey) !== null;
  }

  /**
   * Get all keys with prefix
   * @returns {Array} - Array of keys without prefix
   */
  getAllKeys() {
    try {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(this.prefix)) {
          keys.push(key.substring(this.prefix.length));
        }
      }
      return keys;
    } catch (error) {
      console.error('Error getting all keys from storage:', error);
      return [];
    }
  }

  /**
   * Get storage size information
   * @returns {Object} - Storage size information
   */
  getStorageInfo() {
    try {
      let totalSize = 0;
      const items = [];
      
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(this.prefix)) {
          const value = localStorage.getItem(key);
          const size = new Blob([value]).size;
          totalSize += size;
          items.push({
            key: key.substring(this.prefix.length),
            size: size,
            sizeInKB: (size / 1024).toFixed(2)
          });
        }
      }
      
      return {
        totalItems: items.length,
        totalSize: totalSize,
        totalSizeInKB: (totalSize / 1024).toFixed(2),
        items: items
      };
    } catch (error) {
      console.error('Error getting storage info:', error);
      return null;
    }
  }

  /**
   * Check if storage is available
   * @returns {boolean} - Availability status
   */
  isAvailable() {
    try {
      const testKey = '__test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Set item with expiry time
   * @param {string} key - Storage key
   * @param {any} value - Data to store
   * @param {number} expiryInMinutes - Expiry time in minutes
   * @returns {boolean} - Success status
   */
  setWithExpiry(key, value, expiryInMinutes) {
    try {
      const item = {
        value: value,
        expiry: new Date().getTime() + (expiryInMinutes * 60 * 1000)
      };
      return this.set(key, item);
    } catch (error) {
      console.error(`Error setting item ${key} with expiry:`, error);
      return false;
    }
  }

  /**
   * Get item with expiry check
   * @param {string} key - Storage key
   * @returns {any} - Data if valid, null if expired or not found
   */
  getWithExpiry(key) {
    try {
      const item = this.get(key);
      
      if (!item) {
        return null;
      }
      
      if (item.expiry && new Date().getTime() > item.expiry) {
        this.remove(key);
        return null;
      }
      
      return item.value;
    } catch (error) {
      console.error(`Error getting item ${key} with expiry:`, error);
      return null;
    }
  }

  /**
   * Clear expired items
   * @returns {number} - Number of items cleared
   */
  clearExpired() {
    try {
      let clearedCount = 0;
      const keys = this.getAllKeys();
      
      keys.forEach(key => {
        const item = this.get(key);
        if (item && item.expiry && new Date().getTime() > item.expiry) {
          this.remove(key);
          clearedCount++;
        }
      });
      
      return clearedCount;
    } catch (error) {
      console.error('Error clearing expired items:', error);
      return 0;
    }
  }
}

// Create and export a singleton instance
const storage = new StorageService();

// Export specific storage keys for easy reference
export const STORAGE_KEYS = {
  TOKEN: 'token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
  REMEMBER_ME: 'remember_me',
  LAST_VISITED: 'last_visited',
  NOTIFICATIONS: 'notifications',
  PREFERENCES: 'preferences',
};

// Export utility functions for common operations
export const storageUtils = {
  /**
   * Store authentication data
   * @param {Object} authData - Authentication data
   */
  setAuthData: (authData) => {
    storage.set(STORAGE_KEYS.TOKEN, authData.token);
    if (authData.refresh) {
      storage.set(STORAGE_KEYS.REFRESH_TOKEN, authData.refresh);
    }
    if (authData.user) {
      storage.set(STORAGE_KEYS.USER, authData.user);
    }
  },

  /**
   * Get authentication token
   * @returns {string|null} - Token or null
   */
  getToken: () => {
    return storage.get(STORAGE_KEYS.TOKEN);
  },

  /**
   * Get refresh token
   * @returns {string|null} - Refresh token or null
   */
  getRefreshToken: () => {
    return storage.get(STORAGE_KEYS.REFRESH_TOKEN);
  },

  /**
   * Get current user
   * @returns {Object|null} - User object or null
   */
  getCurrentUser: () => {
    return storage.get(STORAGE_KEYS.USER);
  },

  /**
   * Clear all authentication data
   */
  clearAuthData: () => {
    storage.remove(STORAGE_KEYS.TOKEN);
    storage.remove(STORAGE_KEYS.REFRESH_TOKEN);
    storage.remove(STORAGE_KEYS.USER);
  },

  /**
   * Check if user is authenticated
   * @returns {boolean} - Authentication status
   */
  isAuthenticated: () => {
    const token = storage.get(STORAGE_KEYS.TOKEN);
    const user = storage.get(STORAGE_KEYS.USER);
    return !!(token && user);
  },

  /**
   * Store user preferences
   * @param {Object} preferences - User preferences
   */
  setPreferences: (preferences) => {
    storage.set(STORAGE_KEYS.PREFERENCES, preferences);
  },

  /**
   * Get user preferences
   * @returns {Object|null} - User preferences or null
   */
  getPreferences: () => {
    return storage.get(STORAGE_KEYS.PREFERENCES);
  },

  /**
   * Set remember me option
   * @param {boolean} remember - Remember me status
   * @param {Object} credentials - User credentials
   */
  setRememberMe: (remember, credentials = null) => {
    if (remember && credentials) {
      storage.setWithExpiry(STORAGE_KEYS.REMEMBER_ME, credentials, 43200); // 30 days
    } else if (!remember) {
      storage.remove(STORAGE_KEYS.REMEMBER_ME);
    }
  },

  /**
   * Get remembered credentials
   * @returns {Object|null} - Remembered credentials or null
   */
  getRememberedCredentials: () => {
    return storage.getWithExpiry(STORAGE_KEYS.REMEMBER_ME);
  },

  /**
   * Update last visited timestamp
   */
  updateLastVisited: () => {
    storage.set(STORAGE_KEYS.LAST_VISITED, new Date().toISOString());
  },

  /**
   * Get last visited timestamp
   * @returns {string|null} - Last visited timestamp or null
   */
  getLastVisited: () => {
    return storage.get(STORAGE_KEYS.LAST_VISITED);
  },

  /**
   * Clear all application data (logout)
   */
  clearAllAppData: () => {
    storage.clear();
  }
};

export default storage;