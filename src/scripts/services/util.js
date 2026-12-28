/** Class for utility functions */
export default class Util {
  /**
   * Extend an array just like JQuery's extend.
   * @returns {object} Merged objects.
   */
  static extend() {
    for (let i = 1; i < arguments.length; i++) {
      for (let key in arguments[i]) {
        if (Object.prototype.hasOwnProperty.call(arguments[i], key)) {
          if (
            typeof arguments[0][key] === 'object' &&
            typeof arguments[i][key] === 'object'
          ) {
            this.extend(arguments[0][key], arguments[i][key]);
          }
          else {
            arguments[0][key] = arguments[i][key];
          }
        }
      }
    }
    return arguments[0];
  }

  /**
   * Map a value from one range to another.
   * @param {number} value Value to me remapped.
   * @param {number} lo1 Lower boundary of first range.
   * @param {number} hi1 Upper boundary of first range.
   * @param {number} lo2 Lower boundary of second range.
   * @param {number} hi2 Upper boundary of second range.
   * @returns {number} Remapped value.
   */
  static project(value, lo1, hi1, lo2, hi2) {
    return lo2 + (hi2 - lo2) * (value - lo1) / (hi1 - lo1);
  }

  /**
   * Detect whether user is running iOS.
   * @returns {boolean} True, if user is running iOS.
   */
  static isIOS() {
    return (
      ['iPad Simulator', 'iPhone Simulator', 'iPod Simulator', 'iPad', 'iPhone', 'iPod'].includes(navigator.platform) ||
      (navigator.userAgent.includes('Mac') && 'ontouchend' in document)
    );
  }

  /**
   * Decode HTML entities and strip HTML tags until none are left, so the result is safe as text and as HTML.
   * @param {string} input Text, may contain HTML and HTML entities.
   * @returns {string} Plain text.
   */
  static toPlainText(input) {
    if (typeof input !== 'string') {
      return '';
    }

    // Template content is inert, so no scripts or event handlers will run while parsing
    const template = document.createElement('template');

    let text = input;
    let previousText;
    do {
      previousText = text;
      template.innerHTML = previousText;
      text = template.content.textContent;
    } while (text !== previousText);

    return text;
  }
}
