import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { posts } from "./posts";
import "./style.css";

function Article({ post }) {
  if (!post)
    return (
      <article>
        <h1>글을 찾을 수 없어요.</h1>
        <a href="#">목록으로</a>
      </article>
    );
  return (
    <article>
      <a href="#">← 전체 글</a>
      <p className="meta">
        {post.tag} · {post.date}
      </p>
      <h1>{post.title}</h1>
      <p className="lead">{post.summary}</p>
      {post.sections.map(([heading, body]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
    </article>
  );
}

function App() {
  const [hash, setHash] = useState(location.hash);
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("전체");

  useEffect(() => {
    const change = () => {
      setHash(location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);

  const detail = hash.length > 1;
  const post = posts.find((p) => "#/posts/" + p.id === hash);

  useEffect(() => {
    document.title =
      (detail ? (post?.title ?? "글을 찾을 수 없어요") + " | " : "") +
      "ntntnam의 개발 노트";
  }, [detail, post]);

  const tags = ["전체", ...new Set(posts.map((p) => p.tag))];
  const filtered = posts
    .filter(
      (p) =>
        (tag === "전체" || p.tag === tag) &&
        [p.title, p.summary, p.tag]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => b.date.localeCompare(a.date));''
  return (
    <>
      <header>
        <a href="#">
          ntntnam의 기술 블로그
        </a>
      </header>
      <main>
        {detail ? (
          <Article post={post} />
        ) : (
          <>
            <p className="lead">기록합시다</p>
            <input
              type="search"
              aria-label="글 검색"
              placeholder="제목이나 키워드로 검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <nav aria-label="태그 필터">
              {tags.map((t) => (
                <button
                  key={t}
                  aria-pressed={t === tag}
                  onClick={() => setTag(t)}
                >
                  {t}
                </button>
              ))}
            </nav>
            <div className="list">
              {filtered.map((p) => (
                <a className="entry" key={p.id} href={"#/posts/" + p.id}>
                  <small>
                    {p.tag}　·　{p.date}
                  </small>
                  <h2>{p.title}</h2>
                  <p>{p.summary}</p>
                </a>
              ))}
              {!filtered.length && <p role="status">검색 결과가 없어요.</p>}
            </div>
          </>
        )}
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
