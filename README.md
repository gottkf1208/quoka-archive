# 두목쿼카의 AI 작업실

두목쿼카 × Claude — 함께 만들어 온라인에 올린 웹앱을 모아 둔 사이트.

- 라이브: https://gottkf1208.github.io/quoka-archive/ (배포 브랜치는 `main`)
- 정적 단일 페이지 (`index.html`) + 실사 스크린샷 썸네일 (`thumbs/*.webp`)

## 새 작품 올리기

1. `thumbs/<slug>.webp`(800×500)를 넣습니다.
2. `index.html` 안 `WORKS` 배열 맨 위에 한 줄을 추가합니다. `no`는 지금 가장 큰 번호 + 1.

```
{no:123,slug:'이름',t:'제목',d:'설명 한두 문장',c:'교실 도구',date:'2026.12',host:'dumokquoka.com',url:'https://…',k:['영상'],lock:true},
```

- `c` 분류: 교실 도구 / 주제 수업 / 게임 / 제작 도구 / 업무·연구 / 연수·강의 / 협업·자문 / 쿼카연구회 / 행사 / 브랜드 자료실 / 내 공간
- 예전 분류 이름(수업도구, 연수·행사, 생성기·프롬프트, 연구회·브랜드, 일상·재미)으로 넣어도 비슷한 칸에 들어가지만, 위 이름을 쓰는 편이 정확합니다.
- 선택 항목: `k` 주제어(화면 위 주제 버튼에 걸림), `lock` 코드나 로그인이 필요한 곳, `a` 예전 이름(검색용), `alt` 다른 주소 `[['이름','주소']]`
- 분류를 더하거나 작업실 그림 위 이름표 자리를 옮기려면 `CATS`를 고칩니다.

## 그림

- `assets/room.webp` 작업실 배경(1920×400), `assets/teacher.webp` 입장 화면, `assets/icon.png` 아이콘, `assets/og-workshop.jpg` 링크 미리보기

## 입장코드

첫 화면(`index.html`)은 입장코드를 넣어야 열립니다. 한 번 통과한 기기는 기억해 두고, 바닥의 `작업실 잠그기` 버튼으로 다시 잠글 수 있습니다. 하위 폴더 사이트(`1215live/`, `recruit-2027/` 등)는 각자 주소로 그대로 열립니다.

- 코드 원문은 저장소에 넣지 않습니다. `index.html` 맨 위 `QA_GATE`에 소금값과 PBKDF2 해시만 있습니다. 커밋 메시지나 주석에도 코드를 적지 마세요.
- 코드를 바꾸려면 아래 명령에 새 코드를 넣어 나온 `salt`·`hash`를 `QA_GATE`에 바꿔 넣습니다. 바꾸면 이미 통과한 기기도 다시 입력해야 합니다.

```
node -e "const c=require('crypto');const s=c.randomBytes(16).toString('hex');console.log({salt:s,iter:200000,hash:c.pbkdf2Sync(process.argv[1],s,200000,32,'sha256').toString('hex')})" 새코드
```

- 화면을 가리는 문이지 암호화가 아닙니다. 저장소가 공개라 소스를 직접 보는 사람까지 막지는 못합니다.
