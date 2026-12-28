import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { posts } from "./posts";
import "./style.css";

function Article({ post }) {
  if (!post)
    return (
      <article>
        <h1>글을 찾을 수 없어요.</h1>
        <a href="#/blog">목록으로</a>
      </article>
    );
  return (
    <article>
      <a href="#/blog">← 글 목록</a>
      <p className="meta">
        {post.category} · {post.tag} · {post.date}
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

function Profile() {
  return (
    <div className="resume">
      <div className="bio">
        <div>
          <strong>개발자 이력서</strong>
          <h1>ntntnam</h1>
          <p>웹 개발 · 컴퓨터 비전</p>
        </div>
        <div className="contact">
          <a href="https://github.com/ntntnam">github.com/ntntnam ↗</a>
          <a href="#/blog">기술 블로그 →</a>
        </div>
      </div>
      <section>
        <h2>자기소개</h2>
        <p>
          카메라로 상품을 인식하고 데이터베이스에서 상품 정보를 찾는 과정에
          관심이 있습니다. 자동 분리수거함을 개발하면서 바코드 인식과 분리배출
          마크 탐지를 실험하고, 개발 과정에서 배운 내용을 기술 블로그에 기록하고
          있습니다.
        </p>
      </section>
      <section>
        <h2>기술 스택</h2>
        <dl>
          <dt>언어</dt>
          <dd>Python, C, Java, JavaScript</dd>
          <dt>웹 개발</dt>
          <dd>React, FastAPI, Node.js, Express</dd>
          <dt>데이터베이스</dt>
          <dd>Oracle, MongoDB</dd>
          <dt>컴퓨터 비전</dt>
          <dd>OpenCV, YOLO, ZXing</dd>
        </dl>
      </section>
      <section>
        <h2>프로젝트</h2>
        <div>
          <h3>NPU 기반 자동 분리수거함</h3>
          <p>
            YOLO로 바코드 위치를 찾고 원본 영상에서 해당 영역을 잘라 ZXing으로
            상품 코드를 읽도록 구현했습니다. 분리배출 마크 탐지에는 원본
            이미지와 확대 이미지를 학습에 활용해 재질별 인식 결과를
            비교했습니다.
          </p>
          <h3>개인 블로그 및 게시판</h3>
          <p>
            React와 FastAPI로 게시글 작성과 조회 기능을 구현했습니다. Oracle에
            게시글과 이미지 파일명을 저장하고, 최신 글부터 10개씩 조회하도록
            페이지를 나눴습니다.
          </p>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [hash, setHash] = useState(location.hash);
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("전체");

  useEffect(() => {
    const change = () => {
      setHash(location.hash);
      setOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);

  const [open, setOpen] = useState(false);
  const home = !hash || hash === "#/";
  const detail = !home && hash !== "#/blog";
  const post = posts.find((p) => "#/posts/" + p.id === hash);

  useEffect(() => {
    document.title =
      (detail
        ? (post?.title ?? "글을 찾을 수 없어요") + " | "
        : home
          ? "이력서 | "
          : "기술 블로그 | ") + "ntntnam의 개발 노트";
  }, [detail, post]);

  const tags = [
    "전체",
    ...new Set([
      "Python",
      "C",
      "Java",
      ...posts.map((p) => p.category || "기타"),
    ]),
  ];
  const [page, setPage] = useState(1);
  const ordered = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const filtered = ordered.filter(
    (p) =>
      (tag === "전체" || (p.category || "기타") === tag) &&
      [p.title, p.summary, p.tag, p.category]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const pages = Math.ceil(filtered.length / 10);
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            e.currentTarget.querySelector("button").focus();
          }
        }}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
            setOpen(false);
        }}
      >
        <a href="#/" onClick={() => setOpen(false)}>
          <em>&lt;/&gt;</em> ntntnam
        </a>
        <div className="menu">
          <button
            aria-expanded={open}
            aria-controls="pages"
            onClick={() => setOpen(!open)}
          >
            ☰ 목록
          </button>
          <nav id="pages" hidden={!open} onClick={() => setOpen(false)}>
            <a href="#/">이력서</a>
            <a href="#/blog">기술 블로그</a>
          </nav>
        </div>
      </header>
      <main onClick={() => setOpen(false)}>
        {home ? (
          <Profile />
        ) : detail ? (
          <Article post={post} />
        ) : (
          <>
            <h1>기술 블로그</h1>
            <div className="tools">
              <span>
                총 <b>{filtered.length}</b>건
              </span>
              <input
                type="search"
                aria-label="글 검색"
                placeholder="제목이나 키워드로 검색"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <nav aria-label="카테고리">
              {tags.map((t) => (
                <button
                  key={t}
                  aria-pressed={t === tag}
                  onClick={() => {
                    setTag(t);
                    setPage(1);
                  }}
                >
                  {t}
                </button>
              ))}
            </nav>
            <table aria-label="기술 블로그 게시글">
              <thead>
                <tr>
                  <th>번호</th>
                  <th>분류</th>
                  <th>제목</th>
                  <th>작성일</th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice((page - 1) * 10, page * 10).map((p) => (
                  <tr key={p.id}>
                    <td>{ordered.length - ordered.indexOf(p)}</td>
                    <td>{p.category || "기타"}</td>
                    <td>
                      <a className="entry" href={"#/posts/" + p.id}>
                        {p.title}
                      </a>
                    </td>
                    <td>{p.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!filtered.length && (
              <p role="status">
                {query.trim()
                  ? "검색 결과가 없습니다."
                  : "등록된 게시글이 없습니다."}
              </p>
            )}
            {pages > 1 && (
              <nav className="pagination" aria-label="페이지">
                {Array.from({ length: pages }, (_, i) => (
                  <button
                    key={i}
                    aria-current={page === i + 1 ? "page" : undefined}
                    onClick={() => {
                      setPage(i + 1);
                      window.scrollTo(0, 0);
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
              </nav>
            )}
          </>
        )}
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
