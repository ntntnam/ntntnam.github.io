import {readFileSync,writeFileSync} from "node:fs";
const name = process.argv[2];
if(!name || !/^[\p{L}\p{N}_-]+$/u.test(name)){
  console.error("사용 예시  npm run new -- python-loop");
  process.exit(1);
}
const path = "posts/"+name+".md";
const date = new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Seoul"});
try {
  writeFileSync(path,readFileSync("post-template.md","utf8").replace("YYYY-MM-DD", date),{flag:"wx"});
  console.log(path+" 파일의 제목과 내용을 수정하세요.");
} catch (error) {
  if(error.code !== "EEXIST") throw error;
  console.error("같은 이름의 글이 있습니다. 다른 이름을 사용하세요.");
  process.exitCode = 1;
}
