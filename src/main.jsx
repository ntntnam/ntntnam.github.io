import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { posts } from "./posts";
import "./style.css";

const MarkdownBody = React.lazy(() => import("./MarkdownBody"));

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
        {[post.category, post.tag, post.date].filter(Boolean).join(" · ")}
      </p>
      <h1>{post.title}</h1>
      {post.summary && <p className="lead">{post.summary}</p>}
      <React.Suspense fallback={<p>글을 불러오는 중입니다.</p>}>
        <MarkdownBody key={post.id} body={post.body} />
      </React.Suspense>
    </article>
  );
}

function Profile() {
  return (
    <div className="resume">
      <div className="bio">
        <div>
          <h1>이채영</h1>
          <p>웹 개발 · 컴퓨터 비전</p>
        </div>
        <div className="contact">
          <a href="https://github.com/ntntnam">github.com/ntntnam ↗</a>
          <a href="#/blog">블로그 →</a>
        </div>
      </div>
      <section>
        <h2>About Me</h2>
        <p>
          웹 개발과 컴퓨터 비전을 공부하며 카메라로 인식한 데이터를 웹
          서비스에서 활용하는 방법에 관심을 두고 있습니다. 직접 구현한 기능과
          개발 중 해결한 문제를 기술 블로그에 기록합니다.
        </p>
      </section>
      <section>
        <h2>Education</h2>
        <div>
          <h3>가톨릭대학교(성심) 컴퓨터정보공학부</h3>
          <p>2024.03 ~ 현재 · 재학 중</p>
        </div>
      </section>
      <section>
        <h2>Tech Stack</h2>
        <dl>
          {[
            ["Languages", "Python, C, C++, Java, JavaScript"],
            ["Frontend", "HTML5, CSS3, React, jQuery"],
            ["Backend", "FastAPI, Node.js, Express, PHP"],
            ["Databases", "Oracle, MySQL, MongoDB"],
            [
              "AI & Data",
              "PyTorch, TensorFlow, scikit-learn, YOLO, OpenCV, NumPy, Pandas",
            ],
            ["Generative AI", "LangChain, Ollama, RAG"],
            ["Infrastructure & Tools", "Linux, Azure, Git, GitHub"],
          ].map(([label, value]) => (
            <React.Fragment key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </React.Fragment>
          ))}
        </dl>
      </section>
      <section>
        <h2>Projects</h2>
        <div>
          <h3>01. NPU 기반 스마트 분리수거함</h3>
          <small>Python · YOLO · OpenCV · ZXing · DEEPX NPU · Oracle</small>
          <p>
            폐기물의 외관과 바코드, 분리배출 마크를 인식해 재질별로 분류하는 팀
            프로젝트입니다. YOLO로 찾은 바코드를 원본 영상에서 잘라 ZXing으로
            읽고, 상품 코드로 Oracle에서 상품 정보를 조회하도록 구현했습니다.
            분리배출 마크 탐지 실험에서는 확대 이미지의 학습 포함 여부에 따라
            재질별 인식 결과를 비교했습니다.
          </p>
          <h3>02. 개인 기술 블로그 및 웹 게시판</h3>
          <small>React · JavaScript · FastAPI · Oracle · GitHub Pages</small>
          <p>
            React로 반응형 기술 블로그를 만들고 GitHub Pages에 배포했습니다.
            카테고리 필터와 검색 기능을 구현하고 게시글을 10개씩 나눠
            표시했습니다.
          </p>
          <p>
            웹 게시판에서는 FastAPI로 REST API를 설계하고 Oracle과 연동해 회원
            인증, 게시글 작성·조회, 이미지 업로드 기능을 구현했습니다.
          </p>
        </div>
      </section>
      <section>
        <h2>Training &amp; Activities</h2>
        <div>
          <h3>Soldesk · NPU 기반 엣지 컴퓨팅 온디바이스 AI 모델링 개발</h3>
          <small>2026.08 ~ 2027.02 · 수료 예정</small>
          <p>
            React와 FastAPI를 활용한 웹 개발, 딥러닝 모델 양자화, DEEPX NPU
            실시간 영상 추론, LLM과 RAG를 활용한 서비스 구현을 실습하고
            있습니다.
          </p>
          <h3>가톨릭대학교 정보보안 동아리 Cat-Security</h3>
          <small>2024.04 ~ 2024.08</small>
          <p>
            C로 소켓 통신을 실습하고 PHP와 MySQL로 게시판을 개발했습니다. 웹
            취약점과 방어 기법, 시스템 보안과 리버스 엔지니어링을 학습했습니다.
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
          : "기술 블로그 | ") + "ntntnam";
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
      [p.title, p.summary, p.tag, p.category, p.body]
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
            <a href="#/blog">블로그</a>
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
            <h1>블로그</h1>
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
