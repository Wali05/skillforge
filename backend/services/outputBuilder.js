const JSZip = require('jszip');

/**
 * OutputBuilder - Generates Bob skill files with actionable instructions
 */
class OutputBuilder {
  constructor() {
    this.timestamp = new Date().toISOString();
  }

  /**
   * Generate API Endpoint Generator skill
   */
  generateApiEndpointSkill(analysis) {
    const { repoInfo, frameworks, endpointPatterns, modelPatterns, stylePatterns } = analysis;
    const primaryFramework = frameworks[0] || 'generic';
    
    let content = `# API Endpoint Generator - ${repoInfo.name}\n\n`;
    content += `## Purpose\n`;
    content += `Generate new API endpoints following the exact patterns used in ${repoInfo.name}. `;
    content += `This skill teaches Bob how to create endpoints that match the project's architecture, naming conventions, and code style.\n\n`;
    
    content += `## When to Use This Skill\n`;
    content += `- Creating new REST API endpoints\n`;
    content += `- Adding CRUD operations for new resources\n`;
    content += `- Extending existing API routes\n`;
    content += `- Maintaining consistency with existing endpoints\n\n`;
    
    content += `## Framework Context\n`;
    content += `**Primary Framework**: ${primaryFramework}\n`;
    if (frameworks.length > 1) {
      content += `**Additional Frameworks**: ${frameworks.slice(1).join(', ')}\n`;
    }
    content += `**Language**: ${analysis.languages.join(', ')}\n\n`;
    
    content += `## Endpoint Patterns from ${repoInfo.name}\n\n`;
    
    if (endpointPatterns.length > 0) {
      // Group by method
      const byMethod = {};
      endpointPatterns.forEach(ep => {
        if (!byMethod[ep.method]) byMethod[ep.method] = [];
        byMethod[ep.method].push(ep);
      });
      
      for (const [method, endpoints] of Object.entries(byMethod)) {
        content += `### ${method} Endpoints\n\n`;
        const examples = endpoints.slice(0, 3);
        
        examples.forEach((ep, idx) => {
          content += `#### Example ${idx + 1}: ${ep.path}\n`;
          content += `**File**: \`${ep.file}\`\n`;
          if (ep.functionName) {
            content += `**Function**: \`${ep.functionName}\`\n`;
          }
          content += `\n\`\`\`${analysis.languages[0]?.toLowerCase() || 'python'}\n`;
          content += ep.snippet;
          content += `\n\`\`\`\n\n`;
        });
      }
    }
    
    content += `## Instructions for Bob\n\n`;
    content += `When creating a new API endpoint in this project:\n\n`;
    
    content += `### 1. File Location\n`;
    const routeFiles = endpointPatterns.map(ep => ep.file.split('/').slice(0, -1).join('/')).filter((v, i, a) => a.indexOf(v) === i);
    if (routeFiles.length > 0) {
      content += `Place new endpoints in: \`${routeFiles[0]}/\`\n`;
      content += `Follow the existing file naming pattern observed in this directory.\n\n`;
    }
    
    content += `### 2. Code Structure\n`;
    if (primaryFramework === 'fastapi') {
      content += `- Use \`@router.{method}()\` decorator pattern\n`;
      content += `- Define async functions with proper type hints\n`;
      if (endpointPatterns.some(ep => ep.parameters?.includes('Depends'))) {
        content += `- Use dependency injection with \`Depends()\` for common parameters\n`;
      }
      content += `- Return appropriate response models\n`;
    } else if (primaryFramework === 'express') {
      content += `- Use \`router.{method}()\` pattern\n`;
      content += `- Define route handlers with (req, res) or (req, res, next)\n`;
      content += `- Use async/await for asynchronous operations\n`;
      content += `- Send responses with appropriate status codes\n`;
    } else if (primaryFramework === 'grpc' || primaryFramework.includes('grpc')) {
      content += `- Implement server methods on the Server struct\n`;
      content += `- Use context.Context as first parameter\n`;
      content += `- Return error as last parameter\n`;
      content += `- Use status.Error() for gRPC errors\n`;
    } else if (primaryFramework === 'django' || primaryFramework.includes('django')) {
      content += `- Use class-based views inheriting APIView\n`;
      content += `- Define get/post methods for HTTP operations\n`;
      content += `- Use Response() from rest_framework\n`;
      content += `- Apply decorators for authentication and permissions\n`;
    } else if (primaryFramework === 'socketio' || primaryFramework.includes('socket')) {
      content += `- Use socket.on() for event handlers\n`;
      content += `- Emit with socket.emit() for single client responses\n`;
      content += `- Use io.emit() for broadcast to all clients\n`;
      content += `- Handle connection and disconnection events\n`;
    } else if (endpointPatterns.length > 0) {
      content += `Follow the patterns shown in the endpoint examples above:\n`;
      endpointPatterns.slice(0, 2).forEach(ep => {
        content += `- Pattern from \`${ep.file}\`: ${ep.functionName || 'handler function'}\n`;
      });
    }
    content += `\n`;
    
    content += `### 3. Naming Conventions\n`;
    if (stylePatterns.naming.functions.length > 0) {
      const hasSnakeCase = stylePatterns.naming.functions.some(f => f.includes('_'));
      const hasCamelCase = stylePatterns.naming.functions.some(f => /[a-z][A-Z]/.test(f));
      if (hasSnakeCase) {
        content += `- Use snake_case for function names (e.g., \`${stylePatterns.naming.functions.find(f => f.includes('_')) || 'get_items'}\`)\n`;
      } else if (hasCamelCase) {
        content += `- Use camelCase for function names (e.g., \`${stylePatterns.naming.functions.find(f => /[a-z][A-Z]/.test(f)) || 'getItems'}\`)\n`;
      }
    }
    content += `- Path parameters should match the pattern: ${endpointPatterns.find(ep => ep.path.includes('{'))?.path || '/resource/{id}'}\n\n`;
    
    content += `### 4. Error Handling\n`;
    if (stylePatterns.errorHandling.length > 0) {
      content += `Follow the project's error handling pattern:\n`;
      content += `\`\`\`\n${stylePatterns.errorHandling.slice(0, 2).join('\n')}\n\`\`\`\n\n`;
    }
    
    content += `### 5. Response Format\n`;
    if (modelPatterns.length > 0) {
      content += `Use response models from \`${modelPatterns[0].file}\`\n`;
      content += `Available models: ${modelPatterns.slice(0, 5).map(m => m.name).join(', ')}\n\n`;
    }
    
    content += `## Template for New Endpoint\n\n`;
    if (endpointPatterns.length > 0) {
      const template = endpointPatterns[0];
      content += `Based on the project's patterns, use this template:\n\n`;
      content += `\`\`\`${analysis.languages[0]?.toLowerCase() || 'python'}\n`;
      content += template.snippet.split('\n').slice(0, 10).join('\n');
      content += `\n# ... implement your logic here\n`;
      content += `\`\`\`\n\n`;
    }
    
    content += `## Key Principles\n`;
    content += `1. **Consistency**: Match existing endpoint patterns exactly\n`;
    content += `2. **Type Safety**: Use proper type hints/annotations as shown in examples\n`;
    content += `3. **Documentation**: Include docstrings/comments like existing endpoints\n`;
    content += `4. **Validation**: Apply the same validation patterns used in the project\n`;
    content += `5. **Testing**: Follow the test patterns (see test-suite-generator skill)\n\n`;
    
    content += `---\n`;
    content += `*Generated from ${repoInfo.fullName}*\n`;
    
    return content;
  }

  /**
   * Generate Test Suite Generator skill
   */
  generateTestSuiteSkill(analysis) {
    const { repoInfo, testPatterns, endpointPatterns, stylePatterns } = analysis;
    
    let content = `# Test Suite Generator - ${repoInfo.name}\n\n`;
    content += `## Purpose\n`;
    content += `Generate comprehensive test suites following ${repoInfo.name}'s testing patterns and conventions. `;
    content += `This skill ensures Bob writes tests that match the project's testing philosophy and structure.\n\n`;
    
    content += `## When to Use This Skill\n`;
    content += `- Writing tests for new features\n`;
    content += `- Adding test coverage for existing code\n`;
    content += `- Creating integration tests for API endpoints\n`;
    content += `- Implementing unit tests for business logic\n\n`;
    
    content += `## Testing Framework\n`;
    content += `**Framework**: ${testPatterns?.framework || 'Not detected'}\n`;
    if (testPatterns?.testFiles && testPatterns.testFiles.length > 0) {
      content += `**Test Files Location**: \`${testPatterns.testFiles[0].split('/').slice(0, -1).join('/')}/\`\n`;
      content += `**Total Test Files**: ${testPatterns.testFiles.length}\n`;
    }
    
    // Add fixture count if available
    if (testPatterns?.fixtures && testPatterns.fixtures.length > 0) {
      content += `**Fixtures Found**: ${testPatterns.fixtures.length}\n`;
    }
    
    // Add test category counts
    if (testPatterns?.testCategories) {
      const totalTests = Object.values(testPatterns.testCategories).reduce((sum, cat) => sum + cat.length, 0);
      if (totalTests > 0) {
        content += `**Total Tests Analyzed**: ${totalTests}\n`;
        const categories = [];
        if (testPatterns.testCategories.crud.length > 0) categories.push(`${testPatterns.testCategories.crud.length} CRUD`);
        if (testPatterns.testCategories.auth.length > 0) categories.push(`${testPatterns.testCategories.auth.length} Auth`);
        if (testPatterns.testCategories.permissions.length > 0) categories.push(`${testPatterns.testCategories.permissions.length} Permissions`);
        if (testPatterns.testCategories.validation.length > 0) categories.push(`${testPatterns.testCategories.validation.length} Validation`);
        if (categories.length > 0) {
          content += `**Test Categories**: ${categories.join(', ')}\n`;
        }
      }
    }
    content += `\n`;
    
    // Add fixtures section if available
    if (testPatterns.fixtures && testPatterns.fixtures.length > 0) {
      content += `## Test Fixtures\n\n`;
      content += `${repoInfo.name} uses pytest fixtures for test setup. Available fixtures:\n\n`;
      
      testPatterns.fixtures.forEach(fixture => {
        content += `### \`${fixture.name}\`\n`;
        if (fixture.parameters) {
          content += `**Parameters**: \`${fixture.parameters}\`\n`;
        }
        content += `\n\`\`\`python\n${fixture.snippet}\n\`\`\`\n\n`;
      });
      
      content += `**How to use fixtures**: Add fixture names as function parameters:\n`;
      content += `\`\`\`python\n`;
      content += `def test_example(client: TestClient, db: Session):\n`;
      content += `    # client and db are automatically provided by fixtures\n`;
      content += `    response = client.get("/api/endpoint")\n`;
      content += `\`\`\`\n\n`;
    }
    
    // Add test categories
    if (testPatterns.testCategories) {
      const categories = testPatterns.testCategories;
      const hasCategories = Object.values(categories).some(cat => cat.length > 0);
      
      if (hasCategories) {
        content += `## Test Categories in ${repoInfo.name}\n\n`;
        
        if (categories.crud.length > 0) {
          content += `### CRUD Operations Tests\n`;
          content += `Examples of testing Create, Read, Update, Delete operations:\n\n`;
          categories.crud.slice(0, 2).forEach(test => {
            content += `#### ${test.name}\n`;
            content += `\`\`\`python\n${test.snippet}\n\`\`\`\n\n`;
          });
        }
        
        if (categories.auth.length > 0) {
          content += `### Authentication Tests\n`;
          content += `Examples of testing login, tokens, and password operations:\n\n`;
          categories.auth.slice(0, 2).forEach(test => {
            content += `#### ${test.name}\n`;
            content += `\`\`\`python\n${test.snippet}\n\`\`\`\n\n`;
          });
        }
        
        if (categories.permissions.length > 0) {
          content += `### Permission/Authorization Tests\n`;
          content += `Examples of testing access control:\n\n`;
          categories.permissions.slice(0, 2).forEach(test => {
            content += `#### ${test.name}\n`;
            content += `\`\`\`python\n${test.snippet}\n\`\`\`\n\n`;
          });
        }
        
        if (categories.validation.length > 0) {
          content += `### Validation/Error Tests\n`;
          content += `Examples of testing error handling:\n\n`;
          categories.validation.slice(0, 2).forEach(test => {
            content += `#### ${test.name}\n`;
            content += `\`\`\`python\n${test.snippet}\n\`\`\`\n\n`;
          });
        }
      }
    }
    
    content += `## Instructions for Bob\n\n`;
    content += `When writing tests for this project:\n\n`;
    
    content += `### 1. Test File Organization\n`;
    if (testPatterns?.testFiles && testPatterns.testFiles.length > 0) {
      const testDir = testPatterns.testFiles[0].split('/').slice(0, -1).join('/');
      content += `- Place tests in: \`${testDir}/\`\n`;
      content += `- Mirror the source code structure in test directory\n`;
      const namingPattern = testPatterns.testFiles[0].includes('test_') ? 'test_*.py' : '*.test.js';
      content += `- Use naming pattern: \`${namingPattern}\`\n\n`;
    }
    
    content += `### 2. Test Structure\n`;
    if (testPatterns?.framework === 'pytest') {
      content += `- Use pytest fixtures for setup/teardown\n`;
      content += `- Name test functions with \`test_\` prefix\n`;
      content += `- Use descriptive test names that explain what is being tested\n`;
      if (testPatterns.fixtures && testPatterns.fixtures.length > 0) {
        content += `- Inject fixtures as function parameters: \`${testPatterns.fixtures.map(f => f.name).slice(0, 3).join(', ')}\`\n`;
      }
      content += `- Group related tests in the same file\n`;
    } else if (testPatterns.framework === 'jest' || testPatterns.framework === 'playwright') {
      content += `- Use \`describe()\` blocks to group related tests\n`;
      content += `- Use \`test()\` or \`it()\` for individual test cases\n`;
      content += `- Use \`beforeEach()\` and \`afterEach()\` for setup/teardown\n`;
      content += `- Write descriptive test descriptions\n`;
    } else if (testPatterns?.framework === 'go' || testPatterns?.framework === 'testing' || analysis.languages.includes('Go')) {
      content += `- Use \`func TestXxx(t *testing.T)\` naming convention\n`;
      content += `- Call \`t.Fatal()\` or \`t.Fatalf()\` for test failures\n`;
      content += `- Use \`t.Run()\` for subtests and table-driven tests\n`;
      content += `- Helper functions should take \`*testing.T\` as first parameter\n`;
      content += `- Use \`t.Parallel()\` for parallel test execution when appropriate\n`;
    } else if (testPatterns?.framework === 'junit' || analysis.languages.includes('Java')) {
      content += `- Use \`@Test\` annotation for test methods\n`;
      content += `- Use \`assertEquals()\`, \`assertTrue()\`, \`assertNotNull()\` for assertions\n`;
      content += `- Use \`@BeforeEach\` for setup before each test\n`;
      content += `- Use \`@AfterEach\` for cleanup after each test\n`;
      content += `- Group related tests in test classes\n`;
    }
    content += `\n`;
    
    content += `### 3. Testing API Endpoints\n`;
    if (endpointPatterns && endpointPatterns.length > 0) {
      content += `For each endpoint, test:\n`;
      content += `- **Success case**: Valid request returns expected response\n`;
      content += `- **Not found**: Non-existent resource returns 404\n`;
      content += `- **Validation**: Invalid input returns appropriate error\n`;
      content += `- **Authentication**: Protected endpoints require valid credentials\n`;
      content += `- **Permissions**: Users can only access authorized resources\n`;
      content += `- **Edge cases**: Boundary conditions and special cases\n\n`;
      
      content += `Example endpoint to test: \`${endpointPatterns[0].method} ${endpointPatterns[0].path}\`\n\n`;
    }
    
    content += `### 4. Assertions\n`;
    if (testPatterns?.assertionPatterns && testPatterns.assertionPatterns.length > 0) {
      content += `Common assertion patterns from ${repoInfo.name}:\n\n`;
      content += `\`\`\`python\n`;
      testPatterns.assertionPatterns.slice(0, 8).forEach(assertion => {
        content += `${assertion}\n`;
      });
      content += `\`\`\`\n\n`;
    } else if (testPatterns?.framework === 'pytest') {
      content += `Use pytest assertions:\n`;
      content += `\`\`\`python\n`;
      content += `assert response.status_code == 200\n`;
      content += `assert "expected_field" in response.json()\n`;
      content += `assert response.json()["field"] == expected_value\n`;
      content += `\`\`\`\n\n`;
    } else if (testPatterns?.framework === 'jest') {
      content += `Use Jest matchers:\n`;
      content += `\`\`\`javascript\n`;
      content += `expect(response.status).toBe(200);\n`;
      content += `expect(response.data).toHaveProperty('expectedField');\n`;
      content += `expect(response.data.field).toEqual(expectedValue);\n`;
      content += `\`\`\`\n\n`;
    } else if (testPatterns?.framework === 'go' || testPatterns?.framework === 'testing' || analysis.languages.includes('Go')) {
      content += `Use Go testing assertions:\n`;
      content += `\`\`\`go\n`;
      content += `if err != nil {\n`;
      content += `    t.Fatalf("unexpected error: %v", err)\n`;
      content += `}\n`;
      content += `if got != want {\n`;
      content += `    t.Errorf("got %v, want %v", got, want)\n`;
      content += `}\n`;
      content += `\`\`\`\n\n`;
    } else if (testPatterns?.framework === 'junit' || analysis.languages.includes('Java')) {
      content += `Use JUnit assertions:\n`;
      content += `\`\`\`java\n`;
      content += `assertEquals(expected, actual);\n`;
      content += `assertNotNull(object);\n`;
      content += `assertTrue(condition);\n`;
      content += `assertThrows(Exception.class, () -> method());\n`;
      content += `\`\`\`\n\n`;
    }
    
    content += `### 5. Test Data\n`;
    content += `- Use realistic test data that matches production data structure\n`;
    if (testPatterns?.fixtures && testPatterns.fixtures.some(f => f.name.includes('db'))) {
      content += `- Use the \`db\` fixture for database operations\n`;
    }
    content += `- Create reusable helper functions for common test objects\n`;
    content += `- Clean up test data after each test (fixtures handle this automatically)\n`;
    content += `- Don't rely on specific database state between tests\n\n`;
    
    content += `## Test Template\n\n`;
    if (testPatterns?.examples && testPatterns.examples.length > 0) {
      content += `Follow this pattern from the project:\n\n`;
      content += `\`\`\`${analysis.languages[0]?.toLowerCase() || 'python'}\n`;
      content += testPatterns.examples[0].snippet;
      content += `\n\`\`\`\n\n`;
    }
    
    content += `## Common Test Patterns\n\n`;
    content += `### Testing CRUD Operations\n`;
    content += `1. **Create**: Test successful creation and validation errors\n`;
    content += `2. **Read**: Test retrieving existing and non-existent resources\n`;
    content += `3. **Update**: Test successful updates, validation, and not found\n`;
    content += `4. **Delete**: Test successful deletion and not found\n\n`;
    
    content += `### Testing Authentication\n`;
    content += `- Test login with correct credentials\n`;
    content += `- Test login with incorrect credentials\n`;
    content += `- Test token validation\n`;
    content += `- Test password reset flow\n\n`;
    
    content += `### Testing Permissions\n`;
    content += `- Test superuser can access all resources\n`;
    content += `- Test normal user can only access their own resources\n`;
    content += `- Test unauthorized access returns 403\n\n`;
    
    content += `## Coverage Goals\n`;
    content += `- Aim for high coverage of critical business logic\n`;
    content += `- Test all API endpoints (success and error cases)\n`;
    content += `- Include edge cases and error scenarios\n`;
    content += `- Test authentication and authorization thoroughly\n`;
    content += `- Validate data models and schemas\n\n`;
    
    content += `## Key Principles\n`;
    content += `1. **Isolation**: Each test should be independent (fixtures help with this)\n`;
    content += `2. **Clarity**: Test names should describe what they test (e.g., \`test_create_item_success\`)\n`;
    content += `3. **Completeness**: Test success, failure, and edge cases for each feature\n`;
    content += `4. **Maintainability**: Keep tests simple and readable\n`;
    content += `5. **Speed**: Tests should run quickly (use fixtures efficiently)\n\n`;
    
    content += `---\n`;
    content += `*Generated from ${repoInfo.fullName}*\n`;
    
    return content;
  }

  /**
   * Generate Code Style Enforcer skill
   */
  generateCodeStyleSkill(analysis) {
    const { repoInfo, stylePatterns, languages } = analysis;
    
    let content = `# Code Style Enforcer - ${repoInfo.name}\n\n`;
    content += `## Purpose\n`;
    content += `Enforce the exact code style and conventions used in ${repoInfo.name}. `;
    content += `This skill ensures Bob writes code that seamlessly integrates with the existing codebase.\n\n`;
    
    content += `## When to Use This Skill\n`;
    content += `- Writing any new code for this project\n`;
    content += `- Refactoring existing code\n`;
    content += `- Reviewing code for style consistency\n`;
    content += `- Ensuring team coding standards are met\n\n`;
    
    content += `## Style Rules from ${repoInfo.name}\n\n`;
    
    content += `### 1. Indentation\n`;
    content += `**Rule**: Use ${stylePatterns.indentation || '4 spaces'}\n`;
    content += `**Enforcement**: Never mix tabs and spaces. Be consistent throughout the file.\n\n`;
    
    content += `### 2. Quotes\n`;
    content += `**Rule**: Use ${stylePatterns.quotes || 'double'} quotes for strings\n`;
    content += `**Example**: ${stylePatterns.quotes === 'single' ? "'string'" : '"string"'}\n`;
    content += `**Enforcement**: Be consistent within each file.\n\n`;
    
    content += `### 3. Naming Conventions\n\n`;
    
    if (stylePatterns.naming.functions.length > 0) {
      const hasSnakeCase = stylePatterns.naming.functions.some(f => f.includes('_'));
      const hasCamelCase = stylePatterns.naming.functions.some(f => /[a-z][A-Z]/.test(f));
      
      content += `#### Functions/Methods\n`;
      if (hasSnakeCase) {
        content += `**Rule**: snake_case\n`;
        content += `**Examples from codebase**:\n`;
        stylePatterns.naming.functions.filter(f => f.includes('_')).slice(0, 5).forEach(f => {
          content += `- \`${f}\`\n`;
        });
      } else if (hasCamelCase) {
        content += `**Rule**: camelCase\n`;
        content += `**Examples from codebase**:\n`;
        stylePatterns.naming.functions.filter(f => /[a-z][A-Z]/.test(f)).slice(0, 5).forEach(f => {
          content += `- \`${f}\`\n`;
        });
      }
      content += `\n`;
    }
    
    if (stylePatterns.naming.classes.length > 0) {
      content += `#### Classes\n`;
      content += `**Rule**: PascalCase\n`;
      content += `**Examples from codebase**:\n`;
      stylePatterns.naming.classes.slice(0, 5).forEach(c => {
        content += `- \`${c}\`\n`;
      });
      content += `\n`;
    }
    
    content += `### 4. Import Organization\n`;
    if (stylePatterns.imports.length > 0) {
      content += `**Pattern observed in ${repoInfo.name}**:\n\n`;
      content += `\`\`\`${languages[0]?.toLowerCase() || 'python'}\n`;
      
      // Collect full import blocks, not just opening lines
      const importBlocks = [];
      let currentBlock = [];
      let inBlock = false;
      
      for (let i = 0; i < stylePatterns.imports.length; i++) {
        const imp = stylePatterns.imports[i];
        
        // Check if this is the start of a multi-line import block
        if (imp.includes('import (') || imp.includes('import {')) {
          inBlock = true;
          currentBlock = [imp];
        } else if (inBlock) {
          currentBlock.push(imp);
          // Check if block is closing
          if (imp.includes(')') || imp.includes('}')) {
            importBlocks.push(currentBlock.join('\n'));
            currentBlock = [];
            inBlock = false;
          }
        } else {
          // Single line import
          importBlocks.push(imp);
        }
      }
      
      // Add any remaining block
      if (currentBlock.length > 0) {
        importBlocks.push(currentBlock.join('\n'));
      }
      
      // Display up to 8 import statements/blocks
      importBlocks.slice(0, 8).forEach(imp => {
        content += `${imp}\n`;
      });
      content += `\`\`\`\n\n`;
      
      content += `**Rules**:\n`;
      if (languages.includes('Python')) {
        content += `1. Standard library imports first\n`;
        content += `2. Third-party imports second\n`;
        content += `3. Local application imports last\n`;
        content += `4. Alphabetize within each group\n`;
      } else {
        content += `1. External packages first\n`;
        content += `2. Internal modules second\n`;
        content += `3. Relative imports last\n`;
      }
      content += `\n`;
    }
    
    content += `### 5. Error Handling\n`;
    if (stylePatterns.errorHandling.length > 0) {
      content += `**Pattern from ${repoInfo.name}**:\n\n`;
      content += `\`\`\`${languages[0]?.toLowerCase() || 'python'}\n`;
      stylePatterns.errorHandling.slice(0, 3).forEach(err => {
        content += `${err}\n`;
      });
      content += `\`\`\`\n\n`;
      content += `**Rules**:\n`;
      content += `- Always handle exceptions explicitly\n`;
      content += `- Use specific exception types, not generic catches\n`;
      content += `- Provide meaningful error messages\n`;
      content += `- Log errors appropriately\n\n`;
    }
    
    content += `### 6. Validation\n`;
    if (stylePatterns.validation.length > 0) {
      content += `**Pattern from ${repoInfo.name}**:\n\n`;
      content += `\`\`\`${languages[0]?.toLowerCase() || 'python'}\n`;
      stylePatterns.validation.slice(0, 3).forEach(val => {
        content += `${val}\n`;
      });
      content += `\`\`\`\n\n`;
      content += `**Rules**:\n`;
      content += `- Validate all input data\n`;
      content += `- Use the project's validation framework consistently\n`;
      content += `- Provide clear validation error messages\n\n`;
    }
    
    content += `## Instructions for Bob\n\n`;
    content += `When writing code for ${repoInfo.name}:\n\n`;
    
    content += `### Pre-Writing Checklist\n`;
    content += `- [ ] Reviewed similar files in the project for style reference\n`;
    content += `- [ ] Confirmed indentation settings (${stylePatterns.indentation || '4 spaces'})\n`;
    content += `- [ ] Confirmed quote style (${stylePatterns.quotes || 'double'} quotes)\n`;
    content += `- [ ] Understood the naming conventions for this file type\n\n`;
    
    content += `### During Writing\n`;
    content += `1. **Match the existing style exactly** - Don't introduce new patterns\n`;
    content += `2. **Use the same imports** - Follow the import organization shown above\n`;
    content += `3. **Follow naming conventions** - Use the exact case style shown in examples\n`;
    content += `4. **Handle errors consistently** - Use the same error handling patterns\n`;
    content += `5. **Validate inputs** - Apply validation the same way as existing code\n\n`;
    
    content += `### Post-Writing Checklist\n`;
    content += `- [ ] Code uses correct indentation throughout\n`;
    content += `- [ ] All strings use consistent quote style\n`;
    content += `- [ ] Function/class names follow project conventions\n`;
    content += `- [ ] Imports are organized correctly\n`;
    content += `- [ ] Error handling matches project patterns\n`;
    content += `- [ ] Code would pass the project's linter (if any)\n\n`;
    
    content += `## Common Style Mistakes to Avoid\n`;
    content += `1. **Mixing indentation styles** - Stick to ${stylePatterns.indentation || '4 spaces'}\n`;
    content += `2. **Inconsistent quotes** - Always use ${stylePatterns.quotes || 'double'} quotes\n`;
    content += `3. **Wrong naming case** - Functions are ${stylePatterns.naming.functions.some(f => f.includes('_')) ? 'snake_case' : 'camelCase'}\n`;
    content += `4. **Unorganized imports** - Follow the import pattern shown above\n`;
    content += `5. **Generic error handling** - Use specific exception types\n\n`;
    
    content += `## Key Principle\n`;
    content += `**"When in Rome, do as the Romans do"** - Your code should be indistinguishable from the existing codebase. `;
    content += `If someone can tell which code you wrote just by looking at the style, you're doing it wrong.\n\n`;
    
    content += `---\n`;
    content += `*Generated from ${repoInfo.fullName}*\n`;
    
    return content;
  }

  /**
   * Generate Architecture Guide skill
   */
  generateArchitectureSkill(analysis) {
    const { repoInfo, architecturePatterns, endpointPatterns, modelPatterns, frameworks, databases } = analysis;
    
    let content = `# Architecture Guide - ${repoInfo.name}\n\n`;
    content += `## Purpose\n`;
    content += `Understand and follow the architectural patterns and design principles used in ${repoInfo.name}. `;
    content += `This skill helps Bob make architectural decisions that align with the project's structure.\n\n`;
    
    content += `## When to Use This Skill\n`;
    content += `- Designing new features\n`;
    content += `- Deciding where to place new code\n`;
    content += `- Understanding component relationships\n`;
    content += `- Refactoring existing code\n`;
    content += `- Making architectural decisions\n\n`;
    
    content += `## Project Architecture Overview\n\n`;
    
    content += `### Technology Stack\n`;
    content += `- **Frameworks**: ${frameworks.join(', ') || 'Not detected'}\n`;
    content += `- **Databases**: ${databases.join(', ') || 'Not detected'}\n`;
    content += `- **Languages**: ${analysis.languages.join(', ')}\n\n`;
    
    content += `### Directory Structure\n`;
    if (architecturePatterns.structure.mainDirectories.length > 0) {
      content += `**Main directories**:\n`;
      architecturePatterns.structure.mainDirectories.forEach(dir => {
        content += `- \`${dir}/\`\n`;
      });
      content += `\n`;
    }
    content += `**Depth**: ${architecturePatterns.structure.deepestLevel} levels\n`;
    content += `**Total directories**: ${architecturePatterns.structure.totalDirectories}\n\n`;
    
    if (architecturePatterns.layers.length > 0) {
      content += `### Architectural Layers\n\n`;
      content += `${repoInfo.name} follows a layered architecture:\n\n`;
      
      architecturePatterns.layers.forEach((layer, idx) => {
        content += `#### ${idx + 1}. ${layer.name}\n`;
        content += `**Location**: \`${layer.directories[0]}/\`\n`;
        
        // Add layer-specific guidance
        if (layer.name.includes('API') || layer.name.includes('Routes')) {
          content += `**Purpose**: Define HTTP endpoints and handle requests\n`;
          content += `**Responsibilities**:\n`;
          content += `- Route definition and HTTP method handling\n`;
          content += `- Request validation and parsing\n`;
          content += `- Response formatting\n`;
          content += `- Calling business logic layer\n`;
        } else if (layer.name.includes('Business Logic') || layer.name.includes('Service')) {
          content += `**Purpose**: Implement core business logic\n`;
          content += `**Responsibilities**:\n`;
          content += `- Business rules and workflows\n`;
          content += `- Data transformation\n`;
          content += `- Orchestrating data access\n`;
          content += `- Transaction management\n`;
        } else if (layer.name.includes('Data Access') || layer.name.includes('Model')) {
          content += `**Purpose**: Define data models and database interactions\n`;
          content += `**Responsibilities**:\n`;
          content += `- Data model definitions\n`;
          content += `- Database queries\n`;
          content += `- Data validation\n`;
          content += `- ORM/ODM operations\n`;
        } else if (layer.name.includes('Database')) {
          content += `**Purpose**: Database schema and migrations\n`;
          content += `**Responsibilities**:\n`;
          content += `- Schema definitions\n`;
          content += `- Migration scripts\n`;
          content += `- Database initialization\n`;
        }
        content += `\n`;
      });
    }
    
    if (architecturePatterns.patterns.length > 0) {
      content += `### Design Patterns Used\n\n`;
      architecturePatterns.patterns.forEach(pattern => {
        content += `#### ${pattern}\n`;
        
        if (pattern === 'Repository Pattern') {
          content += `The project uses the Repository pattern to abstract data access.\n`;
          content += `**When to use**: Creating new data access logic\n`;
          content += `**How**: Create a repository class that encapsulates database operations\n`;
        } else if (pattern === 'Service Layer Pattern') {
          content += `Business logic is encapsulated in service classes.\n`;
          content += `**When to use**: Implementing business logic\n`;
          content += `**How**: Create service classes that orchestrate operations\n`;
        } else if (pattern === 'Dependency Injection') {
          content += `Dependencies are injected rather than created internally.\n`;
          content += `**When to use**: Any class that needs external dependencies\n`;
          content += `**How**: Use the framework's DI mechanism (Depends, @Injectable, etc.)\n`;
        } else if (pattern === 'Factory Pattern') {
          content += `Objects are created through factory methods.\n`;
          content += `**When to use**: Complex object creation\n`;
          content += `**How**: Use factory functions/classes for object instantiation\n`;
        }
        content += `\n`;
      });
    }
    
    content += `## Instructions for Bob\n\n`;
    content += `When adding new functionality to ${repoInfo.name}:\n\n`;
    
    content += `### 1. Determine the Right Layer\n\n`;
    content += `**Decision Tree**:\n`;
    content += `- Is it an HTTP endpoint? → Add to **API/Routes layer**\n`;
    content += `- Is it business logic? → Add to **Business Logic/Service layer**\n`;
    content += `- Is it a data model? → Add to **Data Access/Model layer**\n`;
    content += `- Is it a utility function? → Add to **Utilities layer**\n`;
    content += `- Is it configuration? → Add to **Configuration layer**\n\n`;
    
    content += `### 2. Follow the Data Flow\n\n`;
    if (architecturePatterns.layers.length > 0) {
      content += `Typical request flow in ${repoInfo.name}:\n\n`;
      content += `\`\`\`\n`;
      content += `Request → API Layer → Business Logic Layer → Data Access Layer → Database\n`;
      content += `                ↓              ↓                    ↓\n`;
      content += `            Validation    Business Rules      Data Operations\n`;
      content += `\`\`\`\n\n`;
    }
    
    content += `**Rules**:\n`;
    content += `- API layer should NOT contain business logic\n`;
    content += `- Business logic should NOT directly access the database\n`;
    content += `- Data layer should NOT contain business rules\n`;
    content += `- Each layer should only depend on the layer below it\n\n`;
    
    content += `### 3. File Placement Guidelines\n\n`;
    
    if (endpointPatterns.length > 0) {
      const routeDir = endpointPatterns[0].file.split('/').slice(0, -1).join('/');
      content += `**New API endpoints**: \`${routeDir}/\`\n`;
    }
    if (modelPatterns.length > 0) {
      const modelDir = modelPatterns[0].file.split('/').slice(0, -1).join('/');
      content += `**New data models**: \`${modelDir}/\`\n`;
    }
    content += `**New utilities**: Look for \`utils/\` or \`helpers/\` directory\n`;
    content += `**New services**: Look for \`services/\` directory\n\n`;
    
    content += `### 4. Dependency Management\n\n`;
    if (architecturePatterns.patterns.includes('Dependency Injection')) {
      content += `This project uses Dependency Injection:\n`;
      content += `- Don't create dependencies inside classes\n`;
      content += `- Inject dependencies through constructors or function parameters\n`;
      content += `- Use the framework's DI container\n`;
      content += `- Make dependencies explicit and testable\n\n`;
    } else {
      // Provide language/framework-specific dependency management guidance
      const primaryFramework = frameworks[0] || '';
      const primaryLanguage = analysis.languages[0] || '';
      
      if (primaryFramework === 'fastapi' || primaryLanguage === 'Python') {
        content += `**Python/FastAPI Dependency Management**:\n`;
        content += `- Import dependencies at the top of each module\n`;
        content += `- Use function parameters to pass dependencies explicitly\n`;
        content += `- Consider using dependency injection with \`Depends()\` for shared resources\n`;
        content += `- Keep database sessions and external service clients as injectable dependencies\n\n`;
      } else if (primaryFramework === 'express' || primaryLanguage === 'JavaScript' || primaryLanguage === 'TypeScript') {
        content += `**Node.js/Express Dependency Management**:\n`;
        content += `- Use \`require()\` or \`import\` statements at the top of files\n`;
        content += `- Pass dependencies through middleware or function parameters\n`;
        content += `- Consider using a DI container like \`awilix\` or \`inversify\` for complex apps\n`;
        content += `- Keep database connections and services as separate modules\n\n`;
      } else if (primaryLanguage === 'Go') {
        content += `**Go Dependency Management**:\n`;
        content += `- Pass dependencies explicitly through struct fields or function parameters\n`;
        content += `- Use constructor functions (New*) to initialize structs with dependencies\n`;
        content += `- Define interfaces for dependencies to enable testing with mocks\n`;
        content += `- Avoid global variables; prefer explicit dependency passing\n\n`;
      } else if (primaryLanguage === 'Java') {
        content += `**Java Dependency Management**:\n`;
        content += `- Use constructor injection for required dependencies\n`;
        content += `- Consider using Spring's \`@Autowired\` or similar DI frameworks\n`;
        content += `- Define dependencies as interfaces for flexibility and testing\n`;
        content += `- Avoid static dependencies; prefer instance-based injection\n\n`;
      } else {
        content += `**General Dependency Management**:\n`;
        content += `- Pass dependencies explicitly rather than creating them internally\n`;
        content += `- Use constructor or function parameters to inject dependencies\n`;
        content += `- Keep dependencies loosely coupled through interfaces or abstractions\n`;
        content += `- Make dependencies testable by allowing mock implementations\n\n`;
      }
    }
    
    content += `### 5. Adding New Features\n\n`;
    content += `**Step-by-step process**:\n\n`;
    content += `1. **Define the data model** (if needed)\n`;
    content += `   - Create model in the data layer\n`;
    content += `   - Add validation rules\n`;
    content += `   - Create database migration (if applicable)\n\n`;
    
    content += `2. **Implement business logic** (if needed)\n`;
    content += `   - Create service class/function\n`;
    content += `   - Implement business rules\n`;
    content += `   - Handle edge cases\n\n`;
    
    content += `3. **Create API endpoint**\n`;
    content += `   - Define route in API layer\n`;
    content += `   - Add request/response models\n`;
    content += `   - Call business logic layer\n`;
    content += `   - Handle errors appropriately\n\n`;
    
    content += `4. **Write tests**\n`;
    content += `   - Unit tests for business logic\n`;
    content += `   - Integration tests for API endpoints\n`;
    content += `   - Test edge cases and errors\n\n`;
    
    content += `## Architectural Principles\n\n`;
    content += `### Separation of Concerns\n`;
    content += `Each layer has a single, well-defined responsibility. Don't mix concerns across layers.\n\n`;
    
    content += `### Single Responsibility\n`;
    content += `Each class/module should have one reason to change. Keep components focused.\n\n`;
    
    content += `### Dependency Inversion\n`;
    content += `Depend on abstractions, not concretions. Use interfaces and dependency injection.\n\n`;
    
    content += `### Don't Repeat Yourself (DRY)\n`;
    content += `Extract common functionality into reusable utilities or services.\n\n`;
    
    content += `## Common Architectural Mistakes to Avoid\n\n`;
    content += `1. **Putting business logic in API handlers** - Move it to service layer\n`;
    content += `2. **Direct database access from API layer** - Use data access layer\n`;
    content += `3. **Mixing concerns** - Keep layers separate and focused\n`;
    content += `4. **Creating dependencies internally** - Use dependency injection\n`;
    content += `5. **Ignoring existing patterns** - Follow the established architecture\n\n`;
    
    content += `## Key Principle\n`;
    content += `**"Architecture is about intent"** - The structure of ${repoInfo.name} reveals its design intent. `;
    content += `When adding new code, respect and extend this intent rather than fighting against it.\n\n`;
    
    content += `---\n`;
    content += `*Generated from ${repoInfo.fullName}*\n`;
    
    return content;
  }

  /**
   * Build ZIP package with 4 skill files
   */
  async buildZipPackage(analysis) {
    console.log('📦 Building Bob skills package...');
    
    const zip = new JSZip();
    
    // Generate all 4 skill files
    const skills = {
      'api-endpoint-generator.md': this.generateApiEndpointSkill(analysis),
      'test-suite-generator.md': this.generateTestSuiteSkill(analysis),
      'code-style-enforcer.md': this.generateCodeStyleSkill(analysis),
      'architecture-guide.md': this.generateArchitectureSkill(analysis)
    };
    
    // Add each skill to the ZIP
    for (const [filename, content] of Object.entries(skills)) {
      zip.file(filename, content);
      console.log(`   ✓ Generated ${filename}`);
    }
    
    // Add metadata
    const metadata = {
      generatedAt: this.timestamp,
      repository: analysis.repoInfo.fullName,
      description: analysis.repoInfo.description,
      skills: Object.keys(skills),
      frameworks: analysis.frameworks,
      languages: analysis.languages,
      stats: analysis.stats
    };
    
    zip.file('metadata.json', JSON.stringify(metadata, null, 2));
    
    // Add README
    const readme = `# Bob Skills for ${analysis.repoInfo.name}\n\n` +
      `Generated from: ${analysis.repoInfo.fullName}\n` +
      `Generated at: ${this.timestamp}\n\n` +
      `## Skills Included\n\n` +
      `1. **api-endpoint-generator.md** - Create new API endpoints matching project patterns\n` +
      `2. **test-suite-generator.md** - Write tests following project conventions\n` +
      `3. **code-style-enforcer.md** - Enforce project code style and conventions\n` +
      `4. **architecture-guide.md** - Follow project architecture and design patterns\n\n` +
      `## How to Use\n\n` +
      `1. Extract this ZIP file\n` +
      `2. Share the relevant skill file(s) with Bob when working on the project\n` +
      `3. Bob will follow the specific patterns and conventions from ${analysis.repoInfo.name}\n\n` +
      `## About These Skills\n\n` +
      `These are not generic templates - they contain actual patterns, code examples, and conventions ` +
      `extracted from ${analysis.repoInfo.name}. Each skill provides specific instructions on HOW to ` +
      `behave when working with this codebase.\n\n` +
      `---\n` +
      `Generated by SkillForge\n`;
    
    zip.file('README.md', readme);
    
    // Generate ZIP buffer
    const zipBuffer = await zip.generateAsync({
      type: 'nodebuffer',
      compression: 'DEFLATE',
      compressionOptions: { level: 9 }
    });
    
    const zipFilename = `${analysis.repoInfo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-bob-skills.zip`;
    
    console.log(`✅ Package built: ${zipFilename}`);
    console.log(`   Contains: ${Object.keys(skills).length} skill files`);
    
    return {
      buffer: zipBuffer,
      filename: zipFilename,
      skills: Object.keys(skills)
    };
  }
}

module.exports = OutputBuilder;

// Made with Bob
