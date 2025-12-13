/**
 * Security validation utilities for API routes
 * Protects against XSS, injection attacks, and malicious inputs
 */

/**
 * Sanitize string input to prevent XSS and injection attacks
 */
export function sanitizeString(input: string, maxLength: number = 1000): string {
  if (typeof input !== 'string') {
    return '';
  }

  // Trim and limit length
  let sanitized = input.trim().substring(0, maxLength);

  // Remove or escape potentially dangerous characters
  sanitized = sanitized
    .replace(/[<>]/g, '') // Remove < and > to prevent HTML injection
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+\s*=/gi, '') // Remove event handlers like onclick=
    .replace(/[\x00-\x1F\x7F]/g, ''); // Remove control characters

  return sanitized;
}

/**
 * Validate and sanitize email address
 */
export function validateEmail(email: string): { valid: boolean; sanitized: string } {
  const sanitized = sanitizeString(email, 254); // Max email length per RFC

  // Basic email regex validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const valid = emailRegex.test(sanitized);

  return { valid, sanitized };
}

/**
 * Validate IP address format
 * Supports IPv4 and IPv6
 */
export function isValidIP(ip: string): boolean {
  if (!ip || typeof ip !== 'string') return false;

  // IPv4 validation
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (ipv4Regex.test(ip)) {
    const parts = ip.split('.');
    return parts.every(part => {
      const num = parseInt(part, 10);
      return num >= 0 && num <= 255;
    });
  }

  // IPv6 validation (simplified)
  const ipv6Regex = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;
  return ipv6Regex.test(ip);
}

/**
 * Sanitize and validate user agent string
 */
export function sanitizeUserAgent(userAgent: string): string {
  if (!userAgent || typeof userAgent !== 'string') {
    return 'Unknown';
  }

  // Limit length and remove dangerous characters
  return sanitizeString(userAgent, 500);
}

/**
 * Validate analytics event type
 */
export function validateEventType(eventType: string): boolean {
  const validTypes = ['button_click', 'certification_verify', 'certification_view', 'custom'];
  return validTypes.includes(eventType);
}

/**
 * Validate and sanitize contact form data
 */
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export function validateContactForm(data: any): {
  valid: boolean;
  errors: string[];
  sanitized?: ContactFormData;
} {
  const errors: string[] = [];

  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['Invalid form data'] };
  }

  // Validate name
  const name = sanitizeString(data.name || '', 100);
  if (!name || name.length < 2) {
    errors.push('Name must be at least 2 characters');
  }

  // Validate email
  const emailValidation = validateEmail(data.email || '');
  if (!emailValidation.valid) {
    errors.push('Invalid email address');
  }

  // Validate message
  const message = sanitizeString(data.message || '', 5000);
  if (!message || message.length < 10) {
    errors.push('Message must be at least 10 characters');
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    sanitized: {
      name,
      email: emailValidation.sanitized,
      message,
    },
  };
}

/**
 * Validate analytics payload
 */
export interface AnalyticsPayload {
  eventType: 'button_click' | 'certification_verify' | 'certification_view' | 'custom';
  buttonName?: string;
  certificationTitle?: string;
  certificationIssuer?: string;
  page?: string;
  timestamp: string;
  userAgent: string;
  referrer: string;
  currentPage: string;
}

export function validateAnalyticsPayload(data: any): {
  valid: boolean;
  errors: string[];
  sanitized?: AnalyticsPayload;
} {
  const errors: string[] = [];

  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['Invalid analytics data'] };
  }

  // Validate event type
  if (!validateEventType(data.eventType)) {
    errors.push('Invalid event type');
  }

  // Validate timestamp
  const timestamp = data.timestamp;
  if (!timestamp || isNaN(Date.parse(timestamp))) {
    errors.push('Invalid timestamp');
  }

  // Sanitize optional fields
  const sanitized: AnalyticsPayload = {
    eventType: data.eventType,
    timestamp,
    userAgent: sanitizeUserAgent(data.userAgent || ''),
    referrer: sanitizeString(data.referrer || '', 500),
    currentPage: sanitizeString(data.currentPage || '', 500),
  };

  if (data.buttonName) {
    sanitized.buttonName = sanitizeString(data.buttonName, 100);
  }
  if (data.certificationTitle) {
    sanitized.certificationTitle = sanitizeString(data.certificationTitle, 200);
  }
  if (data.certificationIssuer) {
    sanitized.certificationIssuer = sanitizeString(data.certificationIssuer, 200);
  }
  if (data.page) {
    sanitized.page = sanitizeString(data.page, 500);
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    sanitized,
  };
}

/**
 * Check payload size to prevent DOS attacks
 */
export function validatePayloadSize(payload: any, maxSizeKB: number = 100): boolean {
  const size = JSON.stringify(payload).length / 1024;
  return size <= maxSizeKB;
}
