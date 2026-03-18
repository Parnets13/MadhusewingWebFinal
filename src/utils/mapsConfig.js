/**
 * Google Maps Configuration and Validation Utilities
 * 
 * This module handles Google Maps API key configuration, validation,
 * and provides utilities for map-related functionality.
 */

/**
 * Configuration object for Google Maps integration
 */
class MapsConfiguration {
  constructor() {
    this.apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;
    this.debugEnabled = process.env.REACT_APP_MAPS_DEBUG === 'true';
    this.fallbackEnabled = process.env.REACT_APP_MAPS_FALLBACK_ENABLED !== 'false';
    this.lastValidated = null;
    this.validationResult = null;
  }

  /**
   * Validates Google Maps API key format
   * @param {string} key - The API key to validate
   * @returns {boolean} - True if the key format is valid
   */
  validateApiKeyFormat(key) {
    if (!key || typeof key !== 'string') {
      return false;
    }

    // Google Maps API keys typically start with 'AIza' and are 39 characters long
    // But we'll be more flexible to accommodate different key formats
    const apiKeyPattern = /^[A-Za-z0-9_-]{20,}$/;
    return apiKeyPattern.test(key.trim());
  }

  /**
   * Checks if API key is configured and valid
   * @returns {boolean} - True if API key is configured and format is valid
   */
  isApiKeyConfigured() {
    if (!this.apiKey) {
      this.log('No Google Maps API key configured');
      return false;
    }

    const isValid = this.validateApiKeyFormat(this.apiKey);
    if (!isValid) {
      this.log('Google Maps API key format is invalid');
      return false;
    }

    this.log('Google Maps API key is configured and format is valid');
    return true;
  }

  /**
   * Gets the current API key
   * @returns {string|null} - The API key or null if not configured
   */
  getApiKey() {
    return this.apiKey || null;
  }

  /**
   * Generates Google Maps Embed URL for given coordinates
   * @param {number} latitude - Latitude coordinate
   * @param {number} longitude - Longitude coordinate
   * @param {number} zoom - Zoom level (default: 15)
   * @returns {string|null} - The embed URL or null if no API key
   */
  getEmbedUrl(latitude, longitude, zoom = 15) {
    if (!this.isApiKeyConfigured()) {
      return null;
    }

    const baseUrl = 'https://www.google.com/maps/embed/v1/place';
    const params = new URLSearchParams({
      key: this.apiKey,
      q: `${latitude},${longitude}`,
      zoom: zoom.toString()
    });

    return `${baseUrl}?${params.toString()}`;
  }

  /**
   * Generates external Google Maps URL for fallback links
   * @param {number} latitude - Latitude coordinate
   * @param {number} longitude - Longitude coordinate
   * @param {number} zoom - Zoom level (default: 15)
   * @returns {string} - The external Google Maps URL
   */
  getExternalMapUrl(latitude, longitude, zoom = 15) {
    const params = new URLSearchParams({
      q: `${latitude},${longitude}`,
      z: zoom.toString()
    });

    return `https://www.google.com/maps?${params.toString()}`;
  }

  /**
   * Checks if fallback mode is enabled
   * @returns {boolean} - True if fallback is enabled
   */
  isFallbackEnabled() {
    return this.fallbackEnabled;
  }

  /**
   * Logs configuration status for debugging
   */
  logConfigurationStatus() {
    const status = {
      hasApiKey: !!this.apiKey,
      apiKeyValid: this.isApiKeyConfigured(),
      debugEnabled: this.debugEnabled,
      fallbackEnabled: this.fallbackEnabled,
      lastValidated: this.lastValidated
    };

    this.log('Maps Configuration Status:', status);
    return status;
  }

  /**
   * Internal logging method
   * @param {string} message - Log message
   * @param {*} data - Optional data to log
   */
  log(message, data = null) {
    if (this.debugEnabled) {
      if (data) {
        console.log(`[MapsConfig] ${message}`, data);
      } else {
        console.log(`[MapsConfig] ${message}`);
      }
    }
  }

  /**
   * Validates the current configuration and caches the result
   * @returns {Object} - Validation result object
   */
  validateConfiguration() {
    const result = {
      isValid: false,
      hasApiKey: !!this.apiKey,
      apiKeyFormatValid: false,
      canUseEmbedMaps: false,
      canUseFallback: this.fallbackEnabled,
      errors: [],
      warnings: []
    };

    // Check if API key exists
    if (!this.apiKey) {
      result.errors.push('Google Maps API key is not configured');
    } else {
      result.hasApiKey = true;
      
      // Validate API key format
      if (this.validateApiKeyFormat(this.apiKey)) {
        result.apiKeyFormatValid = true;
        result.canUseEmbedMaps = true;
        result.isValid = true;
      } else {
        result.errors.push('Google Maps API key format is invalid');
      }
    }

    // Add warnings for missing configuration
    if (!result.hasApiKey && !result.canUseFallback) {
      result.warnings.push('No fallback enabled and no API key configured');
    }

    this.lastValidated = new Date();
    this.validationResult = result;
    
    this.log('Configuration validation completed', result);
    return result;
  }

  /**
   * Gets the cached validation result or performs new validation
   * @param {boolean} forceRevalidate - Force a new validation
   * @returns {Object} - Validation result object
   */
  getValidationResult(forceRevalidate = false) {
    if (!this.validationResult || forceRevalidate) {
      return this.validateConfiguration();
    }
    return this.validationResult;
  }
}

// Create and export singleton instance
const mapsConfig = new MapsConfiguration();

// Export both the class and the singleton instance
export { MapsConfiguration };
export default mapsConfig;