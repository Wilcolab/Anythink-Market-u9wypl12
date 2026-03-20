function toCamelCase(str) {
    return str.replace(/_([a-z])/g, (match, letter) => letter.toUpperCase());
}

// Example usage:
console.log(toCamelCase("hello_world")); // Output: "helloWorld"
console.log(toCamelCase("foo_bar_baz")); // Output: "fooBarBaz"