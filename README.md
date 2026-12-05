# 판소리아르츠 | 재미있는 국악과 판소리 이야기

경남 김해 **판소리아르츠**의 공식 블로그입니다.
주소: <https://pansoriarts.github.io>

- 국악과 판소리를 초·중등학생도 읽을 수 있게 쉽게 풀어 씁니다.
- 어려운 한자·전문용어·지명이 나오면 그 자리에서 뜻과 예시를 붙입니다.
- GitHub Pages(Jekyll)로 자동 배포됩니다.

## 글 쓰는 방법

1. `_posts/` 폴더에 `YYYY-MM-DD-영문제목.md` 이름으로 파일을 만듭니다.
2. 맨 위에 아래 형식을 넣고 본문을 씁니다.

```yaml
---
title: "글 제목"
date: 2026-12-01 09:00:00 +0900
categories: [국악 기초]
tags: [국악, 판소리, 장단]
description: "목록과 검색 결과에 보일 한두 줄 소개"
---
```

3. `main` 브랜치에 커밋하고 푸시하면 1~2분 뒤 자동으로 배포됩니다.

## 글에서 쓰는 꾸밈 상자

```html
<div class="tip" markdown="1">
**말** — 쉬운 풀이를 여기에 씁니다.
</div>

<div class="example" markdown="1">
예시를 여기에 씁니다.
</div>

<div class="callout" markdown="1">
### 안내 제목
강조하고 싶은 안내를 여기에 씁니다.
</div>
```

## 폴더 구조

| 경로 | 설명 |
| --- | --- |
| `_config.yml` | 사이트 제목·주소·메뉴 설정 |
| `index.md` | 홈 화면(환영 인사 + 최신 글) |
| `about.md` | 판소리아르츠 소개 |
| `posts.md` | 전체 글 목록 |
| `_posts/` | 블로그 글 |
| `_layouts/` | 화면 틀(기본·홈·글·페이지·목록) |
| `assets/css/style.css` | 디자인(색·글꼴·상자·댓글) |
| `_includes/comments.html` | 글·페이지 아래 댓글 영역 |
| `assets/js/comments.js` | 댓글 화면 동작(글자수·쿨다운·XSS 방지) |
| `_includes/ad.html` | 광고 한 칸(설정이 비어 있으면 아무것도 안 나옴) |
| `privacy.md` | 개인정보처리방침 |
| `robots.txt` / `sitemap.xml` | 검색엔진 안내(사이트맵은 jekyll-sitemap 이 자동 생성) |
| `ads.txt` | 애드센스 승인 뒤 채우는 파일 |

## 배포 상태 확인

- <https://github.com/PansoriArts/PansoriArts.github.io/actions> 또는 저장소 **Settings → Pages**
- 배포 설정: `Deploy from a branch` → `main` / `/ (root)`

## 댓글 (로그인 없이)

댓글은 구글 시트에 쌓이고, Apps Script 웹 앱이 읽고 씁니다.

- 시트: <https://docs.google.com/spreadsheets/d/1YL-wrKRcwP_ZRTpt1e2Sqdxjr_0wJeo5VT9AtKv5wrA/edit>
- 서버 코드: 작업 폴더의 `downloads/블로그_댓글_AppsScript.txt` (같은 내용의 `.gs`)

**처음 한 번만 하면 되는 일**

1. 위 시트를 열고 [확장 프로그램] → [Apps Script] 를 엽니다.
2. 기본 `Code.gs` 를 지우고 `downloads/블로그_댓글_AppsScript.txt` 내용을 붙여 넣고 저장합니다.
3. 함수 `setup` 을 한 번 실행합니다(권한 승인). 머리글과 서식이 만들어집니다.
4. [배포] → [새 배포] → 유형 **웹 앱**,
   실행: **나**, 액세스: **모든 사용자** → 나온 `…/exec` 주소를 복사합니다.
5. `_config.yml` 의 `comments.api_url` 에 그 주소를 넣고 커밋·푸시합니다.

그때까지 댓글 자리에는 "준비하고 있어요" 안내만 나오고, 오류는 나지 않습니다.

**댓글 관리**: 시트 `댓글` 탭에서 `status` 를 `visible` ↔ `hidden` 으로 바꾸거나 행을 지우면
블로그에서 바로 사라집니다. `client_hash` 는 도배 방지용 익명 표식이라 화면에 나가지 않습니다.

## 검색엔진·광고 설정

`_config.yml` 에서 값만 채우면 켜집니다. 비워 두면 아무것도 나가지 않습니다.

```yaml
verification:
  google: ""   # 구글 서치 콘솔 HTML 태그의 content
  naver: ""    # 네이버 서치어드바이저 HTML 태그의 content

adsense:
  client: ""   # ca-pub-…
  slot_top: "" # 글 위 광고 단위
  slot_bottom: "" # 글 아래 광고 단위
```

- 검색엔진 제출: <https://search.google.com/search-console> · <https://searchadvisor.naver.com>
- 사이트맵 주소: <https://pansoriarts.github.io/sitemap.xml>
- 애드센스 승인 뒤 `ads.txt` 의 예시 줄 주석을 풀고 `pub-…` 값을 채웁니다.
