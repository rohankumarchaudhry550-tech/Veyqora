// server/github.js - GitHub Repository Creator & Multi-File Commit Engine
// Uses GitHub REST API v3 to authenticate, create repositories, and commit full Flutter + Node.js codebases

export async function pushProjectToGitHub({ token, repoName, description, isPrivate = false, files = {} }) {
  if (!token) {
    throw new Error('GitHub Personal Access Token is required to push repository.');
  }

  const cleanRepoName = (repoName || 'veyqora-generated-app').replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();

  // 1. Get authenticated user info
  const userRes = await fetch('https://api.github.com/user', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'Veyqora-Platform',
    },
  });

  if (!userRes.ok) {
    const errData = await userRes.json().catch(() => ({}));
    throw new Error(errData.message || 'Invalid GitHub token. Please verify token permissions (repo scope required).');
  }

  const userData = await userRes.json();
  const username = userData.login;

  // 2. Check if repository already exists or create new
  let repoUrl = `https://github.com/${username}/${cleanRepoName}`;
  const checkRepo = await fetch(`https://api.github.com/repos/${username}/${cleanRepoName}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'Veyqora-Platform',
    },
  });

  if (checkRepo.status === 404) {
    // Create new repo
    const createRes = await fetch('https://api.github.com/user/repos', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'Veyqora-Platform',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: cleanRepoName,
        description: description || 'Synthesized natively with Veyqora Android Studio (Prompt-to-Android 15)',
        private: isPrivate,
        auto_init: true,
      }),
    });

    if (!createRes.ok) {
      const err = await createRes.json().catch(() => ({}));
      throw new Error(`Failed to create repository: ${err.message || 'Check account repository limits.'}`);
    }
    const createdRepo = await createRes.json();
    repoUrl = createdRepo.html_url;
  }

  // 3. Commit/Push each file to repo
  const pushedFiles = [];
  const errors = [];

  for (const [filePath, content] of Object.entries(files)) {
    try {
      // Check if file exists to get SHA for update
      let sha = null;
      const getFile = await fetch(`https://api.github.com/repos/${username}/${cleanRepoName}/contents/${filePath}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'Veyqora-Platform',
        },
      });

      if (getFile.ok) {
        const fileData = await getFile.json();
        sha = fileData.sha;
      }

      // Base64 encode file content
      const contentBase64 = Buffer.from(content, 'utf8').toString('base64');

      const commitRes = await fetch(`https://api.github.com/repos/${username}/${cleanRepoName}/contents/${filePath}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'Veyqora-Platform',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `feat: add ${filePath} via Veyqora AI Engine`,
          content: contentBase64,
          sha: sha || undefined,
        }),
      });

      if (commitRes.ok) {
        pushedFiles.push(filePath);
      } else {
        const err = await commitRes.json().catch(() => ({}));
        errors.push(`${filePath}: ${err.message || 'Commit rejected'}`);
      }
    } catch (e) {
      errors.push(`${filePath}: ${e.message}`);
    }
  }

  return {
    success: true,
    repoUrl,
    repoName: cleanRepoName,
    username,
    pushedFilesCount: pushedFiles.length,
    pushedFiles,
    errors: errors.length > 0 ? errors : undefined,
    message: `Successfully pushed ${pushedFiles.length} project files to GitHub!`
  };
}
