# API Testing Instructions

## Overview
Guidelines for testing REST APIs and API endpoints with proper assertions and error handling.

## Test Setup
- Use HTTP client libraries (axios, node-fetch, supertest)
- Configure base URLs and authentication
- Set up test fixtures for mock data
- Implement helper functions for common requests

## Best Practices
- Test all HTTP methods (GET, POST, PUT, DELETE, PATCH)
- Verify status codes and response headers
- Validate response body structure and content
- Test error scenarios and edge cases
- Use realistic test data
- Test authentication and authorization
- Verify response times and performance

## Request/Response Testing
- Validate JSON schema compliance
- Check required fields in responses
- Verify data types and formats
- Test pagination and filtering
- Validate error messages and codes
- Test request validation and constraints

## Test Organization
- Group tests by endpoint or feature
- Use descriptive test names
- Implement setup and teardown for data
- Create reusable test utilities
- Handle asynchronous operations properly

## Common Assertions
- Status code validation
- Header presence and values
- Response body structure
- Data integrity and consistency
- Error handling and messages
