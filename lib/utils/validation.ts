// Validation utility functions

/**
 * Validate email address
 */
export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate Indian phone number
 */
export const isValidPhone = (phone: string): boolean => {
    // Remove spaces, dashes, and brackets
    const cleaned = phone.replace(/[\s\-\(\)]/g, '');

    // Check for 10 digit number or +91 followed by 10 digits
    const phoneRegex = /^(\+91)?[6-9]\d{9}$/;
    return phoneRegex.test(cleaned);
};

/**
 * Format phone number to standard format
 */
export const formatPhone = (phone: string): string => {
    const cleaned = phone.replace(/[\s\-\(\)]/g, '');

    if (cleaned.startsWith('+91')) {
        return cleaned;
    }

    if (cleaned.length === 10) {
        return `+91${cleaned}`;
    }

    return cleaned;
};

/**
 * Validate UPI ID
 */
export const isValidUPI = (upiId: string): boolean => {
    // UPI format: username@provider
    const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
    return upiRegex.test(upiId);
};

/**
 * Validate name (at least 2 characters, letters, spaces, and hyphens)
 */
export const isValidName = (name: string): boolean => {
    if (name.length < 2) return false;
    const nameRegex = /^[a-zA-Z\s\-]+$/;
    return nameRegex.test(name);
};

/**
 * Validate PIN code (6 digits)
 */
export const isValidPinCode = (pinCode: string): boolean => {
    const pinRegex = /^[1-9][0-9]{5}$/;
    return pinRegex.test(pinCode);
};

/**
 * Sanitize input string
 */
export const sanitizeInput = (input: string): string => {
    return input.trim().replace(/[<>]/g, '');
};

/**
 * Validate required field
 */
export const isRequired = (value: any): boolean => {
    if (typeof value === 'string') {
        return value.trim().length > 0;
    }
    return value !== null && value !== undefined;
};

/**
 * Validate minimum length
 */
export const minLength = (value: string, length: number): boolean => {
    return value.length >= length;
};

/**
 * Validate maximum length
 */
export const maxLength = (value: string, length: number): boolean => {
    return value.length <= length;
};

/**
 * Validate number range
 */
export const inRange = (value: number, min: number, max: number): boolean => {
    return value >= min && value <= max;
};

/**
 * Comprehensive form validation
 */
export interface ValidationResult {
    isValid: boolean;
    errors: Record<string, string>;
}

export const validateCheckoutForm = (data: {
    name: string;
    email: string;
    phone: string;
    address?: string;
    pinCode?: string;
}): ValidationResult => {
    const errors: Record<string, string> = {};

    if (!isRequired(data.name)) {
        errors.name = 'Name is required';
    } else if (!isValidName(data.name)) {
        errors.name = 'Please enter a valid name';
    }

    if (!isRequired(data.email)) {
        errors.email = 'Email is required';
    } else if (!isValidEmail(data.email)) {
        errors.email = 'Please enter a valid email address';
    }

    if (!isRequired(data.phone)) {
        errors.phone = 'Phone number is required';
    } else if (!isValidPhone(data.phone)) {
        errors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (data.pinCode && !isValidPinCode(data.pinCode)) {
        errors.pinCode = 'Please enter a valid 6-digit PIN code';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};
