const axios = require('axios');

/**
 * RepoFetcher - Fetches repository contents from GitHub
 */
class RepoFetcher {
  constructor() {
    this.githubToken = process.env.GITHUB_TOKEN;
    this.apiBase = 'https://api.github.com';
  }

  /**
   * Parse GitHub URL to extract owner and repo
   * @param {string} url - GitHub repository URL
   * @returns {Object} - { owner, repo }
   */
  parseGitHubUrl(url) {
    const patterns = [
      /github\.com\/([^\/]+)\/([^\/]+)/,
      /^([^\/]+)\/([^\/]+)$/
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) {
        return {
          owner: match[1],
          repo: match[2].replace(/\.git$/, '')
        };
      }
    }

    throw new Error('Invalid GitHub URL format');
  }

  /**
   * Get repository information
   * @param {string} owner - Repository owner
   * @param {string} repo - Repository name
   * @returns {Object} - Repository metadata
   */
  async getRepoInfo(owner, repo) {
    try {
      const headers = this.githubToken 
        ? { Authorization: `token ${this.githubToken}` }
        : {};

      const response = await axios.get(
        `${this.apiBase}/repos/${owner}/${repo}`,
        { headers }
      );

      return {
        name: response.data.name,
        fullName: response.data.full_name,
        description: response.data.description,
        language: response.data.language,
        stars: response.data.stargazers_count,
        defaultBranch: response.data.default_branch,
        topics: response.data.topics || []
      };
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('Repository not found');
      }
      throw new Error(`Failed to fetch repository info: ${error.message}`);
    }
  }

  /**
   * Get repository tree (file structure)
   * @param {string} owner - Repository owner
   * @param {string} repo - Repository name
   * @param {string} branch - Branch name
   * @returns {Array} - Array of file objects
   */
  async getRepoTree(owner, repo, branch = 'main') {
    try {
      const headers = this.githubToken 
        ? { Authorization: `token ${this.githubToken}` }
        : {};

      const response = await axios.get(
        `${this.apiBase}/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`,
        { headers }
      );

      return response.data.tree.filter(item => item.type === 'blob');
    } catch (error) {
      // Try 'master' branch if 'main' fails
      if (branch === 'main') {
        return this.getRepoTree(owner, repo, 'master');
      }
      throw new Error(`Failed to fetch repository tree: ${error.message}`);
    }
  }

  /**
   * Filter important files based on patterns
   * @param {Array} files - Array of file objects
   * @returns {Array} - Filtered array of important files
   */
  filterImportantFiles(files) {
    const importantPatterns = [
      // Backend patterns
      /\.(py|js|ts|java|go|rb|php|cs|cpp|c|h|hpp)$/,
      // Config files
      /^(package\.json|pyproject\.toml|requirements\.txt|Cargo\.toml|go\.mod|pom\.xml|build\.gradle)$/,
      // API/Route files
      /(routes?|api|controllers?|handlers?|endpoints?)\//,
      // Models/Schemas
      /(models?|schemas?|entities?)\//,
      // Services/Utils
      /(services?|utils?|helpers?|lib)\//,
      // Database
      /(migrations?|alembic|database|db)\//,
      // Docker/Deploy
      /^(Dockerfile|docker-compose\.yml|\.env\.example)$/,
      // Documentation
      /^(README\.md|API\.md|CONTRIBUTING\.md)$/
    ];

    const excludePatterns = [
      /node_modules\//,
      /venv\//,
      /\.venv\//,
      /__pycache__\//,
      /dist\//,
      /build\//,
      /\.git\//,
      /\.next\//,
      /coverage\//,
      /\.pytest_cache\//,
      /\.idea\//,
      /\.vscode\//,
      /\.(min\.js|min\.css|map)$/,
      /\.(png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot)$/
    ];

    return files.filter(file => {
      // Exclude unwanted files
      if (excludePatterns.some(pattern => pattern.test(file.path))) {
        return false;
      }

      // Include important files
      return importantPatterns.some(pattern => pattern.test(file.path));
    });
  }
  
  /**
   * Prioritize files to ensure critical files are included within the limit
   * @param {Array} files - Array of file objects
   * @param {number} maxFiles - Maximum number of files to return
   * @returns {Array} - Prioritized array of files
   */
  prioritizeFiles(files, maxFiles) {
    // Define priority groups (higher priority = fetched first)
    const priorityGroups = {
      critical: [],      // Priority 1: Config files, conftest.py
      testFiles: [],     // Priority 2: Test files
      backend: [],       // Priority 3: Backend app files
      other: []          // Priority 4: Everything else
    };
    
    for (const file of files) {
      // Priority 1: Critical config files and conftest.py
      if (/^(package\.json|pyproject\.toml|requirements\.txt|go\.mod|pom\.xml|build\.gradle)$/.test(file.path) ||
          file.path.includes('conftest.py')) {
        priorityGroups.critical.push(file);
      }
      // Priority 2: Test files
      else if (/test.*\.(py|js|ts|go|java)$|\.test\.|\.spec\.|_test\.go$|Test\.java$|\/tests?\//i.test(file.path)) {
        priorityGroups.testFiles.push(file);
      }
      // Priority 3: Backend app files (routes, models, services, etc.)
      else if (/backend\/app\//i.test(file.path) ||
               /(routes?|api|models?|schemas?|services?|controllers?|handlers?)\//i.test(file.path) ||
               /\.(go|java)$/.test(file.path)) {
        priorityGroups.backend.push(file);
      }
      // Priority 4: Everything else
      else {
        priorityGroups.other.push(file);
      }
    }
    
    // Combine in priority order and limit to maxFiles
    const prioritized = [
      ...priorityGroups.critical,
      ...priorityGroups.testFiles,
      ...priorityGroups.backend,
      ...priorityGroups.other
    ];
    
    return prioritized.slice(0, maxFiles);
  }

  /**
   * Get file content from GitHub
   * @param {string} owner - Repository owner
   * @param {string} repo - Repository name
   * @param {string} path - File path
   * @param {string} branch - Branch name
   * @returns {string} - File content
   */
  async getFileContent(owner, repo, path, branch = 'main') {
    try {
      const headers = this.githubToken 
        ? { Authorization: `token ${this.githubToken}` }
        : {};

      const response = await axios.get(
        `${this.apiBase}/repos/${owner}/${repo}/contents/${path}?ref=${branch}`,
        { headers }
      );

      // Decode base64 content
      const content = Buffer.from(response.data.content, 'base64').toString('utf-8');
      return content;
    } catch (error) {
      console.warn(`Failed to fetch ${path}: ${error.message}`);
      return null;
    }
  }

  /**
   * Fetch repository with all important files
   * @param {string} githubUrl - GitHub repository URL
   * @param {number} maxFiles - Maximum number of files to fetch
   * @returns {Object} - Repository data with files
   */
  async fetchRepository(githubUrl, maxFiles = 50) {
    console.log(`📥 Fetching repository: ${githubUrl}`);

    // Parse URL
    const { owner, repo } = this.parseGitHubUrl(githubUrl);
    console.log(`   Owner: ${owner}, Repo: ${repo}`);

    // Get repo info
    const repoInfo = await this.getRepoInfo(owner, repo);
    console.log(`   Language: ${repoInfo.language}, Stars: ${repoInfo.stars}`);

    // Get file tree
    const allFiles = await this.getRepoTree(owner, repo, repoInfo.defaultBranch);
    console.log(`   Total files: ${allFiles.length}`);

    // Filter important files
    const importantFiles = this.filterImportantFiles(allFiles);
    console.log(`   Important files: ${importantFiles.length}`);

    // Prioritize and limit number of files
    const filesToFetch = this.prioritizeFiles(importantFiles, maxFiles);
    console.log(`   Fetching: ${filesToFetch.length} files (prioritized)`);

    // Fetch file contents
    const filesWithContent = [];
    for (const file of filesToFetch) {
      const content = await this.getFileContent(
        owner,
        repo,
        file.path,
        repoInfo.defaultBranch
      );

      if (content) {
        filesWithContent.push({
          path: file.path,
          content: content,
          size: file.size
        });
      }

      // Rate limiting - small delay between requests
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    console.log(`✅ Successfully fetched ${filesWithContent.length} files`);

    return {
      repoInfo,
      files: filesWithContent,
      stats: {
        totalFiles: allFiles.length,
        importantFiles: importantFiles.length,
        fetchedFiles: filesWithContent.length
      }
    };
  }
}

module.exports = RepoFetcher;

// Made with Bob
