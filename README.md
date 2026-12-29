# 기술 블로그
기존 저장소에 적용하기 전에 변경 사항을 백업하세요. 기존 .github 설정은 유지하고 압축 안의 파일을 프로젝트 루트에 합칩니다. 기존 src/posts.js는 교체되므로 추가로 작성한 글이 있다면 미리 posts/barcode.md 형식으로 옮겨 주세요.

## 글 관리
1. 프로젝트 폴더에서 처음 한 번 npm ci를 실행합니다.
2. npm run new -- python-loop 명령으로 posts/python-loop.md를 생성합니다. 또는 post-template.md를 posts 폴더에 다른 이름으로 복사하고 날짜를 YYYY-MM-DD 형식으로 입력합니다.
3. 상단의 title, category, date를 수정합니다. tag와 summary는 선택 사항입니다. 아래쪽에 Markdown으로 본문을 씁니다. VS Code에서 Ctrl+Shift+V로 미리 볼 수 있습니다.
4. npm run dev로 실제 블로그를 확인합니다. 글 제목은 바꿔도 파일명은 그대로 두면 링크가 유지됩니다. 수정은 해당 파일을 편집하고 삭제는 파일을 지웁니다. posts 바로 아래의 모든 .md 파일이 공개되므로 초안은 저장소 밖에 보관하세요.
5. 배포 시 기존 GitHub Actions가 Vite 빌드를 실행한다면 소스 변경을 커밋하고 푸시합니다. 수동 배포라면 npm run build를 실행한 뒤 dist 안의 index.html과 assets 폴더를 기존 Pages 게시 위치에 반영합니다. dist 안의 파일은 직접 수정하지 않습니다.

## 코드
문장 안의 코드는 백틱 하나로 감쌉니다. 여러 줄은 백틱 3개 뒤에 python, c, java, javascript, sql 등의 언어 이름을 쓰고 다음 줄부터 코드를 작성한 뒤 백틱 3개로 닫습니다. post-template.md에 본문, 코드, 실행 결과 예시가 있습니다. 코드는 화면에 표시만 됩니다. 복사 버튼은 HTTPS 또는 localhost에서 이용할 수 있습니다.
