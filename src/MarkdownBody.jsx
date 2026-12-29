import React, { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import hljs from "highlight.js/lib/common";
import "highlight.js/styles/github-dark.css";

function CodeBlock({children}) {
  const lang = children.props.className?.match(/language-(\S+)/)?.[1] || "text";
  const source = String(children.props.children).replace(/\n$/, "");
  const [message, setMessage] = useState("복사");
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    el.textContent = source;
    delete el.dataset.highlighted;
    el.className = "language-" + (hljs.getLanguage(lang) ? lang : "plaintext");
    hljs.highlightElement(el);
  }, [source, lang]);
  useEffect(() => {
    if(message === "복사") return;
    const timer = setTimeout(() => setMessage("복사"), 2000);
    return () => clearTimeout(timer);
  }, [message]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      setMessage("복사 완료");
    } catch {
      window.getSelection()?.selectAllChildren(ref.current);
      setMessage("직접 복사하세요");
    }
  }
  return <div className="snippet">
    <div>{lang}<button onClick={copy} aria-live="polite">{message}</button></div>
    <pre><code ref={ref}/></pre>
  </div>;
}
export default function MarkdownBody({body}) {
  return <section className="markdown">
    <Markdown remarkPlugins={[gfm]} components={{pre: CodeBlock}}>{body}</Markdown>
  </section>;
}
