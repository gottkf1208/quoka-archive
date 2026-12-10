# 쿼카 아카이브

두목쿼카 × Claude — 함께 만들어 온라인에 올린 웹앱 24편을 한 서가에 모은 포트폴리오 아카이브.

- 라이브: https://gottkf1208.github.io/quoka-archive/
- 정적 단일 페이지 (`index.html`) + 실사 스크린샷 썸네일 (`thumbs/*.webp`)
- 카드 데이터는 `index.html` 안의 `WORKS` 배열 — 새 작품이 생기면 여기에 한 항목 추가하고 `thumbs/<slug>.webp`(800×500)를 넣으면 됩니다.

## 입장코드

첫 화면(`index.html`)은 입장코드를 넣어야 열립니다. 한 번 통과한 기기는 기억해 두고, 바닥의 `잠금` 버튼으로 다시 잠글 수 있습니다. 하위 폴더 사이트(`1215live/`, `recruit-2027/` 등)는 각자 주소로 그대로 열립니다.

- 코드 원문은 저장소에 넣지 않습니다. `index.html` 맨 위 `QA_GATE`에 소금값과 PBKDF2 해시만 있습니다. 커밋 메시지나 주석에도 코드를 적지 마세요.
- 코드를 바꾸려면 아래 명령에 새 코드를 넣어 나온 `salt`·`hash`를 `QA_GATE`에 바꿔 넣습니다. 바꾸면 이미 통과한 기기도 다시 입력해야 합니다.

```
node -e "const c=require('crypto');const s=c.randomBytes(16).toString('hex');console.log({salt:s,iter:200000,hash:c.pbkdf2Sync(process.argv[1],s,200000,32,'sha256').toString('hex')})" 새코드
```

- 화면을 가리는 문이지 암호화가 아닙니다. 저장소가 공개라 소스를 직접 보는 사람까지 막지는 못합니다.
