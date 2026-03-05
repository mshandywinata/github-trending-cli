import { getFormattedDate, DURATION } from "../utils/formatter.js";

const MAX_PER_PAGE = 100;
const BASE_URL = "https://api.github.com/search/repositories";

export const getData = async (duration = "week", limit = 10, language = "javascript") => {
    if (!Object.hasOwn(DURATION, duration)) {
        throw new Error(`Invalid duration: "${duration}". Valid options: ${Object.keys(DURATION).join(", ")}`);
    } 
    
    if (!Number.isInteger(limit) || limit < 1 || 
    limit > MAX_PER_PAGE) {
        throw new Error(`Invalid limit: "${limit}". Must be an integer between 1 and ${MAX_PER_PAGE}.`);
    }

    if (!language || typeof language !== "string") {
        throw new Error(`Invalid language: "${language}".`);
    }
    
    const options = {
        method: "GET",
        headers: {
            "X-GitHub-Api-Version": "2022-11-28",
            "Accept": "application/vnd.github.v3+json",
        }
    }

    // must include language
    const q = `language:${language} created:>${getFormattedDate(duration)}`;
    const params = new URLSearchParams({
        q,
        sort: "stars",
        order: "desc",
        per_page: String(limit)
    });

    const fullUrl = `${BASE_URL}?${params.toString()}`;

    try {
        const res = await fetch(fullUrl, options);

        if (res.status === 403 || res.status === 429) {
            throw new Error("GitHub API rate limit exceed. Try again later");
        }

        if (!res.ok) {
            throw new Error(`API request failed with status: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error) {
        // no internet or timeout
        if (error instanceof TypeError) {
            throw new Error("Network error: Cannot connect to GitHub API. Check your internet connection");   
        }
        
        throw error;
    }
}