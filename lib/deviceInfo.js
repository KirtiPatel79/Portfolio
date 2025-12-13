/**
 * Sanitize string to prevent injection attacks
 */
function sanitize(str, maxLength = 500) {
  if (!str || typeof str !== 'string') return '';

  return str
    .trim()
    .substring(0, maxLength)
    .replace(/[<>]/g, '') // Remove < and > to prevent HTML injection
    .replace(/[\x00-\x1F\x7F]/g, ''); // Remove control characters
}

export function getDeviceInfo(request) {
  const userAgent = request.headers.get('user-agent') || ''
  const acceptLanguage = request.headers.get('accept-language') || ''

  // Sanitize user agent
  const sanitizedUA = sanitize(userAgent, 500)

  // Parse user agent for basic device info
  const isMobile = /Mobile|Android|iPhone|iPad/i.test(sanitizedUA)
  const isTablet = /iPad|Tablet/i.test(sanitizedUA)
  const isDesktop = !isMobile && !isTablet

  // Browser detection
  let browser = 'Unknown'
  if (sanitizedUA.includes('Chrome')) browser = 'Chrome'
  else if (sanitizedUA.includes('Firefox')) browser = 'Firefox'
  else if (sanitizedUA.includes('Safari')) browser = 'Safari'
  else if (sanitizedUA.includes('Edge')) browser = 'Edge'

  // OS detection
  let os = 'Unknown'
  if (sanitizedUA.includes('Windows')) os = 'Windows'
  else if (sanitizedUA.includes('Mac')) os = 'macOS'
  else if (sanitizedUA.includes('Linux')) os = 'Linux'
  else if (sanitizedUA.includes('Android')) os = 'Android'
  else if (sanitizedUA.includes('iPhone') || sanitizedUA.includes('iPad')) os = 'iOS'

  return {
    userAgent: sanitizedUA,
    browser,
    os,
    deviceType: isMobile ? 'Mobile' : isTablet ? 'Tablet' : 'Desktop',
    language: sanitize(acceptLanguage.split(',')[0], 50),
    timestamp: new Date().toISOString()
  }
}


/**
 * Validate if a string is a valid IPv4 address
 */
function isValidIPv4(ip) {
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (!ipv4Regex.test(ip)) return false;

  const parts = ip.split('.');
  return parts.every(part => {
    const num = parseInt(part, 10);
    return num >= 0 && num <= 255;
  });
}

/**
 * Securely extract client IP address
 * Validates IP format to prevent header injection/spoofing
 */
export function getClientIP(request) {
  // Try different headers for IP address (in order of preference)
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const cfConnectingIp = request.headers.get('cf-connecting-ip'); // Cloudflare

  // Handle X-Forwarded-For (may contain multiple IPs)
  if (forwarded) {
    const ips = forwarded.split(',').map(ip => ip.trim());
    // Take the first IP and validate it
    const firstIp = ips[0];
    if (isValidIPv4(firstIp)) {
      return firstIp;
    }
  }

  // Validate X-Real-IP
  if (realIp && isValidIPv4(realIp)) {
    return realIp;
  }

  // Validate CF-Connecting-IP (Cloudflare)
  if (cfConnectingIp && isValidIPv4(cfConnectingIp)) {
    return cfConnectingIp;
  }

  // Fallback (might not work in production)
  const fallbackIp = request.ip || 'Unknown';
  if (fallbackIp !== 'Unknown' && isValidIPv4(fallbackIp)) {
    return fallbackIp;
  }

  return 'Unknown';
}
