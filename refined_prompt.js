/**
 * Converts a string into camelCase.
 *
 * Words are detected by splitting on spaces, hyphens (`-`), and underscores (`_`).
 * Multiple separators in a row are treated as a single separator.
 *
 * @param {string} input - The source string to transform.
 * @returns {string} The transformed camelCase string.
 * @throws {Error} Throws when `input` is not a string.
 * @throws {Error} Throws when `input` is empty or contains only whitespace.
 * @throws {Error} Throws when no valid word segments are found after splitting.
 *
 * @example
 * toCamelCase('hello world');
 * // Returns: 'helloWorld'
 *
 * @example
 * toCamelCase('hello-world_test');
 * // Returns: 'helloWorldTest'
 */
function toCamelCase(input) {
    // Error handling for non-string inputs
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }

    // Error handling for empty string
    if (input.trim() === '') {
        throw new Error('Input cannot be an empty string');
    }

    // Define word separators
    const separators = /[\s\-_]+/;

    // Split by separators and filter out empty parts
    const words = input.split(separators).filter(word => word.length > 0);

    if (words.length === 0) {
        throw new Error('Input must contain at least one letter');
    }

    // Convert to camelCase
    return words
        .map((word, index) => {
            if (index === 0) {
                // First word: lowercase
                return word.toLowerCase();
            }
            // Subsequent words: capitalize first letter, lowercase the rest
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join('');
}

/**
 * Converts a string into dot.case.
 *
 * Words are detected by splitting on spaces, hyphens (`-`), and underscores (`_`).
 * All output segments are lowercased and joined by dots (`.`).
 * Multiple separators in a row are treated as a single separator.
 *
 * @param {string} input - The source string to transform.
 * @returns {string} The transformed dot.case string.
 * @throws {Error} Throws when `input` is not a string.
 * @throws {Error} Throws when `input` is empty or contains only whitespace.
 * @throws {Error} Throws when no valid word segments are found after splitting.
 *
 * @example
 * toDotCase('hello world');
 * // Returns: 'hello.world'
 *
 * @example
 * toDotCase('hello-world_test');
 * // Returns: 'hello.world.test'
 */
function toDotCase(input) {
    // Error handling for non-string inputs
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }

    // Error handling for empty string
    if (input.trim() === '') {
        throw new Error('Input cannot be an empty string');
    }

    // Define word separators
    const separators = /[\s\-_]+/;

    // Split by separators and filter out empty parts
    const words = input.split(separators).filter(word => word.length > 0);

    if (words.length === 0) {
        throw new Error('Input must contain at least one letter');
    }

    // Convert to dot.case
    return words
        .map((word) => word.toLowerCase())
        .join('.');
}

// Example usage:
console.log(toCamelCase('hello world'));           // helloWorld
console.log(toCamelCase('hello-world'));           // helloWorld
console.log(toCamelCase('hello_world'));           // helloWorld
console.log(toCamelCase('hello world-test_case')); // helloWorldTestCase

console.log(toDotCase('hello world'));           // hello.world
console.log(toDotCase('hello-world'));           // hello.world
console.log(toDotCase('hello_world'));           // hello.world
console.log(toDotCase('hello world-test_case')); // hello.world.test.case

// Error handling examples:
try {
    toCamelCase('');
} catch (error) {
    console.error(error.message); // Input cannot be an empty string
}

try {
    toCamelCase(123);
} catch (error) {
    console.error(error.message); // Input must be a string
}

