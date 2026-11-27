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
| `assets/css/style.css` | 디자인(색·글꼴·상자) |

## 배포 상태 확인

- <https://github.com/PansoriArts/PansoriArts.github.io/actions> 또는 저장소 **Settings → Pages**
- 배포 설정: `Deploy from a branch` → `main` / `/ (root)`
