import { parse } from "yaml";

const files = import.meta.glob("../posts/*.md", {
  eager: true, query: "?raw", import: "default"
});

export const posts = Object.entries(files).map(([path, source]) => {
  const name = path.split("/").pop().slice(0, -3);
  const match = source.replace(/\r\n?/g, "\n").match(/^--- *\n([\s\S]*?)\n--- *(?:\n|$)/);
  let info = {};
  if (match) {
    try {
      info = parse(match[1], {schema:"failsafe"}) || {};
    } catch (error) {
      console.warn(path, error);
    }
  }
  const field = key => typeof info[key] === "string" ? info[key].trim() : "";
  return {
    id: encodeURIComponent(name),
    title: field("title") || name,
    category: field("category") || "기타",
    date: field("date"),
    summary: field("summary"),
    tag: field("tag"),
    body: source.slice(match?.[0].length || 0).trim()
  };
});
