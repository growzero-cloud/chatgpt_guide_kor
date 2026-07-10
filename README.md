# ChatGPT 한국어 가이드

ChatGPT를 처음 쓰는 사용자가 대화, 파일, 이미지, 검색, 리서치, 개인정보 설정 등 일반 제품 기능을 익히는 정적 한국어 입문 가이드입니다.

이 저장소는 별도 빌드 도구가 없는 정적 사이트입니다. index.html과 같은 저장소의 CSS, JavaScript, 이미지 파일을 GitHub Pages에서 직접 제공합니다.

## 네 가이드의 역할

| 저장소 | 역할 |
|---|---|
| [ChatGPT 한국어 가이드](https://github.com/growzero-cloud/chatgpt_guide_kor) | 일반 ChatGPT 제품과 일상 활용 입문 |
| [OpenAI Codex 한국어 가이드](https://github.com/growzero-cloud/openai_codex_guide_kor) | OpenAI 코딩 에이전트 App, CLI, IDE, Cloud 입문 |
| [Claude.ai 한국어 가이드](https://github.com/growzero-cloud/claude_ai_guide_kor) | Claude 웹과 앱의 일반 사용자 기능 입문 |
| [Claude Code 한국어 가이드](https://github.com/growzero-cloud/claude_code_guide_kor) | Claude의 코딩 에이전트와 프로젝트 자동화 입문 |

일반 AI 사용법은 ChatGPT 또는 Claude.ai 가이드에서 시작하고, 실제 프로젝트 파일과 코드를 다루는 에이전트는 Codex 또는 Claude Code 가이드에서 확인하는 구조입니다.

## 콘텐츠 최신성 기준

- 저장소 구조와 내부 링크 검증일: 2026-07-11
- 제품 사실 기준: 본문에 표시된 제품 사실 기준일은 2026년 5월 25일입니다. 이번 변경에서는 해당 사실을 다시 검증하거나 수정하지 않았습니다.
- 출처 원칙: OpenAI 공식 Help Center, ChatGPT 제품 페이지, OpenAI 공식 문서를 최우선 근거로 사용합니다.
- 공식 문서와 이 가이드가 다르면 공식 문서를 기준으로 판단합니다.
- 이 가이드는 공식 제품 문서가 아니라 한국어 입문용 해설 자료입니다.

## 자동 검증

Pull Request와 master 반영 시 다음 항목을 자동 확인합니다.

- index.html과 README.md 존재
- 중복 HTML id
- 존재하지 않는 내부 앵커
- 저장소에 없는 CSS, JavaScript, 이미지 등 로컬 파일 참조
- 저장소 밖을 가리키는 상대경로와 GitHub Pages에서 깨지기 쉬운 루트 절대경로
- 분리된 JavaScript 파일의 문법

외부 사이트는 일시 장애와 접속 차단으로 CI가 흔들릴 수 있어 자동 접속하지 않습니다. 외부 공식 출처는 콘텐츠 검토 때 사람이 직접 확인합니다.

로컬 검증:

```bash
python3 scripts/validate_static_site.py
```

분리된 JavaScript 파일이 있다면 추가 확인:

```bash
node --check script.js
```

## 오류 제보

내용 오류, 깨진 링크, 오래된 화면 설명을 발견하면 [GitHub Issue](https://github.com/growzero-cloud/chatgpt_guide_kor/issues/new)에 다음 정보를 남겨주세요.

- 문제가 있는 섹션 제목
- 현재 문장 또는 링크
- 잘못되었다고 판단한 이유
- 확인한 공식 출처 URL과 확인 날짜
- 가능하면 실제 화면 캡처

가격, 플랜, 모델, 제공 지역처럼 자주 바뀌는 내용은 개인 블로그나 검색 요약보다 공식 출처를 우선합니다.

## 남은 콘텐츠 검토 과제

이번 품질 기준선에서는 기존 본문을 삭제하거나 제품 사실을 임의로 고치지 않았습니다. 다음 항목은 별도 사실 검증 PR에서 공식 문서와 대조해야 합니다.

- 모델명, 요금제 가격과 한도, 기능별 제공 플랜, 앱 지원 조건, 화면 메뉴 이름, 지역별 제공 여부
- 본문 안의 모든 최신, 현재, 무료, 권장 표현
- 가격과 한도에 지역, 세금, 계정별 차이가 있는지
- 오래된 공식 링크의 새 문서 이동 여부
- 네 가이드 사이에서 같은 개념을 다르게 설명하는 부분

검토할 때는 한 PR에서 주제를 하나씩 다루고, 변경 문장마다 공식 출처와 확인 날짜를 남기는 것을 권장합니다.
