export const DURATION = {
    day: 1,
    week: 7,
    month: 30,
    year: 365,
}

export const getFormattedDate = (duration) => {
    const days = DURATION[duration];

    if (!days) {
        throw new Error(`Invalid duration: "${duration}". Valid options: ${Object.keys(DURATION).join(", ")}`);
    }

    // date must formatted as YYYY-MM-DD
    const date = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    const dateStr = `${year}-${month}-${day}`;

    return dateStr;
}

export const getFormattedData = ({ items }) => {
    if (!items || items.length === 0) {
        return "No treding repos found for given criteria";
    }

    const repos = items.map((repo, index) => {
        const description = repo.description
            ? repo.description.length > 60
                ? repo.description.substring(0, 60) + "..."
                : repo.description
            : "N/A";

        return [
            `${index + 1}. ${repo.full_name}`,
            `   ${description}`,
            `   Stars: ${repo.stargazers_count} | Forks: ${repo.forks_count} | Language: ${repo.language ?? "Unknown"}`,
            `   ${repo.html_url}`,
        ].join("\n");
    });

    return repos.join("\n\n");
}