# API Reference

All APIs are exported from the package root. Each module is also available as a subpath import, for example toolnest-kit/array.

## Array

- **chunk(items, size)**: Split an array into consecutive groups. Size must be a positive integer.
- **unique(items)**: Return the first occurrence of each distinct value.
- **compact(items)**: Remove falsy values from an array.
- **groupBy(items, getKey)**: Group items into an object by a key returned from the callback.

## Async

- **sleep(delayMs, signal?)**: Wait for a duration. Supports AbortSignal.
- **retry(operation, options?)**: Retry an operation. Options: attempts (default 3), delayMs (default 200), factor (default 2), signal, and shouldRetry.
- **withTimeout(promise, timeoutMs, message?)**: Reject when a promise does not settle before the timeout. It does not cancel the underlying operation.

## Date

- **formatDate(value, options?, locale?)**: Format a Date, date string, or timestamp with Intl.DateTimeFormat.
- **relativeTime(value, now?, locale?)**: Format a value relative to another date (defaults to the current time).
- **addDays(value, days)**: Return a new Date shifted by a number of days.
- **startOfDay(value)** and **endOfDay(value)**: Return local-time day boundaries.

## Number

- **clamp(value, min, max)**: Bound a number between min and max.
- **round(value, decimalPlaces?)**: Round to a selected number of decimal places.
- **formatNumber(value, options?, locale?)**: Format with Intl.NumberFormat.
- **formatBytes(bytes, decimals?)**: Format byte counts using 1024-based units.

## Object

- **isPlainObject(value)**: Check whether a value has Object.prototype or null as its prototype.
- **pick(object, keys)**: Create an object containing selected own properties.
- **omit(object, keys)**: Create an object without selected own properties.
- **get(object, path, fallback?)**: Safely read a nested property with dot or numeric-bracket notation.
- **deepMerge(target, ...sources)**: Merge plain objects recursively. Arrays are replaced, not merged. Prototype-related keys are ignored.

## String

- **slugify(value, separator?)**: Normalize text into a lowercase URL-friendly slug.
- **camelCase(value)** and **kebabCase(value)**: Convert text into common identifier formats.
- **truncate(value, length, suffix?)**: Truncate text while respecting the requested maximum length.
- **stripHtml(value)**: Extract readable text from simple HTML fragments. This is not an HTML sanitizer.

## Validation

- **isEmail(value)**: Basic email shape check; not proof that an address exists.
- **isUrl(value)**: Accept absolute HTTP and HTTPS URLs.
- **isUUID(value)**: Check a UUID string.
- **isEmpty(value)**: Check common empty values, collections, and objects.
- **isString(value)**, **isNumber(value)**, **isBoolean(value)**: Type guards.

## URL

- **buildUrl(base, query?)**: Create a URL and append query parameters.
- **isExternalUrl(value, base)**: Compare the resolved URL origin with a base origin.

## UUID

- **uuid()**: Generate a cryptographically secure UUID v4 using the platform crypto API. Throws if secure random UUID generation is unavailable.

## Result

- **ok(value)** and **err(error)**: Create success and failure values.
- **isOk(result)** and **isErr(result)**: Narrow a Result value.
- **unwrap(result)**: Return success value or throw the stored error.
- **mapResult(result, mapper)**: Transform a success value while preserving an error.
