/**
 * PatternEngine - Analyzes code patterns and extracts actionable skills for Bob
 */
class PatternEngine {
  constructor() {
    this.patterns = {
      frameworks: {
        fastapi: /from fastapi import|FastAPI\(/,
        express: /require\(['"]express['"]\)|import.*express/,
        django: /from django\.db import models|from rest_framework|django\.contrib/,
        flask: /from flask import|Flask\(/,
        react: /import.*react|from ['"]react['"]/,
        vue: /import.*vue|from ['"]vue['"]/,
        nextjs: /from ['"]next|import.*next/,
        nestjs: /@nestjs/,
        grpc: /google\.golang\.org\/grpc|"net\/http"/,
        springboot: /@RestController|@SpringBootApplication/,
        socketio: /require\(['"]socket\.io['"]\)|import.*socket\.io|from ['"]socket\.io['"]/
      },
      databases: {
        sqlmodel: /from sqlmodel import|SQLModel/,
        sqlalchemy: /from sqlalchemy import|sqlalchemy\./,
        mongoose: /require\(['"]mongoose['"]\)|import.*mongoose/,
        prisma: /from ['"]@prisma\/client['"]/,
        sequelize: /require\(['"]sequelize['"]\)|import.*sequelize/,
        typeorm: /from ['"]typeorm['"]/
      }
    };
  }

  detectLanguage(filename) {
    const ext = filename.split('.').pop().toLowerCase();
    const languageMap = {
      py: 'Python',
      js: 'JavaScript',
      ts: 'TypeScript',
      java: 'Java',
      go: 'Go',
      rb: 'Ruby',
      php: 'PHP',
      cs: 'C#',
      cpp: 'C++',
      c: 'C',
      rs: 'Rust'
    };
    return languageMap[ext] || 'Unknown';
  }

  detectFrameworks(files) {
    const detected = new Set();
    for (const file of files) {
      for (const [framework, pattern] of Object.entries(this.patterns.frameworks)) {
        if (pattern.test(file.content)) {
          detected.add(framework);
        }
      }
    }
    return Array.from(detected);
  }

  detectDatabases(files) {
    const detected = new Set();
    for (const file of files) {
      for (const [db, pattern] of Object.entries(this.patterns.databases)) {
        if (pattern.test(file.content)) {
          detected.add(db);
        }
      }
    }
    return Array.from(detected);
  }

  /**
   * Extract detailed endpoint patterns with full context
   */
  extractEndpointPatterns(files) {
    const endpoints = [];
    const routeFiles = files.filter(f => /(routes?|api|controllers?|endpoints?)/.test(f.path));

    for (const file of routeFiles) {
      const lines = file.content.split('\n');
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        // FastAPI patterns
        const fastapiMatch = line.match(/@router\.(get|post|put|delete|patch)\(['"]([^'"]+)['"][^\)]*\)/);
        if (fastapiMatch) {
          const [_, method, path] = fastapiMatch;
          const functionMatch = lines[i + 1]?.match(/(?:async\s+)?def\s+(\w+)\s*\(([^)]*)\)/);
          
          if (functionMatch) {
            const [__, funcName, params] = functionMatch;
            const endLine = Math.min(lines.length, i + 20);
            const snippet = lines.slice(i, endLine).join('\n');
            
            endpoints.push({
              method: method.toUpperCase(),
              path,
              functionName: funcName,
              parameters: params,
              file: file.path,
              snippet,
              framework: 'fastapi',
              lineNumber: i + 1
            });
          }
        }

        // Express patterns
        const expressMatch = line.match(/(?:router|app)\.(get|post|put|delete|patch)\(['"]([^'"]+)['"]/);
        if (expressMatch) {
          const [_, method, path] = expressMatch;
          const endLine = Math.min(lines.length, i + 15);
          const snippet = lines.slice(i, endLine).join('\n');
          
          endpoints.push({
            method: method.toUpperCase(),
            path,
            file: file.path,
            snippet,
            framework: 'express',
            lineNumber: i + 1
          });
        }

        // Go http.HandleFunc patterns
        const goHandleMatch = line.match(/http\.HandleFunc\(['"]([^'"]+)['"],\s*(\w+)\)/);
        if (goHandleMatch) {
          const [_, path, handler] = goHandleMatch;
          const endLine = Math.min(lines.length, i + 15);
          const snippet = lines.slice(i, endLine).join('\n');
          
          endpoints.push({
            method: 'ALL',
            path,
            functionName: handler,
            file: file.path,
            snippet,
            framework: 'go-http',
            lineNumber: i + 1
          });
        }

        // Go gRPC service methods
        const goGrpcMatch = line.match(/func\s+\(s\s+\*\w+\)\s+(\w+)\s*\(/);
        if (goGrpcMatch && file.path.includes('.go')) {
          const [_, methodName] = goGrpcMatch;
          const endLine = Math.min(lines.length, i + 15);
          const snippet = lines.slice(i, endLine).join('\n');
          
          endpoints.push({
            method: 'gRPC',
            path: methodName,
            functionName: methodName,
            file: file.path,
            snippet,
            framework: 'grpc',
            lineNumber: i + 1
          });
        }

        // Spring Boot annotations
        const springMatch = line.match(/@(GetMapping|PostMapping|PutMapping|DeleteMapping|RequestMapping)\s*\(\s*(?:value\s*=\s*)?['"]([^'"]+)['"]/);
        if (springMatch) {
          const [_, annotation, path] = springMatch;
          const method = annotation.replace('Mapping', '').toUpperCase();
          const functionMatch = lines[i + 1]?.match(/(?:public|private|protected)?\s+\w+\s+(\w+)\s*\(/);
          
          if (functionMatch) {
            const [__, funcName] = functionMatch;
            const endLine = Math.min(lines.length, i + 20);
            const snippet = lines.slice(i, endLine).join('\n');
            
            endpoints.push({
              method: method === 'REQUEST' ? 'ALL' : method,
              path,
              functionName: funcName,
              file: file.path,
              snippet,
              framework: 'springboot',
              lineNumber: i + 1
            });
          }
        }

        // Django @api_view decorator
        const djangoApiViewMatch = line.match(/@api_view\(\[['"](\w+)['"]\]\)/);
        if (djangoApiViewMatch) {
          const [_, method] = djangoApiViewMatch;
          const functionMatch = lines[i + 1]?.match(/def\s+(\w+)\s*\(([^)]*)\)/);
          
          if (functionMatch) {
            const [__, funcName, params] = functionMatch;
            const endLine = Math.min(lines.length, i + 20);
            const snippet = lines.slice(i, endLine).join('\n');
            
            endpoints.push({
              method: method.toUpperCase(),
              path: funcName,
              functionName: funcName,
              parameters: params,
              file: file.path,
              snippet,
              framework: 'django-rest',
              lineNumber: i + 1
            });
          }
        }

        // Django ViewSet/APIView classes
        const djangoViewMatch = line.match(/class\s+(\w+)\(.*(?:APIView|ViewSet|ModelViewSet)/);
        if (djangoViewMatch) {
          const [_, className] = djangoViewMatch;
          const endLine = Math.min(lines.length, i + 30);
          const snippet = lines.slice(i, endLine).join('\n');
          
          endpoints.push({
            method: 'REST',
            path: className,
            functionName: className,
            file: file.path,
            snippet,
            framework: 'django-rest',
            lineNumber: i + 1
          });
        }

        // Socket.IO event handlers
        const socketOnMatch = line.match(/(?:socket|io)\.on\(['"]([^'"]+)['"]/);
        if (socketOnMatch) {
          const [_, event] = socketOnMatch;
          const endLine = Math.min(lines.length, i + 15);
          const snippet = lines.slice(i, endLine).join('\n');
          
          endpoints.push({
            method: 'SOCKET',
            path: event,
            file: file.path,
            snippet,
            framework: 'socketio',
            lineNumber: i + 1
          });
        }
      }
    }

    return endpoints;
  }

  /**
   * Extract model definitions with field details
   */
  extractModelPatterns(files) {
    const models = [];
    const modelFiles = files.filter(f => /(models?|schemas?|entities?)/.test(f.path));

    for (const file of modelFiles) {
      const lines = file.content.split('\n');
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        // Python SQLModel/Pydantic
        const pythonMatch = line.match(/class\s+(\w+)\([^)]*(?:SQLModel|BaseModel)[^)]*\):/);
        if (pythonMatch) {
          const className = pythonMatch[1];
          const fields = [];
          
          // Extract fields
          for (let j = i + 1; j < Math.min(lines.length, i + 30); j++) {
            const fieldLine = lines[j];
            const fieldMatch = fieldLine.match(/^\s+(\w+):\s*([^=\n]+)(?:\s*=\s*(.+))?/);
            if (fieldMatch) {
              fields.push({
                name: fieldMatch[1],
                type: fieldMatch[2].trim(),
                default: fieldMatch[3]?.trim()
              });
            }
            if (fieldLine.match(/^class\s+\w+/) || fieldLine.match(/^def\s+\w+/)) break;
          }
          
          const endLine = Math.min(lines.length, i + 30);
          const snippet = lines.slice(i, endLine).join('\n');
          
          models.push({
            name: className,
            fields,
            file: file.path,
            snippet,
            framework: 'sqlmodel',
            lineNumber: i + 1
          });
        }

        // TypeScript interfaces/types
        const tsMatch = line.match(/(?:interface|type)\s+(\w+)\s*(?:extends\s+\w+)?\s*\{/);
        if (tsMatch) {
          const typeName = tsMatch[1];
          const fields = [];
          
          for (let j = i + 1; j < Math.min(lines.length, i + 30); j++) {
            const fieldLine = lines[j];
            if (fieldLine.includes('}')) break;
            const fieldMatch = fieldLine.match(/^\s*(\w+)(\?)?:\s*([^;,\n]+)/);
            if (fieldMatch) {
              fields.push({
                name: fieldMatch[1],
                optional: !!fieldMatch[2],
                type: fieldMatch[3].trim()
              });
            }
          }
          
          const endLine = Math.min(lines.length, i + 30);
          const snippet = lines.slice(i, endLine).join('\n');
          
          models.push({
            name: typeName,
            fields,
            file: file.path,
            snippet,
            framework: 'typescript',
            lineNumber: i + 1
          });
        }

        // Go struct definitions
        const goStructMatch = line.match(/type\s+(\w+)\s+struct\s*\{/);
        if (goStructMatch) {
          const structName = goStructMatch[1];
          const fields = [];
          
          for (let j = i + 1; j < Math.min(lines.length, i + 30); j++) {
            const fieldLine = lines[j];
            if (fieldLine.includes('}')) break;
            const fieldMatch = fieldLine.match(/^\s*(\w+)\s+([^\s`]+)(?:\s+`([^`]+)`)?/);
            if (fieldMatch) {
              fields.push({
                name: fieldMatch[1],
                type: fieldMatch[2],
                tags: fieldMatch[3]
              });
            }
          }
          
          const endLine = Math.min(lines.length, i + 30);
          const snippet = lines.slice(i, endLine).join('\n');
          
          models.push({
            name: structName,
            fields,
            file: file.path,
            snippet,
            framework: 'go',
            lineNumber: i + 1
          });
        }

        // Java @Entity classes
        const javaEntityMatch = line.match(/@Entity/);
        if (javaEntityMatch) {
          // Look for class definition in next few lines
          for (let j = i; j < Math.min(lines.length, i + 5); j++) {
            const classMatch = lines[j].match(/(?:public\s+)?class\s+(\w+)/);
            if (classMatch) {
              const className = classMatch[1];
              const fields = [];
              
              // Extract fields
              for (let k = j + 1; k < Math.min(lines.length, j + 50); k++) {
                const fieldLine = lines[k];
                if (fieldLine.match(/^(?:public\s+)?class\s+\w+/)) break;
                const fieldMatch = fieldLine.match(/(?:private|protected|public)\s+(\w+(?:<[^>]+>)?)\s+(\w+);/);
                if (fieldMatch) {
                  fields.push({
                    name: fieldMatch[2],
                    type: fieldMatch[1]
                  });
                }
              }
              
              const endLine = Math.min(lines.length, i + 50);
              const snippet = lines.slice(i, endLine).join('\n');
              
              models.push({
                name: className,
                fields,
                file: file.path,
                snippet,
                framework: 'jpa',
                lineNumber: i + 1
              });
              break;
            }
          }
        }

        // Django models
        const djangoModelMatch = line.match(/class\s+(\w+)\(models\.Model\):/);
        if (djangoModelMatch) {
          const className = djangoModelMatch[1];
          const fields = [];
          
          for (let j = i + 1; j < Math.min(lines.length, i + 40); j++) {
            const fieldLine = lines[j];
            if (fieldLine.match(/^class\s+\w+/) || fieldLine.match(/^def\s+\w+/)) break;
            const fieldMatch = fieldLine.match(/^\s+(\w+)\s*=\s*models\.(\w+)\(([^)]*)\)/);
            if (fieldMatch) {
              fields.push({
                name: fieldMatch[1],
                type: fieldMatch[2],
                options: fieldMatch[3]
              });
            }
          }
          
          const endLine = Math.min(lines.length, i + 40);
          const snippet = lines.slice(i, endLine).join('\n');
          
          models.push({
            name: className,
            fields,
            file: file.path,
            snippet,
            framework: 'django',
            lineNumber: i + 1
          });
        }
      }
    }

    return models;
  }

  /**
   * Extract test patterns and structure
   */
  extractTestPatterns(files) {
    const testFiles = files.filter(f => /test.*\.(py|js|ts|go|java)$|\.test\.|\.spec\.|_test\.go$|Test\.java$/.test(f.path));
    const confTestFile = files.find(f => f.path.includes('conftest.py'));
    const pyprojectFile = files.find(f => f.path.endsWith('pyproject.toml'));
    const packageJsonFile = files.find(f => f.path.endsWith('package.json'));
    
    const patterns = {
      framework: null,
      testFiles: [],
      fixtures: [],
      examples: [],
      testCategories: {
        api: [],
        crud: [],
        auth: [],
        validation: [],
        permissions: []
      },
      assertionPatterns: [],
      setupPatterns: []
    };

    // Detect test framework - check config files first, then test files
    let frameworkDetected = false;
    
    // Check pyproject.toml for Python test frameworks
    if (!frameworkDetected && pyprojectFile) {
      const content = pyprojectFile.content;
      if (/\[tool\.pytest\]|\[tool\.pytest\.ini_options\]|pytest/.test(content)) {
        patterns.framework = 'pytest';
        frameworkDetected = true;
      } else if (/unittest/.test(content)) {
        patterns.framework = 'unittest';
        frameworkDetected = true;
      }
    }
    
    // Check package.json for JavaScript test frameworks
    if (!frameworkDetected && packageJsonFile) {
      try {
        const packageData = JSON.parse(packageJsonFile.content);
        const allDeps = {
          ...packageData.dependencies,
          ...packageData.devDependencies
        };
        
        if (allDeps['@playwright/test'] || allDeps['playwright']) {
          patterns.framework = 'playwright';
          frameworkDetected = true;
        } else if (allDeps['vitest']) {
          patterns.framework = 'vitest';
          frameworkDetected = true;
        } else if (allDeps['jest'] || allDeps['@jest/core']) {
          patterns.framework = 'jest';
          frameworkDetected = true;
        } else if (allDeps['mocha']) {
          patterns.framework = 'mocha';
          frameworkDetected = true;
        }
      } catch (e) {
        // Invalid JSON, continue to other detection methods
      }
    }
    
    // Check conftest.py for pytest
    if (!frameworkDetected && confTestFile && /import pytest|from pytest|@pytest\.fixture/.test(confTestFile.content)) {
      patterns.framework = 'pytest';
      frameworkDetected = true;
    }
    
    // Check test files themselves as fallback
    if (!frameworkDetected) {
      for (const file of testFiles) {
        if (/import pytest|from pytest|@pytest\.fixture/.test(file.content)) {
          patterns.framework = 'pytest';
          frameworkDetected = true;
          break;
        } else if (/from.*@playwright|import.*playwright/.test(file.content)) {
          patterns.framework = 'playwright';
          frameworkDetected = true;
          break;
        } else if (/describe\(|it\(|test\(/.test(file.content) && /jest|vitest/.test(file.content)) {
          patterns.framework = 'jest';
          frameworkDetected = true;
          break;
        } else if (/from unittest/.test(file.content)) {
          patterns.framework = 'unittest';
          frameworkDetected = true;
          break;
        }
      }
    }

    // Extract fixtures from conftest.py
    if (confTestFile) {
      const lines = confTestFile.content.split('\n');
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const fixtureMatch = line.match(/@pytest\.fixture(?:\([^)]*\))?\s*$/);
        if (fixtureMatch) {
          const nextLine = lines[i + 1];
          const funcMatch = nextLine?.match(/def\s+(\w+)\s*\(([^)]*)\)/);
          if (funcMatch) {
            const endLine = Math.min(lines.length, i + 10);
            patterns.fixtures.push({
              name: funcMatch[1],
              parameters: funcMatch[2],
              snippet: lines.slice(i, endLine).join('\n'),
              file: confTestFile.path
            });
          }
        }
      }
    }

    for (const file of testFiles) {
      const content = file.content;

      patterns.testFiles.push(file.path);

      // Extract test function examples with categorization
      const lines = content.split('\n');
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        // Python test functions (handle multi-line definitions)
        const defMatch = line.match(/def\s+(test_\w+)\s*\(/);
        if (defMatch) {
          const testName = defMatch[1];
          
          // Find the end of the function signature (look for ):)
          let signatureEnd = i;
          let params = '';
          for (let j = i; j < Math.min(lines.length, i + 10); j++) {
            params += lines[j];
            if (lines[j].includes(') ->') || lines[j].includes('):')) {
              signatureEnd = j;
              break;
            }
          }
          
          // Extract parameters from the full signature
          const fullSig = params.replace(/\r?\n/g, ' ');
          const paramMatch = fullSig.match(/def\s+test_\w+\s*\(([^)]*)\)/);
          const extractedParams = paramMatch ? paramMatch[1].trim() : '';
          
          const endLine = Math.min(lines.length, signatureEnd + 20);
          const snippet = lines.slice(i, endLine).join('\n');
          
          const testExample = {
            name: testName,
            parameters: extractedParams,
            file: file.path,
            snippet,
            lineNumber: i + 1
          };

          // Categorize tests
          if (testName.includes('create') || testName.includes('read') ||
              testName.includes('update') || testName.includes('delete')) {
            patterns.testCategories.crud.push(testExample);
          } else if (testName.includes('login') || testName.includes('auth') ||
                     testName.includes('token') || testName.includes('password') ||
                     testName.includes('recovery') || testName.includes('reset')) {
            patterns.testCategories.auth.push(testExample);
          } else if (testName.includes('permission') || testName.includes('privilege') ||
                     testName.includes('forbidden') || testName.includes('unauthorized') ||
                     testName.includes('enough_permissions') || testName.includes('not_enough')) {
            patterns.testCategories.permissions.push(testExample);
          } else if (testName.includes('invalid') || testName.includes('validation') ||
                     testName.includes('error') || testName.includes('not_found') ||
                     testName.includes('incorrect') || testName.includes('existing')) {
            patterns.testCategories.validation.push(testExample);
          } else if (file.path.includes('api') || file.path.includes('routes')) {
            patterns.testCategories.api.push(testExample);
          }

          // Add to general examples (limit to diverse set)
          if (patterns.examples.length < 8) {
            patterns.examples.push(testExample);
          }

          // Extract assertion patterns
          for (let j = signatureEnd + 1; j < endLine; j++) {
            const assertLine = lines[j];
            if (assertLine.includes('assert ') && patterns.assertionPatterns.length < 15) {
              patterns.assertionPatterns.push(assertLine.trim());
            }
          }
        }

        // JavaScript/TypeScript test functions
        const jsTestMatch = line.match(/(?:test|it)\(['"]([^'"]+)['"]/);
        if (jsTestMatch && patterns.examples.length < 8) {
          const endLine = Math.min(lines.length, i + 15);
          patterns.examples.push({
            name: jsTestMatch[1],
            file: file.path,
            snippet: lines.slice(i, endLine).join('\n'),
            lineNumber: i + 1
          });
        }

        // Go test functions
        const goTestMatch = line.match(/func\s+(Test\w+)\s*\(t\s+\*testing\.T\)/);
        if (goTestMatch && patterns.examples.length < 8) {
          const testName = goTestMatch[1];
          const endLine = Math.min(lines.length, i + 20);
          const snippet = lines.slice(i, endLine).join('\n');
          
          patterns.examples.push({
            name: testName,
            file: file.path,
            snippet,
            lineNumber: i + 1
          });
        }

        // Java JUnit test methods
        const javaTestMatch = line.match(/@Test/);
        if (javaTestMatch) {
          // Look for method definition in next few lines
          for (let j = i + 1; j < Math.min(lines.length, i + 5); j++) {
            const methodMatch = lines[j].match(/(?:public|private|protected)\s+void\s+(\w+)\s*\(/);
            if (methodMatch && patterns.examples.length < 8) {
              const testName = methodMatch[1];
              const endLine = Math.min(lines.length, i + 20);
              const snippet = lines.slice(i, endLine).join('\n');
              
              patterns.examples.push({
                name: testName,
                file: file.path,
                snippet,
                lineNumber: i + 1
              });
              break;
            }
          }
        }

        // Django test methods
        const djangoTestMatch = line.match(/def\s+(test_\w+)\s*\(self/);
        if (djangoTestMatch && file.path.includes('test')) {
          const testName = djangoTestMatch[1];
          const endLine = Math.min(lines.length, i + 20);
          const snippet = lines.slice(i, endLine).join('\n');
          
          const testExample = {
            name: testName,
            file: file.path,
            snippet,
            lineNumber: i + 1
          };

          // Categorize Django tests
          if (testName.includes('create') || testName.includes('read') ||
              testName.includes('update') || testName.includes('delete')) {
            patterns.testCategories.crud.push(testExample);
          } else if (testName.includes('login') || testName.includes('auth')) {
            patterns.testCategories.auth.push(testExample);
          } else if (file.path.includes('api')) {
            patterns.testCategories.api.push(testExample);
          }

          if (patterns.examples.length < 8) {
            patterns.examples.push(testExample);
          }
        }
      }

      // Extract setup/teardown patterns
      if (content.includes('beforeEach') || content.includes('afterEach')) {
        const setupMatch = content.match(/beforeEach\([^)]*\)\s*\{[^}]+\}/);
        if (setupMatch && patterns.setupPatterns.length < 3) {
          patterns.setupPatterns.push(setupMatch[0]);
        }
      }
    }

    return patterns;
  }

  /**
   * Extract code style patterns
   */
  extractStylePatterns(files) {
    const styles = {
      indentation: null,
      quotes: null,
      naming: {
        functions: [],
        classes: [],
        variables: []
      },
      imports: [],
      errorHandling: [],
      validation: []
    };

    // Analyze first few Python/JS/TS/Go/Java files for style
    const codeFiles = files.filter(f => /\.(py|js|ts|go|java)$/.test(f.path)).slice(0, 10);

    for (const file of codeFiles) {
      const lines = file.content.split('\n');
      
      // Detect indentation
      const indentedLine = lines.find(l => l.match(/^\s+\S/));
      if (indentedLine && !styles.indentation) {
        const spaces = indentedLine.match(/^(\s+)/)?.[1];
        styles.indentation = spaces?.includes('\t') ? 'tabs' : `${spaces?.length || 4} spaces`;
      }

      // Detect quote style
      const quoteLine = lines.find(l => l.includes('"') || l.includes("'"));
      if (quoteLine && !styles.quotes) {
        styles.quotes = quoteLine.includes('"') ? 'double' : 'single';
      }

      // Extract import patterns
      for (const line of lines.slice(0, 30)) {
        if (/^(?:from|import)\s+/.test(line) && styles.imports.length < 10) {
          styles.imports.push(line.trim());
        }
      }

      // Extract function names for naming convention
      // Python, JavaScript, TypeScript
      const funcMatches = file.content.matchAll(/(?:def|function|const)\s+([a-zA-Z_]\w+)/g);
      for (const match of funcMatches) {
        if (styles.naming.functions.length < 20) {
          styles.naming.functions.push(match[1]);
        }
      }

      // Go functions
      const goFuncMatches = file.content.matchAll(/func\s+(?:\([^)]+\)\s+)?([A-Za-z_]\w+)\s*\(/g);
      for (const match of goFuncMatches) {
        if (styles.naming.functions.length < 20) {
          styles.naming.functions.push(match[1]);
        }
      }

      // Java methods
      const javaMethodMatches = file.content.matchAll(/(?:public|private|protected)\s+(?:static\s+)?(?:\w+(?:<[^>]+>)?)\s+([a-z]\w+)\s*\(/g);
      for (const match of javaMethodMatches) {
        if (styles.naming.functions.length < 20) {
          styles.naming.functions.push(match[1]);
        }
      }

      // Extract class names
      const classMatches = file.content.matchAll(/class\s+([A-Z]\w+)/g);
      for (const match of classMatches) {
        if (styles.naming.classes.length < 20) {
          styles.naming.classes.push(match[1]);
        }
      }

      // Extract error handling patterns
      const errorLines = lines.filter(l => /try:|except|catch|throw|raise|HTTPException/.test(l));
      for (const line of errorLines.slice(0, 5)) {
        styles.errorHandling.push(line.trim());
      }

      // Extract validation patterns
      const validationLines = lines.filter(l => /Field\(|validator|@validates|zod\./.test(l));
      for (const line of validationLines.slice(0, 5)) {
        styles.validation.push(line.trim());
      }
    }

    return styles;
  }

  /**
   * Extract architecture patterns
   */
  extractArchitecturePatterns(files) {
    const architecture = {
      structure: {},
      layers: [],
      patterns: []
    };

    // Analyze directory structure
    const dirs = new Set();
    for (const file of files) {
      const parts = file.path.split('/');
      for (let i = 0; i < parts.length - 1; i++) {
        dirs.add(parts.slice(0, i + 1).join('/'));
      }
    }

    // Identify architectural layers
    const layerPatterns = {
      'API/Routes Layer': /(routes?|api|controllers?|endpoints?)\//,
      'Business Logic Layer': /(services?|use[-_]?cases?|domain)\//,
      'Data Access Layer': /(models?|repositories?|dao|entities?)\//,
      'Database Layer': /(migrations?|alembic|database|db)\//,
      'Utilities Layer': /(utils?|helpers?|lib|common)\//,
      'Configuration Layer': /(config|settings?)\//,
      'Middleware Layer': /(middleware|interceptors?)\//
    };

    for (const [layerName, pattern] of Object.entries(layerPatterns)) {
      const matchingDirs = Array.from(dirs).filter(d => pattern.test(d));
      if (matchingDirs.length > 0) {
        architecture.layers.push({
          name: layerName,
          directories: matchingDirs
        });
      }
    }

    // Identify design patterns
    if (files.some(f => /(repositories?|repo)\//i.test(f.path))) {
      architecture.patterns.push('Repository Pattern');
    }
    if (files.some(f => /factory/i.test(f.path))) {
      architecture.patterns.push('Factory Pattern');
    }
    if (files.some(f => /(services?|use[-_]?cases?)\//i.test(f.path))) {
      architecture.patterns.push('Service Layer Pattern');
    }
    if (files.some(f => f.content.includes('Depends(') || f.content.includes('@Injectable'))) {
      architecture.patterns.push('Dependency Injection');
    }

    // Analyze file organization
    architecture.structure = {
      totalDirectories: dirs.size,
      mainDirectories: Array.from(dirs).filter(d => !d.includes('/')).sort(),
      deepestLevel: Math.max(...Array.from(dirs).map(d => d.split('/').length))
    };

    return architecture;
  }

  /**
   * Main analysis function
   */
  analyze(repoData) {
    console.log('🔍 Analyzing code patterns for Bob skills...');

    const { repoInfo, files } = repoData;

    // Detect languages
    const languages = new Set();
    files.forEach(file => {
      const lang = this.detectLanguage(file.path);
      if (lang !== 'Unknown') languages.add(lang);
    });

    const frameworks = this.detectFrameworks(files);
    const databases = this.detectDatabases(files);
    const endpointPatterns = this.extractEndpointPatterns(files);
    const modelPatterns = this.extractModelPatterns(files);
    const testPatterns = this.extractTestPatterns(files);
    const stylePatterns = this.extractStylePatterns(files);
    const architecturePatterns = this.extractArchitecturePatterns(files);

    console.log(`   Languages: ${Array.from(languages).join(', ')}`);
    console.log(`   Frameworks: ${frameworks.join(', ') || 'None detected'}`);
    console.log(`   Endpoint patterns: ${endpointPatterns.length}`);
    console.log(`   Model patterns: ${modelPatterns.length}`);
    console.log(`   Test patterns: ${testPatterns.examples.length}`);

    return {
      repoInfo,
      languages: Array.from(languages),
      frameworks,
      databases,
      endpointPatterns,
      modelPatterns,
      testPatterns,
      stylePatterns,
      architecturePatterns,
      stats: repoData.stats
    };
  }
}

module.exports = PatternEngine;

// Made with Bob
