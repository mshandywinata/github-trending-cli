# GitHub Trending CLI

A command-line interface (CLI) tool that interacts with the GitHub API to retrieve and display trending repositories. Filter by time range, programming language, and number of results — all from your terminal.

> Built as a solution for [roadmap.sh - GitHub Trending CLI](https://roadmap.sh/projects/github-trending-cli) project.

## Features

- Fetch trending GitHub repositories sorted by star count
- Filter by time range — `day`, `week`, `month`, or `year`
- Filter by programming language (e.g., `python`, `javascript`, `go`)
- Control how many repositories to display (1–100)
- Robust error handling for network issues, rate limits, and invalid input
- Built-in help with `--help`

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher (uses native `fetch`)

## Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/github-trending-cli.git
cd github-trending-cli

# Install globally via npm link
npm link
```

After linking, the `github-trending` command will be available globally in your terminal.

### Run without installing globally

```bash
node src/index.js [options]
```

## Usage

```bash
github-trending [options]
```

### Options

| Flag                  | Description                                      | Default        |
| --------------------- | ------------------------------------------------ | -------------- |
| `--duration <period>` | Time range: `day`, `week`, `month`, `year`       | `week`         |
| `--limit <number>`    | Number of repositories to display (1–100)        | `10`           |
| `--language <lang>`   | Programming language filter                      | `javascript`   |
| `--help`, `-h`        | Show help message                                | —              |

### Examples

```bash
# Show top 10 trending JavaScript repos from the past week (defaults)
github-trending

# Show top 5 trending Python repos from the past month
github-trending --duration month --language python --limit 5

# Show trending repos created in the last day
github-trending --duration day

# Show top 20 trending Go repos from the past year
github-trending --duration year --language go --limit 20
```

### Sample Output

```text
1. user/awesome-project
   A really cool project that does amazing things...
   Stars: 12345 | Forks: 678 | Language: JavaScript
   https://github.com/user/awesome-project

2. org/another-repo
   Another great repository with useful tools...
   Stars: 9876 | Forks: 432 | Language: JavaScript
   https://github.com/org/another-repo
```

## Project Structure

```text
github-trending-cli/
├── package.json
├── README.md
└── src/
    ├── index.js              # CLI entry point & argument parsing
    ├── services/
    │   └── api.js            # GitHub API integration
    └── utils/
        └── formatter.js      # Date formatting & output formatting
```

## How It Works

1. **Argument Parsing** — `src/index.js` parses CLI flags (`--duration`, `--limit`, `--language`) with built-in validation and help text.
2. **API Request** — `src/services/api.js` constructs a query to the [GitHub Search Repositories API](https://docs.github.com/en/rest/search/search?apiVersion=2022-11-28#search-repositories), filtering by language and creation date, sorted by stars in descending order.
3. **Output Formatting** — `src/utils/formatter.js` transforms the API response into a clean, readable terminal output showing repository name, description, stars, forks, language, and URL.

## Error Handling

The tool handles the following scenarios gracefully:

| Scenario                    | Behavior                                          |
| --------------------------- | ------------------------------------------------- |
| No internet connection      | Displays a network error message                  |
| GitHub API rate limit (429) | Informs the user to try again later               |
| Invalid `--duration` value  | Shows valid options: day, week, month, year        |
| Invalid `--limit` value     | Shows that it must be a number between 1 and 100  |
| Unknown flags               | Reports unrecognized flags                        |
| Missing flag value           | Reports the missing value                         |
| No results found            | Displays a "no repos found" message               |

## API Reference

This tool uses the [GitHub REST API — Search Repositories](https://docs.github.com/en/rest/search/search?apiVersion=2022-11-28#search-repositories) endpoint. No authentication is required for public repository searches, but unauthenticated requests are limited to **10 requests per minute**.

## License

ISC
