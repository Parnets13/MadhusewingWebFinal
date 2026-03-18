/**
 * Google Maps Error Handling Utilities
 * 
 * This module provides error categorization, logging, and user-friendly
 * error messages for Google Maps integration issues.
 */

/**
 * Error types for Google Maps integration
 */
export const MAP_ERROR_TYPES = {
  API_KEY: 'api_key',
  NETWORK: 'network', 
  QUOTA: 'quota',
  LOADING: 'loading',
  UNKNOWN: 'unknown'
};

/**
 * Error severity levels
 */
export const ERROR_SEVERITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
};

/**
 * Maps error class for structured error handling
 */
export class MapError extends Error {
  constructor(type, message, originalError = null, recoverable = true) {
    super(message);
    this.name = 'MapError';
    this.type = type;
    this.originalError = originalError;
    this.recoverable = recoverable;
    this.timestamp = new Date();
    this.severity = this.determineSeverity(type);
  }

  /**
   * Determines error severity based on type
   * @param {string} type - Error type
   * @returns {string} - Severity level
   */
  determineSeverity(type) {
    switch (type) {
      case MAP_ERROR_TYPES.API_KEY:
        return ERROR_SEVERITY.HIGH;
      case MAP_ERROR_TYPES.QUOTA:
        return ERROR_SEVERITY.CRITICAL;
      case MAP_ERROR_TYPES.NETWORK:
        return ERROR_SEVERITY.MEDIUM;
      case MAP_ERROR_TYPES.LOADING:
        return ERROR_SEVERITY.LOW;
      default:
        return ERROR_SEVERITY.MEDIUM;
    }
  }

  /**
   * Converts error to JSON for logging
   * @returns {Object} - Serializable error object
   */
  toJSON() {
    return {
      name: this.name,
      type: this.type,
      message: this.message,
      severity: this.severity,
      recoverable: this.recoverable,
      timestamp: this.timestamp.toISOString(),
      originalError: this.originalError ? {
        name: this.originalError.name,
        message: this.originalError.message
      } : null
    };
  }
}

/**
 * Error handler class for managing map-related errors
 */
export class MapErrorHandler {
  constructor() {
    this.errorLog = [];
    this.maxLogSize = 50; // Keep last 50 errors
  }

  /**
   * Creates a structured map error
   * @param {string} type - Error type from MAP_ERROR_TYPES
   * @param {string} message - Error message
   * @param {Error} originalError - Original error object
   * @param {boolean} recoverable - Whether error is recoverable
   * @returns {MapError} - Structured map error
   */
  createError(type, message, originalError = null, recoverable = true) {
    return new MapError(type, message, originalError, recoverable);
  }

  /**
   * Logs an error and adds it to the error log
   * @param {MapError|Error} error - Error to log
   * @param {Object} context - Additional context information
   */
  logError(error, context = {}) {
    const errorEntry = {
      error: error instanceof MapError ? error.toJSON() : {
        name: error.name,
        message: error.message,
        type: MAP_ERROR_TYPES.UNKNOWN,
        severity: ERROR_SEVERITY.MEDIUM,
        timestamp: new Date().toISOString()
      },
      context,
      id: this.generateErrorId()
    };

    // Add to error log
    this.errorLog.unshift(errorEntry);
    
    // Trim log if it exceeds max size
    if (this.errorLog.length > this.maxLogSize) {
      this.errorLog = this.errorLog.slice(0, this.maxLogSize);
    }

    // Console logging based on severity
    const logLevel = this.getLogLevel(errorEntry.error.severity);
    console[logLevel]('[Maps Error]', errorEntry.error.message, {
      type: errorEntry.error.type,
      context: context,
      errorId: errorEntry.id
    });
  }

  /**
   * Gets appropriate console log level for error severity
   * @param {string} severity - Error severity
   * @returns {string} - Console method name
   */
  getLogLevel(severity) {
    switch (severity) {
      case ERROR_SEVERITY.CRITICAL:
      case ERROR_SEVERITY.HIGH:
        return 'error';
      case ERROR_SEVERITY.MEDIUM:
        return 'warn';
      case ERROR_SEVERITY.LOW:
      default:
        return 'log';
    }
  }

  /**
   * Generates unique error ID
   * @returns {string} - Unique error identifier
   */
  generateErrorId() {
    return `map_error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Gets user-friendly error message based on error type
   * @param {string} type - Error type
   * @param {Object} context - Additional context
   * @returns {string} - User-friendly error message
   */
  getUserFriendlyMessage(type, context = {}) {
    switch (type) {
      case MAP_ERROR_TYPES.API_KEY:
        return 'Map display is unavailable due to configuration issues. Location information is shown below.';
      
      case MAP_ERROR_TYPES.QUOTA:
        return 'Map service quota exceeded. Please try again later or contact support.';
      
      case MAP_ERROR_TYPES.NETWORK:
        return 'Unable to load map due to network issues. Please check your connection.';
      
      case MAP_ERROR_TYPES.LOADING:
        return 'Map is taking longer than expected to load. Location details are available below.';
      
      default:
        return 'Map display is temporarily unavailable. Location information is shown below.';
    }
  }

  /**
   * Gets recovery suggestions based on error type
   * @param {string} type - Error type
   * @returns {Array} - Array of recovery suggestion strings
   */
  getRecoverySuggestions(type) {
    switch (type) {
      case MAP_ERROR_TYPES.API_KEY:
        return [
          'Contact your system administrator to configure the Google Maps API key',
          'Use the "View on Google Maps" link to see the location externally'
        ];
      
      case MAP_ERROR_TYPES.QUOTA:
        return [
          'Try again in a few minutes',
          'Contact support if the issue persists',
          'Use the external map link as an alternative'
        ];
      
      case MAP_ERROR_TYPES.NETWORK:
        return [
          'Check your internet connection',
          'Refresh the page to try again',
          'Use the external map link if available'
        ];
      
      case MAP_ERROR_TYPES.LOADING:
        return [
          'Wait a moment for the map to load',
          'Refresh the page if the map doesn\'t appear',
          'Use the location details provided below'
        ];
      
      default:
        return [
          'Refresh the page to try again',
          'Use the external map link if available',
          'Contact support if the issue persists'
        ];
    }
  }

  /**
   * Gets recent errors from the log
   * @param {number} limit - Maximum number of errors to return
   * @returns {Array} - Array of recent error entries
   */
  getRecentErrors(limit = 10) {
    return this.errorLog.slice(0, limit);
  }

  /**
   * Clears the error log
   */
  clearErrorLog() {
    this.errorLog = [];
  }

  /**
   * Gets error statistics
   * @returns {Object} - Error statistics object
   */
  getErrorStats() {
    const stats = {
      total: this.errorLog.length,
      byType: {},
      bySeverity: {},
      recent: this.errorLog.slice(0, 5).map(entry => ({
        type: entry.error.type,
        message: entry.error.message,
        timestamp: entry.error.timestamp
      }))
    };

    // Count by type and severity
    this.errorLog.forEach(entry => {
      const type = entry.error.type;
      const severity = entry.error.severity;
      
      stats.byType[type] = (stats.byType[type] || 0) + 1;
      stats.bySeverity[severity] = (stats.bySeverity[severity] || 0) + 1;
    });

    return stats;
  }
}

// Create and export singleton instance
const mapErrorHandler = new MapErrorHandler();

export default mapErrorHandler;