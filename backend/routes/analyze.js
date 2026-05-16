const express = require('express');
const router = express.Router();
const RepoFetcher = require('../services/repoFetcher');
const PatternEngine = require('../services/patternEngine');
const OutputBuilder = require('../services/outputBuilder');

/**
 * POST /api/analyze
 * Analyze a GitHub repository and generate Bob skills
 * 
 * Request body:
 * {
 *   "githubUrl": "https://github.com/owner/repo",
 *   "maxFiles": 50 (optional)
 * }
 */
router.post('/', async (req, res) => {
  const startTime = Date.now();
  
  try {
    const { githubUrl, maxFiles = 50 } = req.body;

    // Validate input
    if (!githubUrl) {
      return res.status(400).json({
        error: 'Missing required field: githubUrl',
        example: {
          githubUrl: 'https://github.com/owner/repo',
          maxFiles: 50
        }
      });
    }

    console.log('\n' + '='.repeat(60));
    console.log('🚀 Starting repository analysis');
    console.log('='.repeat(60));
    console.log(`URL: ${githubUrl}`);
    console.log(`Max files: ${maxFiles}`);
    console.log('');

    // Step 1: Fetch repository
    const repoFetcher = new RepoFetcher();
    let repoData;
    
    try {
      repoData = await repoFetcher.fetchRepository(githubUrl, maxFiles);
    } catch (error) {
      console.error('❌ Repository fetch failed:', error.message);
      return res.status(400).json({
        error: 'Failed to fetch repository',
        details: error.message,
        hint: 'Make sure the repository URL is correct and publicly accessible'
      });
    }

    // Step 2: Analyze patterns
    const patternEngine = new PatternEngine();
    let analysis;
    
    try {
      analysis = patternEngine.analyze(repoData);
    } catch (error) {
      console.error('❌ Pattern analysis failed:', error.message);
      return res.status(500).json({
        error: 'Failed to analyze patterns',
        details: error.message
      });
    }

    // Step 3: Build output
    const outputBuilder = new OutputBuilder();
    let outputPackage;
    
    try {
      outputPackage = await outputBuilder.buildZipPackage(analysis);
    } catch (error) {
      console.error('❌ Output generation failed:', error.message);
      return res.status(500).json({
        error: 'Failed to generate output',
        details: error.message
      });
    }

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    
    console.log('\n' + '='.repeat(60));
    console.log('✅ Analysis complete!');
    console.log('='.repeat(60));
    console.log(`Duration: ${duration}s`);
    console.log(`Files analyzed: ${analysis.stats.fetchedFiles}`);
    console.log(`Endpoints found: ${analysis.endpointPatterns?.length || 0}`);
    console.log(`Models found: ${analysis.modelPatterns?.length || 0}`);
    console.log('');

    // Send ZIP file as response
    res.set({
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${outputPackage.filename}"`,
      'X-Skill-Name': analysis.repoInfo.name,
      'X-Analysis-Duration': duration,
      'X-Files-Analyzed': analysis.stats.fetchedFiles.toString()
    });

    res.send(outputPackage.buffer);

  } catch (error) {
    console.error('❌ Unexpected error:', error);
    res.status(500).json({
      error: 'Internal server error',
      details: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

/**
 * POST /api/analyze/preview
 * Get analysis preview without generating ZIP
 * 
 * Request body:
 * {
 *   "githubUrl": "https://github.com/owner/repo",
 *   "maxFiles": 50 (optional)
 * }
 */
router.post('/preview', async (req, res) => {
  try {
    const { githubUrl, maxFiles = 50 } = req.body;

    if (!githubUrl) {
      return res.status(400).json({
        error: 'Missing required field: githubUrl'
      });
    }

    console.log(`\n🔍 Preview analysis for: ${githubUrl}`);

    // Fetch and analyze
    const repoFetcher = new RepoFetcher();
    const repoData = await repoFetcher.fetchRepository(githubUrl, maxFiles);
    
    const patternEngine = new PatternEngine();
    const analysis = patternEngine.analyze(repoData);

    // Return analysis summary
    res.json({
      success: true,
      repository: {
        name: analysis.repoInfo.name,
        fullName: analysis.repoInfo.fullName,
        description: analysis.repoInfo.description,
        language: analysis.repoInfo.language,
        stars: analysis.repoInfo.stars
      },
      analysis: {
        languages: analysis.languages,
        frameworks: analysis.frameworks,
        databases: analysis.databases,
        endpointCount: analysis.endpointPatterns?.length || 0,
        modelCount: analysis.modelPatterns?.length || 0,
        testCount: analysis.testPatterns?.examples?.length || 0,
        architecturePatterns: analysis.architecturePatterns?.patterns || []
      },
      stats: analysis.stats
    });

  } catch (error) {
    console.error('❌ Preview failed:', error.message);
    res.status(500).json({
      error: 'Failed to generate preview',
      details: error.message
    });
  }
});

/**
 * GET /api/analyze/status
 * Check service status and configuration
 */
router.get('/status', (req, res) => {
  const hasGithubToken = !!process.env.GITHUB_TOKEN;
  
  res.json({
    status: 'operational',
    version: '1.0.0',
    features: {
      githubToken: hasGithubToken,
      maxFilesDefault: 50,
      supportedLanguages: [
        'Python',
        'JavaScript',
        'TypeScript',
        'Java',
        'Go',
        'Ruby',
        'PHP',
        'C#',
        'C++',
        'Rust'
      ]
    },
    endpoints: {
      analyze: 'POST /api/analyze',
      preview: 'POST /api/analyze/preview',
      status: 'GET /api/analyze/status'
    },
    note: hasGithubToken 
      ? 'GitHub token configured - higher rate limits available'
      : 'No GitHub token - using anonymous access with lower rate limits'
  });
});

module.exports = router;

// Made with Bob
