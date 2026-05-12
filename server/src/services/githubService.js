import axios from 'axios';

export async function fetchGitHubStats(repoPath) {
  const token = process.env.GITHUB_TOKEN;
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const { data } = await axios.get(`https://api.github.com/repos/${repoPath}`, { headers });

  return {
    stars: data.stargazers_count,
    forks: data.forks_count,
    watchers: data.subscribers_count,
    openIssues: data.open_issues_count,
    avatarUrl: data.owner?.avatar_url,
    description: data.description,
    homepage: data.homepage,
    htmlUrl: data.html_url
  };
}
