# 느루프로젝트 n.r project — 웹사이트

주거 · 상업 인테리어 디자인 스튜디오 **느루프로젝트**의 원페이지 포트폴리오 사이트입니다.
HTML · CSS · JavaScript 만으로 만들어져 별도 프로그램 없이 어디서나 열립니다.

## 구성

```
neuru-project/
├─ index.html                페이지 전체 (글·사진 캡션·연락처)
├─ preview-desktop.png       데스크톱 미리보기 (로컬 확인용, 사이트에는 올리지 않음)
├─ preview-mobile.png        모바일 미리보기 (로컬 확인용, 사이트에는 올리지 않음)
└─ assets/
   ├─ css/style.css          디자인 (색 · 타이포그래피 · 레이아웃)
   ├─ js/main.js             필터 · 라이트박스 · 문의 폼
   ├─ fonts/                 Pretendard, Cormorant Garamond (오프라인 포함)
   └─ img/works/             사진 (b = 시공 사례, r = 3D 렌더링, s = 스튜디오)
```

## 공개 주소

**https://neurooproject.com/** — 개인 도메인 연결된 대표 주소입니다.
**https://www.neurooproject.com/** — 같은 사이트(www).
**https://bydimple-maker.github.io/neuroo_project/** — 기존 GitHub Pages 주소(대표 주소로 리디렉션).
저장소: https://github.com/bydimple-maker/neuroo_project

- 도메인은 가비아에서 등록·DNS 관리합니다(`CNAME` 파일이 GitHub Pages에 이 도메인을 알려 줍니다).
- DNS: `@` A 4개(185.199.108~111.153), `www` CNAME → `bydimple-maker.github.io.`
- 검색엔진용 `robots.txt` · `sitemap.xml`이 함께 올라가 있습니다.

- 홈페이지는 이 폴더를 `main` 브랜치에 `git push` 하면 1분 안에 반영됩니다.
- `preview-*.png`와 `.qa/`는 `.gitignore`로 올리지 않게 해 두었습니다.
- 주소를 바꾸려면(개인 도메인 연결 등) `index.html`의 `og:url`·`og:image`·`canonical` 세 곳의 주소도 함께 바꿔 주세요.

## 보는 방법

- 폴더째 웹 호스팅에 올리면 그대로 사이트가 됩니다.
- 내 컴퓨터에서 확인할 때는 `index.html`을 더블클릭해도 되지만,
  폰트가 제대로 보이도록 폴더 안에서 아래처럼 작은 서버를 띄우는 편이 좋습니다.

```bash
cd neuru-project
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## 사진 바꾸기

`assets/img/works/` 안의 파일을 **같은 이름으로 덮어쓰면** 사진이 교체됩니다.

| 파일 | 쓰이는 곳 |
| --- | --- |
| `b01` | 히어로 대표 이미지 + 시공 사례 1 |
| `b02` ~ `b05` | 시공 사례 2~5 |
| `r01` ~ `r04` | 3D 렌더링 4점 |
| `s01`, `s02` | 스튜디오 (본 이미지 · 파노라마) |

- 권장 크기: 긴 변 1400~2000px, JPEG 품질 80~85
- 사진 비율은 자동으로 잘려 들어갑니다(가로 사진 16:9, 세로 사진 4:5).
  인물·주요 요소가 가운데에 오도록 잘라 두면 가장 자연스럽습니다.
- 캡션(제목 · 한 줄 설명 · 분류)은 `index.html`에서 해당 사진 아래 글자를 고치면 됩니다.

## 자주 고치는 곳

| 무엇 | 파일에서 찾을 문자열 |
| --- | --- |
| 인스타그램 주소 | `instagram.com/byhee__` / `instagram.com/np_neuroo` |
| 전화번호 | `tel:+821071742423` / `010-7174-2423` |
| 이메일 | `neuroo_p@naver.com` |
| 주소 | `여의서로 43 한서 902` |
| 블로그 링크 | `m.blog.naver.com/hansungid_mapo` |
| 라이트박스 설명문 | `assets/js/main.js`의 `PROJECTS` 배열 |

블로그는 네이버 블로그(`https://m.blog.naver.com/hansungid_mapo`)로 연결되어 있습니다.
같은 주소가 세 곳에 나오므로, 주소를 바꿀 때는 `m.blog.naver.com/hansungid_mapo`로 찾아 모두 바꾸면 됩니다.

- Selected Works 아래 ‘더 많은 시공사례 보러가기 — 네이버 블로그’
- Contact 목록의 `Blog — 시공사례 보러가기`
- 모바일 메뉴 하단 ‘시공사례 블로그’

## 동작

- **Selected Works** — 전체 / 시공 사례 / 3D 렌더링 필터, 사진을 누르면 라이트박스(←/→, Esc 닫기)
- **문의 폼** — ‘문의 보내기’는 메일 앱을 열고 내용을 그대로 담습니다(mailto).
  메일 앱이 없는 환경에서는 ‘내용 복사’로 본문을 복사해 보내면 됩니다.
- 모바일 메뉴, 스크롤 등장 효과, 키보드 이동, 화면 읽기 프로그램용 레이블 포함
- `prefers-reduced-motion` 설정을 켠 사용자에게는 움직임을 줄여 보여줍니다.

## 참고

- 사진 원본은 966px 폭이라 아주 큰 화면에서는 약간 부드럽게 보일 수 있습니다.
  원본 고해상도 파일이 생기면 같은 이름으로 교체하는 것을 권합니다.
- 웹폰트는 `assets/fonts/`에 들어 있어 오프라인에서도 동일하게 보입니다.
  (파일을 직접 열었을 때를 대비해 CDN 대체 폰트도 함께 지정해 두었습니다.)
