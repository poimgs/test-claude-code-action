# Claude Code Action Setup Guide

This guide will help you set up Claude Code Action to automatically handle GitHub issues and respond to pull request discussions.

## Table of Contents
- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Setup Instructions](#setup-instructions)
- [How It Works](#how-it-works)
- [Usage Examples](#usage-examples)
- [Troubleshooting](#troubleshooting)

## Overview

This project is configured with Claude Code Action to provide automated AI assistance for:

1. **Automatic Issue Handling**: Claude automatically picks up issues labeled with "claude" and creates pull requests to resolve them
2. **PR Discussion Responses**: Claude responds to comments in pull requests when mentioned with `@claude` or `/claude`

## Prerequisites

Before setting up Claude Code Action, you need:

1. **GitHub Repository Access**: Admin access to your repository
2. **Anthropic API Key**: An API key from Anthropic (or AWS Bedrock/Google Vertex AI credentials)
3. **GitHub Permissions**: The workflows need appropriate permissions to create branches, PRs, and comments

## Setup Instructions

### Option 1: Quick Setup (Recommended)

If you have Claude Code installed locally:

1. Open Claude Code in your terminal
2. Run the command:
   ```
   /install-github-app
   ```
3. Follow the guided setup process
4. The setup will automatically configure GitHub app and secrets

### Option 2: Manual Setup

#### Step 1: Get an Anthropic API Key

1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Sign in or create an account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (it starts with `sk-ant-`)

#### Step 2: Add API Key to GitHub Secrets

1. Go to your GitHub repository
2. Click on **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Name: `ANTHROPIC_API_KEY`
5. Value: Paste your Anthropic API key
6. Click **Add secret**

**Note**: The workflows use `${{ secrets.GITHUB_TOKEN }}` which is automatically provided by GitHub Actions. You don't need to create this secret manually.

#### Step 3: Verify Workflow Files

The following workflow files should be in your repository:

- `.github/workflows/claude-issue-handler.yml` - Handles new issues
- `.github/workflows/claude-pr-discussion.yml` - Responds to PR comments

#### Step 4: Push Changes

Push the workflow files to your repository:

```bash
git add .github/
git commit -m "Add Claude Code Action workflows"
git push
```

#### Step 5: Enable GitHub Actions

1. Go to your repository on GitHub
2. Click on the **Actions** tab
3. If prompted, enable GitHub Actions for the repository

## How It Works

### Issue Handling Workflow

**Trigger**: When an issue is opened or labeled with "claude"

**What Claude Does**:
1. Reads and analyzes the issue description
2. Explores the codebase to understand current implementation
3. Implements the requested feature or fix
4. Runs tests and linting
5. Creates a pull request with the changes
6. References the original issue in the PR

**Workflow File**: [.github/workflows/claude-issue-handler.yml](.github/workflows/claude-issue-handler.yml)

### PR Discussion Workflow

**Trigger**: When someone comments on a PR with `@claude` or `/claude`

**What Claude Does**:
1. Reads the comment and PR context
2. Reviews the relevant code
3. Performs the requested action (answer question, make changes, etc.)
4. Responds with a comment explaining what was done

**Workflow File**: [.github/workflows/claude-pr-discussion.yml](.github/workflows/claude-pr-discussion.yml)

## Usage Examples

### Example 1: Creating an Issue for Claude

Use the "Claude Task" issue template:

1. Go to **Issues** → **New Issue**
2. Select **Claude Task** template
3. Fill in the details:
   ```
   Task Type: Feature Request

   Description:
   Add a dark mode toggle button to the header. The button should:
   - Toggle between light and dark themes
   - Save the preference in localStorage
   - Apply the theme immediately without page reload

   Acceptance Criteria:
   - [ ] Toggle button is visible in the header
   - [ ] Theme persists across page reloads
   - [ ] Smooth transition between themes
   ```
4. Submit the issue
5. Claude will automatically pick it up and create a PR

### Example 2: Interacting with Claude in a PR

Once a PR is created, you can interact with Claude:

**Ask a question**:
```
@claude Can you explain why you chose to use useContext instead of prop drilling?
```

**Request changes**:
```
@claude Please add error handling for the API call in UserProfile.jsx
```

**Request a review**:
```
@claude Can you review the performance implications of this change?
```

**Request improvements**:
```
/claude Please add JSDoc comments to all exported functions
```

### Example 3: Manual Label Trigger

If you have an existing issue:

1. Open the issue
2. Add the label "claude"
3. Claude will pick it up and start working on it

## Configuration Options

### Customizing Claude's Behavior

You can modify the workflow files to customize Claude's behavior:

#### Change the AI Model

Edit the `claude_args` section:
```yaml
claude_args: |
  --model claude-sonnet-4-5-20250929  # Change to opus for more complex tasks
```

#### Restrict Tool Access

Limit what commands Claude can run:
```yaml
claude_args: |
  --allowedTools "Read,Write,Edit,Glob,Grep"  # Remove Bash access
```

#### Modify Trigger Phrases

Change what triggers Claude in PR comments:
```yaml
if: |
  contains(github.event.comment.body, '@claude') ||
  contains(github.event.comment.body, '/ai') ||
  contains(github.event.comment.body, '/review')
```

### Alternative Authentication Methods

#### Using AWS Bedrock

Replace the `anthropic_api_key` with:
```yaml
with:
  aws_region: us-west-2
  aws_access_key_id: ${{ secrets.AWS_ACCESS_KEY_ID }}
  aws_secret_access_key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
```

#### Using Google Vertex AI

Replace the `anthropic_api_key` with:
```yaml
with:
  vertex_project_id: ${{ secrets.VERTEX_PROJECT_ID }}
  vertex_region: us-central1
```

## Troubleshooting

### Workflow Not Triggering

**Problem**: Issue is created but Claude doesn't respond

**Solutions**:
1. Check if the issue has the "claude" label
2. Verify GitHub Actions are enabled for your repository
3. Check the Actions tab for any error messages
4. Ensure the `ANTHROPIC_API_KEY` secret is set correctly

### Authentication Errors

**Problem**: "Authentication failed" or "Claude Code is not installed on this repository" in workflow logs

**Solutions**:
1. Verify your API key is correct and active
2. Check that the secret name matches exactly: `ANTHROPIC_API_KEY`
3. Ensure your API key has sufficient credits
4. Make sure both `anthropic_api_key` and `github_token` are specified in the workflow
5. If you see "Claude Code is not installed" error, this means you need to provide the `github_token` parameter (already configured in the workflows)

### Permission Errors

**Problem**: "Permission denied" errors in workflow

**Solutions**:
1. Check workflow permissions in the YAML file
2. Ensure the repository allows GitHub Actions to create PRs
3. Go to **Settings** → **Actions** → **General** → **Workflow permissions**
4. Select "Read and write permissions"

### Claude Not Responding to PR Comments

**Problem**: Mentioning @claude in PR doesn't trigger a response

**Solutions**:
1. Make sure you're using the exact trigger phrase (`@claude` or `/claude`)
2. Verify the PR discussion workflow is enabled
3. Check that the comment is on a pull request, not an issue
4. Review the Actions tab for any workflow errors

### Rate Limiting

**Problem**: Workflows are rate limited

**Solutions**:
1. Add delays between API calls in the workflow
2. Consider using GitHub App authentication instead of PAT
3. Check your Anthropic API rate limits

## Best Practices

### Writing Effective Issue Descriptions

For best results, make your issues:
- **Specific**: Clearly describe what needs to be done
- **Contextual**: Provide background and reasoning
- **Measurable**: Include acceptance criteria
- **Complete**: Mention all files or components affected

**Good Example**:
```markdown
Add input validation to the login form in src/components/Login.jsx

The email field should validate for:
- Proper email format (user@domain.com)
- Not empty

The password field should validate for:
- Minimum 8 characters
- At least one number
- Not empty

Show error messages below each field when validation fails.
```

**Poor Example**:
```markdown
Fix the login form
```

### Interacting with Claude in PRs

- **Be specific** about what you want
- **Provide context** if the request is complex
- **Use clear language** instead of ambiguous requests
- **One request per comment** for clarity

### Security Considerations

- **Never commit secrets**: Don't include API keys or credentials in issues or code
- **Review PRs carefully**: Always review Claude's changes before merging
- **Limit tool access**: Restrict Claude to only necessary tools
- **Use branch protection**: Require reviews before merging Claude's PRs

## Cost Considerations

- Each issue Claude handles uses API credits
- Monitor your Anthropic usage in the console
- Consider setting up usage alerts
- Use the issue template to help users create well-defined issues (reduces iterations)

## Additional Resources

- [Claude Code Action GitHub Repository](https://github.com/anthropics/claude-code-action)
- [Claude Code Action Documentation](https://github.com/anthropics/claude-code-action/tree/main/docs)
- [Anthropic API Documentation](https://docs.anthropic.com/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

## Support

If you encounter issues:

1. Check the [troubleshooting section](#troubleshooting)
2. Review workflow logs in the Actions tab
3. Consult the [Claude Code Action FAQ](https://github.com/anthropics/claude-code-action/blob/main/docs/faq.md)
4. Open an issue in the [Claude Code Action repository](https://github.com/anthropics/claude-code-action/issues)

---

**Happy coding with Claude!** 🤖
