const guides = [
  {
    group: "입문 필수",
    items: [
      {
        id: "sec-00",
        num: "00",
        title: "시작하기 전에",
        badge: "NEW",
        summary: "ChatGPT는 검색창도, 만능 정답지도 아닙니다. 대화로 일을 맡기고 결과를 검토하면서 완성하는 AI 도구입니다.",
        body: `
          <h3>이 가이드의 대상</h3>
          <p>ChatGPT를 처음 쓰는 모든 사람입니다. 회사원, 학생, 자영업자, 강사, 연구자, 부모, 창작자처럼 컴퓨터로 읽고 쓰고 정리하고 판단해야 하는 사람을 기준으로 했습니다.</p>
          <div class="callout"><strong>핵심 관점</strong><p>ChatGPT를 잘 쓰는 능력은 멋진 명령어를 외우는 능력이 아니라, 내가 원하는 결과를 구체적으로 설명하고 검토하는 능력입니다.</p></div>
          <h3>처음부터 알아야 할 세 가지</h3>
          <ul><li>중요한 결정에는 답변을 그대로 믿지 말고 출처, 날짜, 계산, 원문을 확인합니다.</li><li>개인정보, 고객정보, 비밀번호, API Key, 결제정보 같은 민감정보는 넣지 않습니다.</li><li>하나의 거대한 질문보다 작은 질문을 이어가는 방식이 결과가 좋습니다.</li></ul>
        `,
      },
      {
        id: "sec-01",
        num: "01",
        title: "ChatGPT란?",
        summary: "ChatGPT는 글쓰기, 요약, 공부, 계획, 코딩, 이미지와 파일 분석 등을 대화로 도와주는 AI assistant입니다.",
        body: `
          <h3>한 줄 정의</h3>
          <p>ChatGPT는 사용자의 지시를 읽고, 필요한 경우 대화 맥락과 도구를 활용해 답변, 초안, 분석, 표, 이미지, 코드, 계획을 만들어주는 대화형 AI입니다.</p>
          <table><thead><tr><th>기존 방식</th><th>ChatGPT 방식</th></tr></thead><tbody><tr><td>검색 결과를 여러 개 직접 열어봄</td><td>질문하면 요약, 비교, 출처 확인 흐름을 한 번에 진행</td></tr><tr><td>문서 초안을 직접 씀</td><td>목적, 대상, 톤을 말하면 초안을 만들고 수정</td></tr><tr><td>엑셀 함수와 차트를 직접 만듦</td><td>파일을 올리고 알고 싶은 내용을 설명</td></tr><tr><td>이미지 편집 도구를 직접 다룸</td><td>원하는 장면이나 수정사항을 자연어로 설명</td></tr></tbody></table>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/12677804" target="_blank" rel="noreferrer">What is ChatGPT: FAQ</a></p>
        `,
      },
      {
        id: "sec-02",
        num: "02",
        title: "ChatGPT로 할 수 있는 것들",
        summary: "질문 답변을 넘어 문서, 데이터, 학습, 창작, 자동화, 리서치, 업무 보조까지 연결됩니다.",
        body: `
          <div class="cards"><article><h3>문서와 글쓰기</h3><p>이메일, 보고서, 제안서, 블로그, 강의안, 자기소개서, 회의록을 초안부터 다듬기까지 진행합니다.</p></article><article><h3>학습과 설명</h3><p>모르는 개념을 수준에 맞게 설명하고 예시, 퀴즈, 오답 피드백, 공부 계획을 만듭니다.</p></article><article><h3>파일과 데이터</h3><p>PDF, 문서, 스프레드시트, CSV를 읽고 요약, 비교, 표, 차트, 인사이트로 정리합니다.</p></article><article><h3>창작과 이미지</h3><p>이미지 생성, 이미지 수정, 디자인 아이디어, 콘텐츠 기획, 광고 문구를 대화로 만듭니다.</p></article><article><h3>리서치</h3><p>웹 검색과 Deep Research를 통해 최신 자료를 찾고 출처가 있는 보고서로 정리합니다.</p></article><article><h3>자동화와 에이전트</h3><p>Tasks, Agent mode, Apps를 활용하면 정기 알림, 조사, 사이트 탐색, 문서 작업을 맡길 수 있습니다.</p></article></div>
        `,
      },
      {
        id: "sec-03",
        num: "03",
        title: "어디서 쓰나요?",
        summary: "가장 쉬운 시작점은 웹입니다. 익숙해지면 모바일 앱과 데스크톱 앱으로 확장하면 됩니다.",
        body: `
          <table><thead><tr><th>환경</th><th>추천 상황</th><th>특징</th></tr></thead><tbody><tr><td>Web</td><td>처음 시작, 문서 작업, 설정 관리</td><td>chatgpt.com에서 바로 사용</td></tr><tr><td>iOS / Android</td><td>이동 중 질문, 음성, 사진 질문</td><td>공식 앱 설치 후 사용</td></tr><tr><td>macOS 앱</td><td>컴퓨터 작업 중 빠르게 호출</td><td>macOS 14, Apple Silicon 기준</td></tr><tr><td>Windows 앱</td><td>PC 작업 중 companion window 사용</td><td>Windows 10 17763.0 이상 기준</td></tr></tbody></table>
          <div class="callout warning"><strong>공식 앱 확인</strong><p>모바일 앱은 App Store 또는 Google Play에서 게시자가 OpenAI인지 확인해야 합니다. 비슷한 이름의 비공식 앱을 피하세요.</p></div>
          <h3>어떻게 시작하나요?</h3>
          <ol>
            <li><strong>웹 브라우저</strong>: chatgpt.com 접속 → 계정 없어도 기본 대화 가능. 로그인하면 기록 저장.</li>
            <li><strong>iOS/Android 앱</strong>: App Store 또는 Google Play에서 "ChatGPT" 검색 → 게시자 OpenAI 확인 → 설치 → OpenAI 계정으로 로그인.</li>
            <li><strong>macOS 앱</strong>: chatgpt.com/download 접속 → macOS 버전 다운로드 → 설치 후 로그인. Spotlight(Cmd+Space)에서 "ChatGPT"로 바로 호출 가능.</li>
            <li><strong>Windows 앱</strong>: Microsoft Store에서 "ChatGPT" 검색 → 설치 → 로그인. Alt+Space로 어디서든 호출.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/9275200-downloading-the-chatgpt-macos-app" target="_blank" rel="noreferrer">macOS app</a>, <a href="https://help.openai.com/en/articles/9982051-using-chatgpt-for-windows" target="_blank" rel="noreferrer">Windows app</a>, <a href="https://help.openai.com/en/articles/7908378-where-can-i-download-the-openai-chatgpt-ios-app-on-the-apple-app-store" target="_blank" rel="noreferrer">iOS app</a>, <a href="https://help.openai.com/en/articles/7920239" target="_blank" rel="noreferrer">Android app</a></p>
        `,
      },
      {
        id: "sec-04",
        num: "04",
        title: "첫 대화 시작",
        badge: "필수",
        summary: "처음에는 가입보다 무엇을 물어볼지가 더 중요합니다. 첫 질문은 짧고 구체적으로 시작하세요.",
        body: `
          <h3>웹에서 시작하기</h3>
          <ol><li><a href="https://chatgpt.com" target="_blank" rel="noreferrer">chatgpt.com</a>에 접속합니다.</li><li>메시지 입력창에 원하는 일을 적고 전송합니다.</li><li>답변이 마음에 들지 않으면 “더 짧게”, “표로”, “초보자용으로”처럼 다시 지시합니다.</li><li>새 주제로 넘어갈 때는 New chat으로 새 대화를 시작합니다.</li></ol>
          <h3>첫 질문 예시</h3>
          <pre><code>나는 ChatGPT를 처음 써.
내가 업무에 어떻게 활용할 수 있는지 질문 5개로 인터뷰해줘.
내 답변을 듣고 나에게 맞는 사용법을 추천해줘.</code></pre>
          <pre><code>아래 회의 메모를 읽고
1. 핵심 요약
2. 결정사항
3. 담당자별 할 일
4. 다음 회의 안건
순서로 정리해줘.</code></pre>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/9125172" target="_blank" rel="noreferrer">The ChatGPT home page</a></p>
        `,
      },
      {
        id: "sec-05",
        num: "05",
        title: "요금제 선택",
        badge: "핵심",
        summary: "처음에는 Free로 시작해도 됩니다. 파일, 이미지, 리서치, 자동화를 본격적으로 쓰면 Plus 이상을 검토하세요.",
        body: `
          <table><thead><tr><th>플랜</th><th>추천 대상</th><th>핵심 차이</th></tr></thead><tbody><tr><td>Free</td><td>처음 체험</td><td>GPT-5.5 Instant 제한 사용, 검색, 일부 업로드/이미지/메모리 제한</td></tr><tr><td>Go</td><td>더 많이 대화하고 싶은 개인</td><td>Free보다 메시지, 업로드, 이미지, 메모리 확대. 일부 지역/조건에 따라 제공</td></tr><tr><td>Plus</td><td>일상 업무와 학습에 본격 사용</td><td>GPT-5.5 Thinking, 확장된 업로드/Deep Research/Agent mode/Projects/Tasks/GPTs</td></tr><tr><td>Pro</td><td>고강도 작업, 리서치, 긴 맥락</td><td>GPT-5.5 Pro, 더 높은 사용량, 최대 수준의 메모리/컨텍스트/리서치</td></tr><tr><td>Business</td><td>팀과 회사</td><td>전용 워크스페이스, 관리자 기능, 업무용 앱 연결, 기본적으로 비즈니스 데이터 학습 미사용</td></tr><tr><td>Enterprise</td><td>대규모 조직</td><td>고급 보안, 데이터 거주지, 권한, SLA, 맞춤 계약</td></tr></tbody></table>
          <div class="callout warning"><strong>가격과 제공 기능은 바뀔 수 있습니다</strong><p>결제 전에는 반드시 공식 가격 페이지에서 지역, 세금, 제공 여부, 한도를 확인하세요.</p></div>
          <h3>요금제 변경 방법</h3>
          <ol>
            <li>chatgpt.com 접속 후 우측 상단 프로필 아이콘 클릭.</li>
            <li><strong>Upgrade plan</strong> 또는 <strong>My plan</strong> 선택.</li>
            <li>원하는 플랜의 <strong>Get [플랜명]</strong> 버튼 클릭.</li>
            <li>카드 정보 입력 후 결제 완료. 즉시 적용.</li>
            <li>해지: 같은 경로 → <strong>Manage subscription</strong> → <strong>Cancel plan</strong>. 남은 기간은 사용 가능.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://chatgpt.com/pricing/" target="_blank" rel="noreferrer">ChatGPT Pricing</a></p>
        `,
      },
      {
        id: "sec-06",
        num: "06",
        title: "모델 선택: Instant, Thinking, Pro",
        summary: "모델 선택은 어렵게 외울 필요가 없습니다. 빠른 일은 Instant, 어려운 일은 Thinking, 최고 난도는 Pro입니다.",
        body: `
          <table><thead><tr><th>모델</th><th>언제 쓰나</th><th>초보자 판단법</th></tr></thead><tbody><tr><td>GPT-5.5 Instant</td><td>일상 질문, 요약, 번역, 짧은 글쓰기</td><td>대부분은 기본값으로 충분</td></tr><tr><td>GPT-5.5 Thinking</td><td>복잡한 계획, 분석, 논리 검토, 긴 문제 풀이</td><td>생각해서 풀어야 한다면 선택</td></tr><tr><td>GPT-5.5 Pro</td><td>가장 어려운 작업, 장시간 워크플로우, 연구급 문제</td><td>Pro/일부 비즈니스 계정에서 사용</td></tr></tbody></table>
          <ul><li>모델을 모르겠으면 기본값으로 시작합니다.</li><li>답변이 얕거나 계산/비교가 많으면 Thinking을 씁니다.</li><li>공식 문서 기준으로 Pro에는 일부 도구 예외가 있으므로 필요한 기능과 함께 확인합니다.</li></ul>
          <h3>모델 바꾸는 방법</h3>
          <ol>
            <li>chatgpt.com에서 입력창 위 또는 New chat 시작 시 <strong>모델 선택기</strong>(이름 표시된 드롭다운)를 클릭.</li>
            <li>목록에서 원하는 모델(GPT-5.5 Instant / Thinking / Pro) 선택.</li>
            <li>해당 대화에서만 적용됨. 새 대화를 시작하면 기본값으로 돌아올 수 있음.</li>
            <li>플랜에 따라 보이는 모델이 다름. Thinking·Pro는 Plus 이상에서 표시됨.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/ko-kr/articles/11909943-gpt-5-in-chatgpt" target="_blank" rel="noreferrer">ChatGPT의 GPT-5.5</a></p>
        `,
      },
      {
        id: "sec-07",
        num: "07",
        title: "프롬프트 기본기",
        summary: "좋은 프롬프트는 길어야 하는 것이 아니라, 목적과 조건과 출력 형식이 분명해야 합니다.",
        body: `
          <h3>기본 공식</h3>
          <pre><code>너는 [역할]이야.
내 목표는 [목표]야.
대상은 [읽는 사람/사용자]야.
아래 정보를 바탕으로 [작업]해줘.
출력은 [형식]으로 해줘.
주의할 점은 [제약]이야.</code></pre>
          <table><thead><tr><th>나쁜 요청</th><th>좋은 요청</th></tr></thead><tbody><tr><td>보고서 써줘</td><td>대표에게 보낼 1페이지 주간 보고서 초안을 표와 bullet로 써줘</td></tr><tr><td>이거 요약해줘</td><td>비전문가가 이해할 수 있게 핵심 5개와 다음 행동 3개로 요약해줘</td></tr><tr><td>마케팅 아이디어 줘</td><td>30대 직장인 대상 온라인 강의 런칭 아이디어 10개를 비용 낮은 순서로 제안해줘</td></tr></tbody></table>
        `,
      },
      {
        id: "sec-08",
        num: "08",
        title: "대화로 일시키기",
        summary: "한 번에 완벽한 답을 기대하지 말고, 인터뷰 → 초안 → 수정 → 검토 순서로 진행하세요.",
        body: `
          <ol><li>먼저 질문하게 합니다: “필요한 정보를 먼저 물어봐.”</li><li>초안을 만듭니다: “내 답을 바탕으로 1차 초안을 작성해.”</li><li>기준으로 검토시킵니다: “빠진 부분, 모호한 부분, 리스크를 찾아줘.”</li><li>최종본으로 정리합니다: “수정 반영해서 바로 보낼 수 있게 정리해.”</li></ol>
          <pre><code>내가 바로 답하기 어려우니까 먼저 인터뷰해줘.
한 번에 하나씩 질문하고, 내 답변이 충분하면 다음 질문으로 넘어가.
마지막에는 내 답변을 바탕으로 실행 계획을 만들어줘.</code></pre>
          <pre><code>방금 답변을 비판적으로 검토해줘.
틀릴 수 있는 부분, 근거가 약한 부분, 더 확인해야 할 부분을 분리해서 알려줘.</code></pre>
        `,
      },
      {
        id: "sec-09",
        num: "09",
        title: "검색과 출처",
        badge: "필수",
        summary: "최신 정보, 가격, 정책, 법률, 제품 사양, 뉴스는 반드시 검색과 출처 확인이 필요합니다.",
        body: `
          <ul><li>오늘, 최신, 현재, 이번 주, 2026년 기준처럼 시점이 중요한 질문</li><li>가격, 요금제, 법률, 정책, 제품 스펙, 여행, 음식점, 주식, 환율</li><li>출처 링크가 필요한 보고서, 발표, 블로그 글</li></ul>
          <pre><code>최신 정보가 필요해.
공식 자료와 신뢰도 높은 출처를 우선으로 검색하고,
출처 링크와 날짜를 함께 표로 정리해줘.</code></pre>
          <div class="callout warning"><strong>출처가 있어도 검토해야 합니다</strong><p>검색 결과 요약은 유용하지만, 중요한 인용문, 숫자, 정책은 원문 링크를 열어 직접 확인해야 합니다.</p></div>
          <h3>검색 기능 사용 방법</h3>
          <ol>
            <li>입력창 하단 도구 아이콘 중 <strong>Search</strong>(돋보기) 아이콘을 클릭해 활성화.</li>
            <li>또는 메시지에 "검색해줘", "최신 자료 찾아줘"라고 쓰면 자동으로 Search를 사용.</li>
            <li>답변 아래 표시된 <strong>출처 링크</strong>를 클릭해 원문을 직접 확인.</li>
            <li>날짜가 오래됐거나 없으면 "2026년 최신 기준으로 다시 검색해줘"라고 추가 요청.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/9237897-chatgpt-search/" target="_blank" rel="noreferrer">ChatGPT search</a></p>
        `,
      },
      {
        id: "sec-10",
        num: "10",
        title: "파일 업로드와 데이터 분석",
        summary: "파일을 올리고 무엇을 알고 싶은지 말하면 요약, 비교, 분석, 표와 차트를 만들 수 있습니다.",
        body: `
          <ul><li>PDF 논문이나 계약서 요약</li><li>Word, PowerPoint, 회의록 비교</li><li>CSV, XLSX 매출 데이터 분석</li><li>JSON, XML, YAML 같은 구조화 데이터 설명</li></ul>
          <pre><code>첨부한 CSV를 분석해줘.
1. 컬럼 설명
2. 이상치 가능성
3. 월별 추세
4. 가장 중요한 인사이트 5개
5. 바로 실행할 액션 3개
순서로 정리해줘.</code></pre>
          <h3>파일 올리는 방법</h3>
          <ol>
            <li>입력창 왼쪽 <strong>클립(📎) 아이콘</strong> 클릭 → 내 기기에서 파일 선택.</li>
            <li>또는 파일을 입력창 위로 <strong>드래그 앤 드롭</strong>.</li>
            <li>파일이 썸네일로 표시되면 정상 업로드. 메시지 입력 후 전송.</li>
            <li>지원 형식: PDF, Word, Excel, CSV, 이미지(jpg/png), 텍스트 파일 등. 단일 파일 최대 512MB.</li>
            <li>여러 파일을 동시에 올릴 수 있음. 비교/통합 분석도 가능.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/articles/8437071-data-analysis-with-chatgpt/" target="_blank" rel="noreferrer">Data analysis</a>, <a href="https://help.openai.com/en/articles/8555545-uploading-files-in-chatgpt" target="_blank" rel="noreferrer">File Uploads FAQ</a></p>
        `,
      },
      {
        id: "sec-11",
        num: "11",
        title: "이미지 이해, 생성, 편집",
        summary: "ChatGPT는 이미지를 보고 설명하거나, 새 이미지를 만들거나, 기존 이미지를 수정할 수 있습니다.",
        body: `
          <p>사진, 스크린샷, 표 이미지, 문제 사진을 올리고 설명, 번역, 오류 찾기, 개선 제안을 받을 수 있습니다.</p>
          <pre><code>온라인 강의 썸네일 이미지를 만들어줘.
주제: ChatGPT 입문
분위기: 깔끔하고 신뢰감 있게
비율: 16:9
텍스트: “처음 쓰는 ChatGPT”
피할 것: 과한 네온, 복잡한 배경, 작은 글자</code></pre>
          <div class=”callout”><strong>편집 요청 팁</strong><p>”왼쪽 상단 로고만 제거”, “배경을 투명하게”, “문구를 크게”처럼 위치와 변경 범위를 말하면 결과가 안정적입니다.</p></div>
          <h3>어떻게 하나요?</h3>
          <ol>
            <li><strong>이미지 이해(분석)</strong>: 클립 아이콘으로 이미지 업로드 → “이 이미지에서 ○○을 찾아줘” 입력.</li>
            <li><strong>이미지 생성</strong>: 입력창에 원하는 장면을 설명 → 전송. 또는 도구 아이콘에서 Image 선택 후 요청.</li>
            <li><strong>이미지 편집</strong>: 생성된 이미지 아래 <strong>Edit</strong> 버튼 클릭 → 수정할 영역 브러시로 선택 → 변경 내용 입력.</li>
            <li>편집은 원본 이미지를 업로드한 뒤에도 동일 방법으로 진행 가능.</li>
          </ol>
          <p class=”source-line”>공식 기준: <a href=”https://help.openai.com/en/articles/11084440-chatgpt-image-libraryopenai” target=”_blank” rel=”noreferrer”>Images in ChatGPT</a></p>
        `,
      },
      {
        id: "sec-12",
        num: "12",
        title: "Voice로 말하면서 쓰기",
        summary: "음성 대화는 키보드보다 빠르게 생각을 풀어놓고, 이동 중에도 대화할 수 있게 해줍니다.",
        body: `
          <ul><li>산책하면서 아이디어 정리</li><li>외국어 회화 연습</li><li>긴 글을 쓰기 전 말로 브레인스토밍</li><li>사진이나 화면을 보며 설명 요청</li></ul>
          <pre><code>내가 지금 말로 아이디어를 쏟아낼게.
중간에 끊지 말고 듣다가, 내가 "정리해줘"라고 하면
핵심 주장, 근거, 다음 행동으로 정리해줘.</code></pre>
          <div class="callout warning"><strong>음성도 실수할 수 있습니다</strong><p>날짜, 시간, 위치, 의료/법률/금융처럼 중요한 정보는 다시 확인하세요.</p></div>
          <h3>Voice 시작 방법</h3>
          <ol>
            <li><strong>모바일 앱</strong>: 입력창 오른쪽 <strong>파형(🎙) 아이콘</strong> 탭 → 마이크 권한 허용 → 말하기 시작.</li>
            <li>말이 끝나면 자동 전송되거나, 버튼을 다시 눌러 수동 전송.</li>
            <li><strong>고급 음성 모드</strong>: 오른쪽 하단 헤드폰 아이콘 → 실시간 대화 시작. Plus 이상 사용 가능.</li>
            <li>음성 대화 중 이미지를 카메라로 찍어 함께 질문할 수 있음(모바일).</li>
            <li>종료: 화면 중앙 정지 버튼 탭.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/8400625-voice-conversations-faq" target="_blank" rel="noreferrer">Voice Mode FAQ</a></p>
        `,
      },
    ],
  },
  {
    group: "실전 확장",
    items: [
      {
        id: "sec-13",
        num: "13",
        title: "Canvas",
        summary: "Canvas는 긴 글이나 코드를 대화창 안에서 계속 고치는 대신, 별도 작업공간에서 편집하는 기능입니다.",
        body: `
          <ul><li>블로그 글, 제안서, 강의안처럼 여러 번 고칠 문서</li><li>HTML, JavaScript, Python 같은 코드 초안</li><li>문단 일부만 선택해서 수정하고 싶을 때</li></ul>
          <pre><code>이 답변을 canvas로 열어줘.
내가 직접 문장을 고치면, 전체 흐름을 유지하면서 어색한 부분만 제안해줘.</code></pre>
          <h3>Canvas 여는 방법</h3>
          <ol>
            <li>입력창에 "canvas로 작성해줘" 또는 "canvas를 열어줘"라고 요청.</li>
            <li>또는 도구 아이콘 중 <strong>Canvas</strong>를 클릭한 뒤 내용 요청.</li>
            <li>화면 오른쪽에 편집 패널이 열리면 텍스트를 직접 클릭해 수정 가능.</li>
            <li>특정 문단을 드래그로 선택 → 오른쪽 맥락 메뉴에서 "짧게", "어조 변경", "번역" 등 선택.</li>
            <li>완성된 내용은 <strong>복사</strong> 또는 <strong>다운로드</strong> 버튼으로 저장.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/9930697-what-is-the-canvas-featue-in-chatgpt-and-how-do-i-use-it" target="_blank" rel="noreferrer">Canvas FAQ</a></p>
        `,
      },
      {
        id: "sec-14",
        num: "14",
        title: "Projects",
        badge: "실전",
        summary: "Projects는 관련 대화, 파일, 지침을 한 공간에 묶어 장기 작업을 이어가기 위한 기능입니다.",
        body: `
          <ul><li>한 달 이상 이어지는 업무나 학습</li><li>브랜드 톤, 제품 설명, 고객 자료를 계속 참고해야 하는 작업</li><li>팀원과 같은 맥락을 공유해야 하는 작업</li></ul>
          <pre><code>이 프로젝트의 목표는 온라인 강의 런칭이야.
대상, 가격, 커리큘럼, 마케팅 문구를 계속 같은 기준으로 관리해줘.
앞으로 이 프로젝트 안에서는 초보자 대상, 친절하지만 과장 없는 톤을 유지해줘.</code></pre>
          <h3>프로젝트 만드는 방법</h3>
          <ol>
            <li>왼쪽 사이드바 상단 <strong>"New project"</strong> 또는 <strong>"+"</strong> 아이콘 클릭.</li>
            <li>프로젝트 이름 입력 후 생성.</li>
            <li>프로젝트 안에서 <strong>Instructions</strong> 클릭 → 이 프로젝트 전용 지침 입력(톤, 형식, 맥락 등).</li>
            <li>파일 추가: <strong>Add files</strong> → 자주 참고할 문서 업로드. 이 프로젝트 대화에서 항상 참고함.</li>
            <li>새 대화를 시작할 때 프로젝트 안에서 시작하면 지침과 파일이 자동 적용됨.</li>
            <li>기존 대화를 프로젝트로 이동: 대화 위에서 우클릭 → <strong>Move to project</strong>.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt" target="_blank" rel="noreferrer">Projects in ChatGPT</a></p>
        `,
      },
      {
        id: "sec-15",
        num: "15",
        title: "Memory와 Custom Instructions",
        summary: "ChatGPT가 나를 기억하게 할 수도 있고, 기억하지 않게 할 수도 있습니다. 설정을 이해하고 써야 합니다.",
        body: `
          <table><thead><tr><th>기능</th><th>의미</th><th>예시</th></tr></thead><tbody><tr><td>Saved memories</td><td>계속 참고할 개인 선호와 사실</td><td>”나는 한국어로 짧게 답하는 걸 선호해”</td></tr><tr><td>Chat history reference</td><td>지난 대화 맥락을 참고</td><td>이전 프로젝트 방향을 이어서 제안</td></tr><tr><td>Custom Instructions</td><td>모든 대화에 적용할 고정 지침</td><td>”결론 먼저, 근거는 짧게”</td></tr></tbody></table>
          <pre><code>앞으로 기억해줘.
나는 한국어로 답변받고 싶고,
설명은 결론 먼저, 실행 단계는 번호 목록으로 받는 것을 선호해.</code></pre>
          <h3>설정 방법</h3>
          <ol>
            <li><strong>Memory 직접 추가</strong>: 대화 중 “기억해줘: ○○”라고 입력하면 저장됨.</li>
            <li><strong>Memory 확인/삭제</strong>: Settings → Personalization → Manage memories → 항목별 삭제 가능.</li>
            <li><strong>Custom Instructions 설정</strong>: 프로필 아이콘 → <strong>Customize ChatGPT</strong> → 두 칸 입력.<br>
              ① “What would you like ChatGPT to know about you?” — 내 역할, 분야, 목표<br>
              ② “How would you like ChatGPT to respond?” — 원하는 답변 방식, 길이, 언어</li>
            <li><strong>Memory 끄기</strong>: Settings → Personalization → Memory 토글 OFF. 기존 기억은 유지됨.</li>
          </ol>
          <p class=”source-line”>공식 기준: <a href=”https://help.openai.com/en/articles/8983136” target=”_blank” rel=”noreferrer”>Memory</a>, <a href=”https://help.openai.com/en/articles/8096356-custom-instructions” target=”_blank” rel=”noreferrer”>Custom Instructions</a></p>
        `,
      },
      {
        id: "sec-16",
        num: "16",
        title: "GPTs 만들기",
        summary: "GPTs는 특정 목적에 맞게 지침, 지식, 기능을 묶어둔 ChatGPT 버전입니다.",
        body: `
          <h3>어떻게 만드나요?</h3>
          <ol>
            <li>chatgpt.com 왼쪽 사이드바 하단 <strong>Explore GPTs</strong> 클릭.</li>
            <li>우측 상단 <strong>"+ Create"</strong> 버튼 클릭.</li>
            <li><strong>Create 탭</strong>(대화로 만들기): 입력창에 GPT의 역할과 목적 설명 → ChatGPT가 이름·설명·지침을 자동 완성. 마음에 들 때까지 대화로 조정.</li>
            <li><strong>Configure 탭</strong>(직접 설정):
              <ul>
                <li><strong>Name</strong>: GPT 이름</li>
                <li><strong>Description</strong>: 한 줄 설명 (Explore 목록에 표시)</li>
                <li><strong>Instructions</strong>: 역할, 답변 톤, 금지 행동, 출력 형식 상세 지침 (최대 8,000자)</li>
                <li><strong>Conversation starters</strong>: 사용자가 처음 클릭할 예시 버튼 문구 (최대 4개)</li>
                <li><strong>Knowledge</strong>: 참고용 파일 업로드 (PDF, txt 등, 최대 20개). 이 파일을 바탕으로 답변.</li>
                <li><strong>Capabilities</strong>: Web Search / Image Generation / Code Interpreter 각각 켜기/끄기</li>
                <li><strong>Actions</strong>: 외부 API 연결 (고급 기능, 선택 사항)</li>
              </ul>
            </li>
            <li>우측 <strong>Preview 패널</strong>에서 실시간으로 테스트.</li>
            <li>우측 상단 <strong>Save</strong> 클릭 → 공개 범위 선택:
              <ul>
                <li><strong>Only me</strong>: 나만 사용</li>
                <li><strong>Anyone with a link</strong>: 링크를 받은 사람만 사용</li>
                <li><strong>Public</strong>: GPT Store에 공개 (검색 가능)</li>
              </ul>
            </li>
            <li>생성 완료 후 링크를 복사해 팀원이나 고객에게 공유.</li>
          </ol>
          <div class="callout"><strong>실전 팁</strong><p>Instructions에 "절대 하지 말 것"을 명시할수록 답변이 안정됨. 예: "환불 정책을 임의로 지어내지 않는다. 모르면 '운영자에게 문의하세요'라고 답한다."</p></div>
          <ul><li>매번 같은 역할과 톤을 반복해서 시킬 때</li><li>회사 소개, 상품 설명, FAQ 같은 지식을 계속 참고해야 할 때</li><li>팀 안에서 같은 방식의 답변을 공유하고 싶을 때</li></ul>
          <pre><code>내 온라인 강의 운영 보조 GPT를 만들고 싶어.
역할: 수강생 질문 응대 초안 작성
톤: 친절하지만 과장 없음
금지: 환불 정책을 임의로 지어내지 않기
필요하면 내가 넣어야 할 지식 파일 목록도 추천해줘.</code></pre>
          <div class="callout warning"><strong>GPTs와 API는 다릅니다</strong><p>GPTs는 ChatGPT 안에서 쓰는 no-code 맞춤 도구입니다. 외부 웹사이트나 앱에 AI를 심으려면 API를 사용해야 합니다.</p></div>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/8554407-gpts-in-chatgpt" target="_blank" rel="noreferrer">GPTs in ChatGPT</a></p>
        `,
      },
      {
        id: "sec-17",
        num: "17",
        title: "Apps 연결",
        summary: "Apps는 Google Drive, Slack, GitHub 같은 외부 도구의 정보를 ChatGPT 대화 안으로 가져오는 기능입니다.",
        body: `
          <p>파일을 매번 내려받아 업로드하지 않아도, 연결된 앱에서 관련 자료를 찾아 답변에 반영할 수 있습니다.</p>
          <pre><code>내 Google Drive에서 최근 제안서 관련 문서를 찾아서
공통으로 반복되는 고객 요구사항을 표로 정리해줘.
확인한 문서 링크도 함께 달아줘.</code></pre>
          <div class="callout warning"><strong>연결 권한은 신중하게</strong><p>앱 연결은 편하지만 민감한 문서 접근 권한이 포함될 수 있습니다. 업무 계정에서는 조직 정책을 먼저 확인하세요.</p></div>
          <h3>앱 연결 방법</h3>
          <ol>
            <li>프로필 아이콘 → <strong>Settings</strong> → <strong>Connected apps</strong>.</li>
            <li>연결할 앱(Google Drive, Slack, GitHub 등) 옆 <strong>Connect</strong> 클릭.</li>
            <li>해당 앱의 로그인 및 권한 승인 진행.</li>
            <li>연결 후 대화에서 "@Drive에서 찾아줘" 처럼 앱을 지정해 자료 요청 가능.</li>
            <li>연결 해제: 같은 설정 화면 → <strong>Disconnect</strong>.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/9309188-connected-apps-on-chatgpt" target="_blank" rel="noreferrer">Apps in ChatGPT</a></p>
        `,
      },
      {
        id: "sec-18",
        num: "18",
        title: "Deep Research",
        summary: "Deep Research는 여러 출처를 조사하고 종합해 문서형 보고서를 만드는 기능입니다.",
        body: `
          <ul><li>경쟁사 분석, 시장 조사, 제품 비교</li><li>논문, 정책, 법률, 산업 동향 조사</li><li>출처가 있는 보고서가 필요한 과제와 업무</li></ul>
          <pre><code>/Deepresearch
2026년 기준 ChatGPT를 업무 교육에 도입할 때의 장점과 리스크를 조사해줘.
출처는 OpenAI 공식 자료, 교육기관 사례, 보안/개인정보 자료를 우선하고,
최종 결과는 의사결정자용 2페이지 보고서 형식으로 작성해줘.</code></pre>
          <h3>Deep Research 시작 방법</h3>
          <ol>
            <li>입력창 도구 아이콘 중 <strong>Deep research</strong> 클릭해 활성화. 또는 메시지 앞에 <code>/Deepresearch</code> 입력.</li>
            <li>조사할 주제와 원하는 출력 형식(보고서, 표, 요약 등)을 구체적으로 입력 후 전송.</li>
            <li>조사 진행 상황이 실시간으로 표시됨 (수분 ~ 수십 분 소요).</li>
            <li>완료된 보고서의 각 문장에 출처 링크가 달림 → 클릭해 원문 확인.</li>
            <li>결과물을 "표로 재정리해줘", "더 짧게 요약해줘"로 추가 가공 가능.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/10500283-deep-research-faq" target="_blank" rel="noreferrer">Deep research in ChatGPT</a></p>
        `,
      },
      {
        id: "sec-19",
        num: "19",
        title: "Agent mode",
        summary: "Agent mode는 웹 탐색, 파일 작업, 앱 연결, 데이터 분석 같은 여러 단계를 이어서 수행하는 기능입니다.",
        body: `
          <ul><li>여러 사이트를 돌아다니며 정보 수집</li><li>업로드한 파일을 분석하고 표를 정리</li><li>폼을 채우기 전 후보 값을 조사</li><li>스프레드시트 편집과 검토</li></ul>
          <pre><code>/agent
우리 회사 블로그에 올릴 "ChatGPT 입문" 글 자료를 조사해줘.
공식 OpenAI 자료를 우선하고, 경쟁사 글 5개를 비교해
차별화된 목차와 초안을 만들어줘.
게시 전 확인해야 할 사실 목록도 따로 정리해줘.</code></pre>
          <div class="callout warning"><strong>중요 작업은 승인 지점을 두세요</strong><p>로그인, 결제, 제출, 삭제, 외부 전송 같은 행동은 반드시 사용자가 직접 확인하도록 지시하세요.</p></div>
          <h3>Agent mode 시작 방법</h3>
          <ol>
            <li>입력창 도구 아이콘 중 <strong>Agent</strong> 또는 메시지 앞에 <code>/agent</code> 입력.</li>
            <li>수행할 작업을 구체적으로 입력. 어떤 사이트에서, 어떤 파일을, 어떤 형태로 원하는지 명시.</li>
            <li>Agent가 각 단계를 실행하면서 진행 상황을 표시함. 확인이 필요한 단계에서는 승인 요청.</li>
            <li>민감한 작업(로그인·결제·전송)은 "반드시 내가 승인한 뒤 진행해"라고 지시.</li>
            <li>작업 중단: 화면의 <strong>Stop</strong> 버튼 클릭.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/11752874-chatgpt-agent" target="_blank" rel="noreferrer">ChatGPT agent</a></p>
        `,
      },
      {
        id: "sec-20",
        num: "20",
        title: "Tasks 자동화",
        summary: "Tasks는 특정 시간이나 반복 일정에 맞춰 ChatGPT가 프롬프트를 실행하고 알려주는 기능입니다.",
        body: `
          <ul><li>매일 오전 8시에 AI 뉴스 브리핑</li><li>매주 월요일 운동 계획 점검</li><li>시험 전까지 매일 10분 영어 회화 연습</li><li>중요한 생일이나 마감일 리마인드</li></ul>
          <pre><code>매주 월요일 오전 9시에 나에게 알려줘.
이번 주 업무 우선순위를 정할 수 있도록
지난주에 말한 목표를 바탕으로 질문 5개를 해줘.</code></pre>
          <h3>Task 만드는 방법</h3>
          <ol>
            <li>입력창에 "매일/매주 ○시에 ○○해줘"처럼 반복 일정을 포함해 요청.</li>
            <li>ChatGPT가 Task 설정 확인 메시지를 표시하면 <strong>Confirm</strong> 클릭.</li>
            <li>등록된 Task 목록 확인: 왼쪽 사이드바 → <strong>Tasks</strong>.</li>
            <li>Task 수정/삭제: Tasks 목록에서 항목 선택 → 수정하거나 삭제.</li>
            <li>알림은 ChatGPT 앱 푸시 또는 이메일로 수신. Settings에서 알림 방식 조정 가능.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt" target="_blank" rel="noreferrer">Tasks in ChatGPT</a></p>
        `,
      },
      {
        id: "sec-21",
        num: "21",
        title: "Study Mode",
        summary: "Study Mode는 정답을 바로 던지기보다 질문과 단계별 설명으로 이해를 돕는 학습 모드입니다.",
        body: `
          <ul><li>수학, 과학, 언어, 시험 공부</li><li>개념을 외우는 것이 아니라 이해해야 할 때</li><li>숙제를 대신 풀어주는 답변보다 풀이 과정을 배우고 싶을 때</li></ul>
          <pre><code>/Study and learn
나는 고등학생이고 미분을 처음 배워.
공식부터 말하지 말고, 그래프의 기울기 감각부터 질문하면서 설명해줘.
중간중간 내가 이해했는지 확인해줘.</code></pre>
          <h3>Study Mode 시작 방법</h3>
          <ol>
            <li>입력창 도구 아이콘 중 <strong>Study and learn</strong> 클릭. 또는 메시지 앞에 <code>/Study and learn</code> 입력.</li>
            <li>공부할 주제, 현재 수준, 목표(시험 준비/개념 이해/문제 풀이)를 알려줌.</li>
            <li>교재 사진이나 PDF를 함께 업로드하면 해당 내용 기반으로 진행.</li>
            <li>ChatGPT가 답을 바로 주지 않고 질문으로 이해를 유도함 — 틀려도 힌트를 먼저 줌.</li>
            <li>세션 마지막에 "오늘 배운 내용 문제 3개 내줘"라고 추가 요청해 복습.</li>
          </ol>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/11780217" target="_blank" rel="noreferrer">ChatGPT Study Mode FAQ</a></p>
        `,
      },
      {
        id: "sec-22",
        num: "22",
        title: "개인정보와 보안",
        badge: "필수",
        summary: "ChatGPT를 오래 쓰려면 보안 습관이 먼저입니다. 민감정보를 넣지 않고, Data Controls를 확인하세요.",
        body: `
          <h3>절대 입력하지 말 것</h3>
          <ul><li>비밀번호, 인증코드, API Key, Access Token, Secret Key</li><li>주민등록번호, 여권번호, 계좌번호, 카드번호</li><li>고객 명단, 계약서 원문, 의료기록, 내부 기밀 자료</li><li>회사 정책상 외부 AI에 넣으면 안 되는 문서</li></ul>
          <h3>설정에서 확인할 것</h3>
          <ul><li>Settings → Data Controls → Improve the model for everyone</li><li>Settings → Personalization → Memory</li><li>Temporary Chat 사용 여부</li><li>연결된 Apps 권한</li></ul>
          <div class="callout"><strong>Temporary Chat</strong><p>Temporary Chat은 기록에 남지 않고, 메모리를 만들지 않으며, 모델 개선에 사용되지 않습니다. 안전 모니터링 목적으로 일정 기간 보관될 수 있습니다.</p></div>
          <p class="source-line">공식 기준: <a href="https://help.openai.com/en/articles/7730893-temporary-chat" target="_blank" rel="noreferrer">Data Controls FAQ</a>, <a href="https://help.openai.com/en/articles/8914046-temporary-chat-faq/" target="_blank" rel="noreferrer">Temporary Chat FAQ</a></p>
        `,
      },
      {
        id: "sec-23",
        num: "23",
        title: "업무별 워크플로우",
        summary: "기능을 하나씩 외우기보다 내 일의 흐름에 끼워 넣어야 실제 생산성이 생깁니다.",
        body: `
          <div class="workflow"><h3>회의록 정리</h3><p>녹취/메모 업로드 → 요약 → 결정사항 → 담당자별 할 일 → 이메일 초안 → 다음 회의 안건</p><pre><code>이 회의록을 읽고 참석자에게 보낼 공유문을 만들어줘.
불확실한 내용은 확정처럼 쓰지 말고 "확인 필요"로 표시해줘.</code></pre></div>
          <div class="workflow"><h3>자료 조사</h3><p>Search/Deep Research → 출처 표 → 핵심 쟁점 → 반대 근거 → 보고서 초안</p><pre><code>이 주제에 대해 찬반 근거를 모두 조사해줘.
공식 자료와 최신 자료를 우선하고, 출처 날짜를 반드시 표시해줘.</code></pre></div>
          <div class="workflow"><h3>학습</h3><p>수준 설명 → Study Mode → 예시 → 문제 → 오답 피드백 → 복습 Tasks</p><pre><code>내 수준을 먼저 진단하고, 20분 안에 끝나는 오늘 학습 계획을 만들어줘.
마지막에는 내가 직접 풀 문제 3개를 내줘.</code></pre></div>
          <div class="workflow"><h3>콘텐츠 제작</h3><p>대상 정의 → 목차 → 초안 → 톤 수정 → 이미지 → SNS 변환 → 체크리스트</p><pre><code>이 글을 블로그, 인스타그램, 뉴스레터용으로 각각 변환해줘.
각 채널의 독자와 길이에 맞게 다르게 써줘.</code></pre></div>
        `,
      },
      {
        id: "sec-24",
        num: "24",
        title: "자주 하는 실수와 해결법",
        summary: "초보자가 막히는 이유는 대부분 ChatGPT가 나쁜 도구라서가 아니라, 일을 맡기는 방식이 모호하기 때문입니다.",
        body: `
          <table><thead><tr><th>실수</th><th>문제</th><th>해결</th></tr></thead><tbody><tr><td>알아서 해줘</td><td>기준이 없어 결과가 흔들림</td><td>목적, 대상, 형식, 제약을 제시</td></tr><tr><td>한 번에 너무 많이 요구</td><td>중간 검토 없이 방향이 틀어짐</td><td>질문 → 초안 → 수정 → 최종 순서</td></tr><tr><td>최신 정보를 그냥 믿음</td><td>오래된 정보 가능성</td><td>Search와 출처 날짜 확인</td></tr><tr><td>민감정보 입력</td><td>보안 리스크</td><td>마스킹, 더미 데이터, Temporary Chat 검토</td></tr><tr><td>답변을 그대로 제출</td><td>오류와 톤 문제</td><td>팩트체크와 사람 검토</td></tr></tbody></table>
        `,
      },
      {
        id: "sec-25",
        num: "25",
        title: "처음 7일 훈련 루틴",
        summary: "처음 일주일은 기능 탐험보다 내 일 하나를 실제로 끝내는 경험에 집중하세요.",
        body: `
          <table><thead><tr><th>날짜</th><th>훈련</th><th>완료 기준</th></tr></thead><tbody><tr><td>1일차</td><td>첫 대화와 New chat 익히기</td><td>내 업무 활용 아이디어 10개 받기</td></tr><tr><td>2일차</td><td>프롬프트 공식 연습</td><td>같은 요청을 3가지 형식으로 바꾸기</td></tr><tr><td>3일차</td><td>요약과 표 만들기</td><td>긴 글 하나를 표로 정리</td></tr><tr><td>4일차</td><td>파일 업로드</td><td>PDF나 CSV 하나 분석</td></tr><tr><td>5일차</td><td>Search와 출처 확인</td><td>최신 주제 하나를 출처 포함 조사</td></tr><tr><td>6일차</td><td>Memory와 Custom Instructions</td><td>내 선호 설정 작성</td></tr><tr><td>7일차</td><td>작은 프로젝트 완성</td><td>보고서, 콘텐츠, 학습계획 중 하나 완성</td></tr></tbody></table>
        `,
      },
      {
        id: "sec-26",
        num: "26",
        title: "좋은 답변을 뽑는 수정 요청",
        summary: "첫 답변이 애매하면 실패가 아닙니다. 수정 요청을 잘하면 결과가 급격히 좋아집니다.",
        body: `
          <pre><code>너무 길어. 핵심만 5줄로 줄여줘.</code></pre>
          <pre><code>말투가 딱딱해. 초보자에게 설명하듯 쉽게 바꿔줘.</code></pre>
          <pre><code>표로 바꾸고, 실행 우선순위를 높음/중간/낮음으로 나눠줘.</code></pre>
          <pre><code>이 답변의 약점을 먼저 지적하고, 더 나은 버전으로 다시 써줘.</code></pre>
        `,
      },
      {
        id: "sec-27",
        num: "27",
        title: "직장인을 위한 기본 세팅",
        summary: "업무용으로 쓸 때는 톤, 보안, 출력 형식을 먼저 고정하면 반복 작업이 빨라집니다.",
        body: `
          <pre><code>내 업무용 기본 지침으로 기억해줘.
1. 한국어로 답한다.
2. 결론을 먼저 말한다.
3. 실행 단계는 번호 목록으로 쓴다.
4. 확실하지 않은 내용은 확실하지 않다고 말한다.
5. 개인정보나 기밀정보를 요구하지 않는다.</code></pre>
          <div class="callout"><strong>추천 흐름</strong><p>반복 업무는 Projects에 넣고, 매번 같은 역할은 GPTs로 만들고, 정기 알림은 Tasks로 분리합니다.</p></div>
        `,
      },
      {
        id: "sec-28",
        num: "28",
        title: "학생과 학습자를 위한 기본 세팅",
        summary: "답을 베끼는 도구가 아니라 이해를 돕는 튜터로 써야 오래 갑니다.",
        body: `
          <pre><code>너는 내 학습 코치야.
정답을 바로 주지 말고, 먼저 내가 어디까지 이해했는지 질문해줘.
내 답이 틀리면 힌트부터 주고, 마지막에 풀이를 정리해줘.</code></pre>
          <ul><li>Study Mode를 켭니다.</li><li>교재 사진이나 PDF를 첨부합니다.</li><li>내 수준, 시험 날짜, 목표 점수를 알려줍니다.</li><li>마지막에 스스로 풀 문제를 요청합니다.</li></ul>
        `,
      },
      {
        id: "sec-29",
        num: "29",
        title: "다음 단계와 공식 리소스",
        summary: "ChatGPT는 계속 바뀝니다. 최신 기능은 공식 릴리스 노트와 Help Center를 기준으로 확인하세요.",
        body: `
          <ul class="resource-list"><li><a href="https://chatgpt.com" target="_blank" rel="noreferrer">ChatGPT</a></li><li><a href="https://chatgpt.com/pricing/" target="_blank" rel="noreferrer">ChatGPT Pricing</a></li><li><a href="https://help.openai.com/en/articles/12677804" target="_blank" rel="noreferrer">What is ChatGPT: FAQ</a></li><li><a href="https://help.openai.com/ko-kr/articles/11909943-gpt-5-in-chatgpt" target="_blank" rel="noreferrer">ChatGPT의 GPT-5.5</a></li><li><a href="https://help.openai.com/en/articles/6825453-release-notes" target="_blank" rel="noreferrer">ChatGPT Release Notes</a></li><li><a href="https://help.openai.com" target="_blank" rel="noreferrer">OpenAI Help Center</a></li></ul>
          <div class="callout"><strong>한 줄 요약</strong><p>처음에는 Free로 질문과 요약을 익히고, 자주 쓰게 되면 Plus 이상에서 파일, 이미지, Projects, Deep Research, Tasks를 업무 흐름에 붙이면 됩니다.</p></div>
        `,
      },
    ],
  },
];

const flatGuides = guides.flatMap((group) => group.items);
const toc = document.getElementById("toc");
const sectionsRoot = document.getElementById("sections");
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const themeToggle = document.getElementById("themeToggle");
const progress = document.getElementById("progress");
const backTop = document.getElementById("backTop");
const overlay = document.getElementById("sidebarOverlay");

toc.innerHTML = guides
  .map(
    (group) => `
      <div class="toc-group">
        <p class="toc-label">${group.group}</p>
        ${group.items
          .map(
            (item) => `
              <a href="#${item.id}" data-id="${item.id}">
                <span class="toc-num">${item.num}</span>
                <span>${item.title}</span>
                ${item.badge ? `<b class="badge">${item.badge}</b>` : ""}
              </a>
            `,
          )
          .join("")}
      </div>
    `,
  )
  .join("");

sectionsRoot.innerHTML = flatGuides
  .map(
    (item) => `
      <section class="guide-section" id="${item.id}" data-title="${item.title}">
        <span class="section-num">${item.num}</span>
        <h2>${item.title}</h2>
        <p class="summary">${item.summary}</p>
        <hr />
        ${item.body.replace(/<table>/g, '<div class="table-container"><div class="table-wrapper"><table class="premium-table">').replace(/<\/table>/g, '</table></div></div>')}
      </section>
    `,
  )
  .join("");

// Table Responsive Scroll Indicator Helper (Double Wrapped)
document.querySelectorAll(".table-container").forEach((container) => {
  const wrapper = container.querySelector(".table-wrapper");
  const table = container.querySelector("table");
  const checkScroll = () => {
    if (table.offsetWidth > wrapper.offsetWidth) {
      container.classList.add("scrollable");
    } else {
      container.classList.remove("scrollable");
    }
  };
  checkScroll();
  window.addEventListener("resize", checkScroll);
});

const savedTheme = localStorage.getItem("gpt101-theme");
if (savedTheme === "light") document.documentElement.classList.add("light");

themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("light");
  localStorage.setItem(
    "gpt101-theme",
    document.documentElement.classList.contains("light") ? "light" : "dark",
  );
});

// Sidebar Toggle & Dimmer & Scroll Lock Helper
const toggleBodyScroll = () => {
  const isOpen = sidebar.classList.contains("open");
  document.body.classList.toggle("no-scroll", isOpen);
  overlay.classList.toggle("active", isOpen);
};

menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
  toggleBodyScroll();
});

document.querySelectorAll(".toc a").forEach((link) => {
  link.addEventListener("click", () => {
    sidebar.classList.remove("open");
    document.body.classList.remove("no-scroll");
    overlay.classList.remove("active");
  });
});

overlay.addEventListener("click", () => {
  sidebar.classList.remove("open");
  document.body.classList.remove("no-scroll");
  overlay.classList.remove("active");
});

document.addEventListener("click", (event) => {
  if (!sidebar.classList.contains("open")) return;
  if (sidebar.contains(event.target) || menuToggle.contains(event.target) || overlay.contains(event.target)) return;
  sidebar.classList.remove("open");
  document.body.classList.remove("no-scroll");
  overlay.classList.remove("active");
});

document.querySelectorAll("pre").forEach((block) => {
  const button = document.createElement("button");
  button.className = "copy-code";
  button.type = "button";
  button.textContent = "복사";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(block.querySelector("code")?.innerText ?? "");
      button.textContent = "완료";
    } catch {
      button.textContent = "실패";
    }
    window.setTimeout(() => {
      button.textContent = "복사";
    }, 1200);
  });
  block.appendChild(button);
});

const navLinks = [...document.querySelectorAll(".toc a")];
const sections = [...document.querySelectorAll(".guide-section")];
const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link) => link.classList.remove("active"));
    document.querySelector(`.toc a[href="#${visible.target.id}"]`)?.classList.add("active");
  },
  { rootMargin: "-22% 0px -68% 0px", threshold: [0.1, 0.25, 0.5, 0.75] },
);
sections.forEach((section) => observer.observe(section));

function updateScrollState() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max <= 0 ? 0 : window.scrollY / max;
  progress.style.width = `${Math.max(0, Math.min(100, ratio * 100))}%`;
  backTop.classList.toggle("show", window.scrollY > 700);
}

window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("resize", updateScrollState);
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
updateScrollState();
