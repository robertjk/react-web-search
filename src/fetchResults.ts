import type { SearchQuery, SearchResults } from "./WebSearch/types";

const TIMEOUT_MIN = 1000; // 1s
const TIMEOUT_MAX = 5000; // 5s

const RESULTS: SearchResults = [
  "Discover the latest trends in technology.",
  "Learn how to improve your productivity today.",
  "Explore the wonders of the natural world.",
  "Find tips for healthy living and wellness.",
  "Uncover secrets to successful project management.",
  "Read inspiring stories from around the globe.",
  "Get expert advice on personal finance.",
  "Understand the basics of programming languages.",
  "See what's new in the world of entertainment.",
  "Join a community of lifelong learners.",
];

export function fetchResults(searchQuery: SearchQuery): Promise<SearchResults> {
  console.log("Request started");
  const timeout = Math.random() * (TIMEOUT_MAX - TIMEOUT_MIN) + TIMEOUT_MIN;
  const results = RESULTS.map((result) => `${searchQuery}: ${result}`);

  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Request finished");
      resolve(results);
    }, timeout);
  });
}
