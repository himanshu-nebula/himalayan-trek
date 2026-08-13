#!/usr/bin/env node

/**
 * Automated test runner with error reporting for Claude Code
 * Runs after every code change to validate the application
 */

import { execSync } from 'child_process';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

const REPORTS_DIR = './test-reports';
const CLAUDE_REPORT_FILE = './CLAUDE_TEST_REPORT.md';

// Ensure reports directory exists
if (!existsSync(REPORTS_DIR)) {
  mkdirSync(REPORTS_DIR, { recursive: true });
}

async function runTests() {
  console.log('🔍 Running automated tests after code changes...\n');

  const results = {
    timestamp: new Date().toISOString(),
    tests: [],
    overallStatus: 'PASS',
    errors: [],
    summary: {}
  };

  // Test 1: TypeScript Type Checking
  console.log('1️⃣ Running TypeScript type checking...');
  try {
    execSync('npm run check-types', { stdio: 'pipe' });
    results.tests.push({
      name: 'TypeScript Type Checking',
      status: 'PASS',
      message: 'All types are valid'
    });
    console.log('✅ TypeScript: PASS\n');
  } catch (error) {
    results.overallStatus = 'FAIL';
    const errorMessage = error.stdout?.toString() || error.stderr?.toString() || error.message;
    results.tests.push({
      name: 'TypeScript Type Checking',
      status: 'FAIL',
      message: errorMessage
    });
    results.errors.push(`TypeScript Error:\n${errorMessage}`);
    console.log('❌ TypeScript: FAIL\n');
  }

  // Test 2: ESLint
  console.log('2️⃣ Running ESLint...');
  try {
    execSync('npm run lint', { stdio: 'pipe' });
    results.tests.push({
      name: 'ESLint',
      status: 'PASS',
      message: 'No linting errors'
    });
    console.log('✅ ESLint: PASS\n');
  } catch (error) {
    const errorMessage = error.stdout?.toString() || error.stderr?.toString() || error.message;
    // ESLint warnings don't fail the build, only errors do
    if (error.status === 1) {
      results.overallStatus = 'FAIL';
      results.tests.push({
        name: 'ESLint',
        status: 'FAIL',
        message: errorMessage
      });
      results.errors.push(`ESLint Error:\n${errorMessage}`);
      console.log('❌ ESLint: FAIL\n');
    } else {
      results.tests.push({
        name: 'ESLint',
        status: 'WARN',
        message: errorMessage
      });
      console.log('⚠️ ESLint: WARNINGS\n');
    }
  }

  // Test 3: Build Test
  console.log('3️⃣ Testing build process...');
  try {
    execSync('npm run build', { stdio: 'pipe' });
    results.tests.push({
      name: 'Build Process',
      status: 'PASS',
      message: 'Application builds successfully'
    });
    console.log('✅ Build: PASS\n');
  } catch (error) {
    results.overallStatus = 'FAIL';
    const errorMessage = error.stdout?.toString() || error.stderr?.toString() || error.message;
    results.tests.push({
      name: 'Build Process',
      status: 'FAIL',
      message: errorMessage
    });
    results.errors.push(`Build Error:\n${errorMessage}`);
    console.log('❌ Build: FAIL\n');
  }

  // Test 4: Playwright E2E Tests
  console.log('4️⃣ Running Playwright E2E tests...');
  try {
    execSync('npm run test-e2e', { stdio: 'pipe' });
    results.tests.push({
      name: 'Playwright E2E Tests',
      status: 'PASS',
      message: 'All E2E tests pass'
    });
    console.log('✅ Playwright: PASS\n');
  } catch (error) {
    results.overallStatus = 'FAIL';
    const errorMessage = error.stdout?.toString() || error.stderr?.toString() || error.message;
    results.tests.push({
      name: 'Playwright E2E Tests',
      status: 'FAIL',
      message: errorMessage
    });
    results.errors.push(`E2E Test Error:\n${errorMessage}`);
    console.log('❌ Playwright: FAIL\n');
  }

  // Generate summary
  const passCount = results.tests.filter(t => t.status === 'PASS').length;
  const failCount = results.tests.filter(t => t.status === 'FAIL').length;
  const warnCount = results.tests.filter(t => t.status === 'WARN').length;

  results.summary = {
    total: results.tests.length,
    passed: passCount,
    failed: failCount,
    warnings: warnCount
  };

  // Generate Claude Code report
  generateClaudeReport(results);

  // Print final summary
  console.log('📊 TEST SUMMARY');
  console.log('================');
  console.log(`Overall Status: ${results.overallStatus}`);
  console.log(`Tests: ${passCount}✅ ${failCount}❌ ${warnCount}⚠️`);

  if (results.overallStatus === 'FAIL') {
    console.log('\n🚨 CRITICAL: Tests failed! Check CLAUDE_TEST_REPORT.md for details.');
    process.exit(1);
  } else {
    console.log('\n🎉 All tests passed!');
  }
}

function generateClaudeReport(results) {
  const report = `# 🤖 Claude Code Test Report

> **Last Updated:** ${results.timestamp}
> **Overall Status:** ${results.overallStatus === 'PASS' ? '🟢 PASS' : '🔴 FAIL'}

## 📊 Summary
- **Total Tests:** ${results.summary.total}
- **Passed:** ${results.summary.passed} ✅
- **Failed:** ${results.summary.failed} ❌
- **Warnings:** ${results.summary.warnings} ⚠️

## 🧪 Test Results

${results.tests.map(test => `
### ${test.status === 'PASS' ? '✅' : test.status === 'FAIL' ? '❌' : '⚠️'} ${test.name}
**Status:** ${test.status}
${test.status !== 'PASS' ? '```\\n' + test.message + '\\n```' : '**Result:** ' + test.message}
`).join('\n')}

${results.errors.length > 0 ? `
## 🚨 Critical Errors

${results.errors.map(error => '```\\n' + error + '\\n```').join('\n')}

## 🔧 Action Required

Claude Code should address these errors before making further changes:

${results.errors.map((_, index) => `${index + 1}. Fix the error shown above`).join('\n')}
` : '## ✨ All Tests Passing\n\nNo action required. The codebase is stable.'}

---
*This report was generated automatically after code changes.*
*File: \`${CLAUDE_REPORT_FILE}\`*
`;

  writeFileSync(CLAUDE_REPORT_FILE, report);
  console.log(`📄 Report saved to: ${CLAUDE_REPORT_FILE}`);
}

// Run tests
runTests().catch(error => {
  console.error('💥 Test runner failed:', error);
  process.exit(1);
});