/**
 * Validators Utility
 * Comprehensive validation functions for forms and data
 */

// Regular expressions for common validations
export const REGEX = {
  EMAIL: /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/,
  STRONG_PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  MOBILE: /^[6-9]\d{9}$/, // Indian mobile number pattern
  INTERNATIONAL_MOBILE: /^\d{10,15}$/,
  PINCODE: /^[1-9][0-9]{5}$/,
  PAN_CARD: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
  AADHAR: /^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/,
  GST: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
  URL: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
  IP_ADDRESS: /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,
  ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
  ALPHABETS: /^[a-zA-Z]+$/,
  NUMBERS: /^\d+$/,
  DATE: /^\d{4}-\d{2}-\d{2}$/,
  TIME: /^([01]\d|2[0-3]):([0-5]\d)$/,
  DATETIME: /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/,
  HEX_COLOR: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
  SLUG: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  USERNAME: /^[a-zA-Z0-9_]{3,20}$/,
};

// Common validation functions
export const validators = {
  /**
   * Check if field is required
   * @param {any} value - Field value
   * @returns {string|null} - Error message or null
   */
  required: (value) => {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return 'This field is required';
    }
    return null;
  },

  /**
   * Validate email address
   * @param {string} value - Email address
   * @returns {string|null} - Error message or null
   */
  email: (value) => {
    if (!value) return null;
    if (!REGEX.EMAIL.test(value)) {
      return 'Please enter a valid email address';
    }
    return null;
  },

  /**
   * Validate mobile number (Indian)
   * @param {string} value - Mobile number
   * @returns {string|null} - Error message or null
   */
  mobile: (value) => {
    if (!value) return null;
    if (!REGEX.MOBILE.test(value)) {
      return 'Please enter a valid 10-digit mobile number';
    }
    return null;
  },

  /**
   * Validate international mobile number
   * @param {string} value - Mobile number
   * @returns {string|null} - Error message or null
   */
  internationalMobile: (value) => {
    if (!value) return null;
    if (!REGEX.INTERNATIONAL_MOBILE.test(value)) {
      return 'Please enter a valid mobile number (10-15 digits)';
    }
    return null;
  },

  /**
   * Validate password strength
   * @param {string} value - Password
   * @returns {string|null} - Error message or null
   */
  password: (value) => {
    if (!value) return null;
    if (value.length < 8) {
      return 'Password must be at least 8 characters long';
    }
    if (!REGEX.STRONG_PASSWORD.test(value)) {
      return 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character';
    }
    return null;
  },

  /**
   * Validate password confirmation
   * @param {string} password - Password
   * @param {string} confirmPassword - Confirm password
   * @returns {string|null} - Error message or null
   */
  confirmPassword: (password, confirmPassword) => {
    if (!confirmPassword) return 'Please confirm your password';
    if (password !== confirmPassword) {
      return 'Passwords do not match';
    }
    return null;
  },

  /**
   * Validate minimum length
   * @param {number} min - Minimum length
   * @returns {Function} - Validation function
   */
  minLength: (min) => (value) => {
    if (!value) return null;
    if (value.length < min) {
      return `Must be at least ${min} characters`;
    }
    return null;
  },

  /**
   * Validate maximum length
   * @param {number} max - Maximum length
   * @returns {Function} - Validation function
   */
  maxLength: (max) => (value) => {
    if (!value) return null;
    if (value.length > max) {
      return `Must be no more than ${max} characters`;
    }
    return null;
  },

  /**
   * Validate minimum value
   * @param {number} min - Minimum value
   * @returns {Function} - Validation function
   */
  min: (min) => (value) => {
    if (value === null || value === undefined || value === '') return null;
    const numValue = Number(value);
    if (isNaN(numValue)) return 'Must be a number';
    if (numValue < min) {
      return `Must be at least ${min}`;
    }
    return null;
  },

  /**
   * Validate maximum value
   * @param {number} max - Maximum value
   * @returns {Function} - Validation function
   */
  max: (max) => (value) => {
    if (value === null || value === undefined || value === '') return null;
    const numValue = Number(value);
    if (isNaN(numValue)) return 'Must be a number';
    if (numValue > max) {
      return `Must be no more than ${max}`;
    }
    return null;
  },

  /**
   * Validate numeric value
   * @param {any} value - Value to validate
   * @returns {string|null} - Error message or null
   */
  numeric: (value) => {
    if (!value) return null;
    if (!REGEX.NUMBERS.test(value.toString())) {
      return 'Must contain only numbers';
    }
    return null;
  },

  /**
   * Validate alphabetic characters only
   * @param {any} value - Value to validate
   * @returns {string|null} - Error message or null
   */
  alphabets: (value) => {
    if (!value) return null;
    if (!REGEX.ALPHABETS.test(value)) {
      return 'Must contain only letters';
    }
    return null;
  },

  /**
   * Validate alphanumeric characters
   * @param {any} value - Value to validate
   * @returns {string|null} - Error message or null
   */
  alphanumeric: (value) => {
    if (!value) return null;
    if (!REGEX.ALPHANUMERIC.test(value)) {
      return 'Must contain only letters and numbers';
    }
    return null;
  },

  /**
   * Validate URL
   * @param {string} value - URL to validate
   * @returns {string|null} - Error message or null
   */
  url: (value) => {
    if (!value) return null;
    if (!REGEX.URL.test(value)) {
      return 'Please enter a valid URL';
    }
    return null;
  },

  /**
   * Validate date format (YYYY-MM-DD)
   * @param {string} value - Date string
   * @returns {string|null} - Error message or null
   */
  date: (value) => {
    if (!value) return null;
    if (!REGEX.DATE.test(value)) {
      return 'Please enter a valid date (YYYY-MM-DD)';
    }
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      return 'Please enter a valid date';
    }
    return null;
  },

  /**
   * Validate that date is not in the past
   * @param {string} value - Date string
   * @returns {string|null} - Error message or null
   */
  futureDate: (value) => {
    if (!value) return null;
    const dateError = validators.date(value);
    if (dateError) return dateError;
    
    const inputDate = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (inputDate < today) {
      return 'Date must be in the future';
    }
    return null;
  },

  /**
   * Validate that date is not in the future
   * @param {string} value - Date string
   * @returns {string|null} - Error message or null
   */
  pastDate: (value) => {
    if (!value) return null;
    const dateError = validators.date(value);
    if (dateError) return dateError;
    
    const inputDate = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (inputDate > today) {
      return 'Date must be in the past';
    }
    return null;
  },

  /**
   * Validate age (minimum age)
   * @param {number} minAge - Minimum age in years
   * @returns {Function} - Validation function
   */
  minAge: (minAge) => (value) => {
    if (!value) return null;
    const dateError = validators.date(value);
    if (dateError) return dateError;
    
    const birthDate = new Date(value);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    if (age < minAge) {
      return `Age must be at least ${minAge} years`;
    }
    return null;
  },

  /**
   * Validate PAN card number
   * @param {string} value - PAN card number
   * @returns {string|null} - Error message or null
   */
  panCard: (value) => {
    if (!value) return null;
    if (!REGEX.PAN_CARD.test(value.toUpperCase())) {
      return 'Please enter a valid PAN card number';
    }
    return null;
  },

  /**
   * Validate Aadhar number
   * @param {string} value - Aadhar number
   * @returns {string|null} - Error message or null
   */
  aadhar: (value) => {
    if (!value) return null;
    if (!REGEX.AADHAR.test(value)) {
      return 'Please enter a valid 12-digit Aadhar number';
    }
    return null;
  },

  /**
   * Validate GST number
   * @param {string} value - GST number
   * @returns {string|null} - Error message or null
   */
  gst: (value) => {
    if (!value) return null;
    if (!REGEX.GST.test(value.toUpperCase())) {
      return 'Please enter a valid GST number';
    }
    return null;
  },

  /**
   * Validate pincode
   * @param {string} value - Pincode
   * @returns {string|null} - Error message or null
   */
  pincode: (value) => {
    if (!value) return null;
    if (!REGEX.PINCODE.test(value)) {
      return 'Please enter a valid 6-digit pincode';
    }
    return null;
  },

  /**
   * Validate username
   * @param {string} value - Username
   * @returns {string|null} - Error message or null
   */
  username: (value) => {
    if (!value) return null;
    if (!REGEX.USERNAME.test(value)) {
      return 'Username must be 3-20 characters and can contain letters, numbers, and underscores';
    }
    return null;
  },

  /**
   * Validate that value is a number
   * @param {any} value - Value to validate
   * @returns {string|null} - Error message or null
   */
  isNumber: (value) => {
    if (value === null || value === undefined || value === '') return null;
    if (isNaN(Number(value))) {
      return 'Must be a valid number';
    }
    return null;
  },

  /**
   * Validate that value is an integer
   * @param {any} value - Value to validate
   * @returns {string|null} - Error message or null
   */
  isInteger: (value) => {
    if (value === null || value === undefined || value === '') return null;
    if (!Number.isInteger(Number(value))) {
      return 'Must be an integer';
    }
    return null;
  },

  /**
   * Validate file type
   * @param {Array} allowedTypes - Array of allowed MIME types
   * @returns {Function} - Validation function
   */
  fileType: (allowedTypes) => (file) => {
    if (!file) return null;
    if (!allowedTypes.includes(file.type)) {
      return `File type must be one of: ${allowedTypes.join(', ')}`;
    }
    return null;
  },

  /**
   * Validate file size
   * @param {number} maxSizeMB - Maximum file size in MB
   * @returns {Function} - Validation function
   */
  fileSize: (maxSizeMB) => (file) => {
    if (!file) return null;
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return `File size must be less than ${maxSizeMB}MB`;
    }
    return null;
  },

  /**
   * Validate that value matches a pattern
   * @param {RegExp} pattern - Regular expression pattern
   * @param {string} message - Error message
   * @returns {Function} - Validation function
   */
  pattern: (pattern, message) => (value) => {
    if (!value) return null;
    if (!pattern.test(value)) {
      return message || 'Invalid format';
    }
    return null;
  },

  /**
   * Validate that value is not a duplicate in an array
   * @param {Array} array - Array to check against
   * @param {string} key - Key to check (for objects)
   * @returns {Function} - Validation function
   */
  unique: (array, key = null) => (value) => {
    if (!value) return null;
    const exists = array.some(item => {
      if (key) {
        return item[key] === value;
      }
      return item === value;
    });
    if (exists) {
      return 'This value already exists';
    }
    return null;
  },

  /**
   * Compose multiple validators
   * @param {Array} validators - Array of validator functions
   * @returns {Function} - Composed validator
   */
  compose: (...validators) => (value) => {
    for (const validator of validators) {
      const error = validator(value);
      if (error) return error;
    }
    return null;
  },
};

// Form validation helper
export const validateForm = (formData, validationRules) => {
  const errors = {};
  
  Object.keys(validationRules).forEach(field => {
    const rules = validationRules[field];
    const value = formData[field];
    
    if (Array.isArray(rules)) {
      for (const rule of rules) {
        const error = rule(value);
        if (error) {
          errors[field] = error;
          break;
        }
      }
    } else if (typeof rules === 'function') {
      const error = rules(value);
      if (error) {
        errors[field] = error;
      }
    }
  });
  
  return errors;
};

// Check if form is valid (no errors)
export const isFormValid = (errors) => {
  return Object.keys(errors).length === 0;
};

// Example validation schemas for common forms
export const validationSchemas = {
  studentRegistration: {
    student_name: validators.compose(
      validators.required,
      validators.minLength(2),
      validators.maxLength(255),
      validators.alphabets
    ),
    email_id: validators.compose(
      validators.required,
      validators.email
    ),
    mobile_number: validators.compose(
      validators.required,
      validators.mobile
    ),
    password: validators.compose(
      validators.required,
      validators.password
    ),
    confirm_password: (value, formData) => 
      validators.confirmPassword(formData?.password, value)
  },

  login: {
    username: validators.required,
    password: validators.required,
  },

  changePassword: {
    old_password: validators.required,
    new_password: validators.compose(
      validators.required,
      validators.password
    ),
    confirm_password: (value, formData) => 
      validators.confirmPassword(formData?.new_password, value)
  },

  profile: {
    user_name: validators.compose(
      validators.required,
      validators.minLength(2),
      validators.maxLength(255)
    ),
    email_id: validators.compose(
      validators.required,
      validators.email
    ),
    mobile_number: validators.mobile,
  },
};

// Utility function to sanitize input
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/[&]/g, '&amp;')
    .replace(/["]/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

// Utility function to format validation errors
export const formatValidationErrors = (errors) => {
  const formatted = {};
  Object.keys(errors).forEach(field => {
    formatted[field] = Array.isArray(errors[field]) 
      ? errors[field][0] 
      : errors[field];
  });
  return formatted;
};

export default validators;