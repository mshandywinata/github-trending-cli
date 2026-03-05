#!/usr/bin/env node
import { getData } from "./services/api.js";
import { getFormattedData } from "./utils/formatter.js";

const args = process.argv.slice(2);

const showHelp = () => {
    console.log(`
GitHub Trending CLI - Discover trending repositories on GitHub

Usage:
  github-trending [options]

Options:
  --duration <period>   Time range: day, week, month, year (default: week)
  --limit <number>      Number of repos to show, 1-100 (default: 10)
  --language <lang>     Programming language filter (default: javascript)
  --help                Show this help message

Examples:
  github-trending --duration month --language python --limit 5
  github-trending --duration day
`);
};

const getArg = (flag, defaultValue) => {
    const index = args.indexOf(flag);

    if (index === -1) return defaultValue;

    const value = args[index + 1];

    if (value === undefined || value.startsWith("--")) {
        throw new Error(`Missing value for ${flag}`);
    }

    return value;
}

const main = async () => {
    if (args.includes("--help") || args.includes("-h")) {
        showHelp();
        process.exit(0);
    }

    const FLAGS = ["--duration", "--limit", "--language", "--help", "-h"];
    const invalidFlags = args.filter(a => a.startsWith("--") || a.startsWith("-")).filter(a => !FLAGS.includes(a));

    if (invalidFlags.length > 0) {
        throw new Error(`Unknown flag: ${unknownFlags.join(", ")}`);
    }

    const duration = getArg("--duration", "week");
    const limitString = getArg("--limit", "10");
    const language = getArg("--language", "javascript");

    const limit = parseInt(limitString, 10);

    if (isNaN(limit)) {
        throw new Error(`--limit must be a number, got ${limitString}`);
    }

    try {
        process.stdout.write("Fetching trending repositories...");
        const trending = await getData(duration, limit, language);
        process.stdout.write("\r" + " ".repeat(40) + "\r");

        const formattedTrending = getFormattedData(trending);

        console.log(formattedTrending);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
}

main();