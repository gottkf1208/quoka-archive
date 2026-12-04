/* GATE 2026 × 쿼카 2027 — 보드 데이터 */
const U = {
  star:`https://www.thestar.com.my/news/nation/2026/10/29/over-329000-teachers-have-received-ai-training-says-fadhlina`,
  zdnet:`https://zdnet.co.kr/view?no=20260831175336`,
  openai:`https://openai.com/index/australian-universities-ai-native-graduates/`,
  itbrief:`https://itbrief.com.au/story/la-trobe-launches-australia-s-first-ai-engineering-degree`,
  cdo:`https://www.cdomagazine.tech/aiml/la-trobe-university-partners-with-openai-to-launch-australias-first-ai-mba-and-embed-ai-across-its-curriculum`,
  teqsa25:`https://www.teqsa.gov.au/guides-resources/resources/corporate-publications/enacting-assessment-reform-time-artificial-intelligence`,
  teqsa23:`https://teqsa.gov.au/node/12053`,
  fletch:`https://newshub.medianet.com.au/2026/08/robot-parent-trains-teachers-to-handle-difficult-conversations/168053/`,
  tanti:`https://educationhq.com/news/the-science-of-learning-and-genai-align-in-new-guide-for-secondary-teachers-212487/`,
  studio:`https://www.miragenews.com/new-initiative-to-help-1000-businesses-unlock-ai-1714770/`,
  esafety:`https://esafety.gov.au/research/talking-to-machines-childrens-experiences-with-ai-assistants-and-companions`,
  esafetyMr:`https://esafety.gov.au/newsroom/media-releases/from-homework-to-heartache-why-children-are-turning-to-ai`,
  aglantis:`https://newshub.medianet.com.au/2024/12/ai-supercharges-smart-irrigation-for-farms/79911`,
  leap:`https://latr-dev.matrix.squiz.cloud/net-zero/projects/energy-ai`,
  sel:`https://eiec.kdi.re.kr/policy/materialView.do?num=276349`,
  moe:`https://www.kcue.or.kr/_upload/high/2026/08/06/application_a6f07a7adc19eefc6b7f3d3550148ebc.pdf`,
  plan:`https://smartcity.go.kr/wp-content/uploads/2026/03/안건1대한민국인공지능행동계획인공지능기본계획20262028.pdf`,
  aiact:`https://korea.kr/news/policyNewsView.do?newsId=148958380`,
  aiactLaw:`https://www.law.go.kr/LSW/lsRvsDocInfoR.do?lsiSeq=282791`,
  goe1:`https://www.goe.go.kr/goe/na/ntt/selectNttInfo.do?nttSn=2370865`,
  goe2:`https://www.goe.go.kr/goe/na/ntt/selectNttInfo.do?nttSn=2375930`,
  hl:`https://www.goe.go.kr/goe/na/ntt/selectNttInfo.do?nttSn=106602`,
  robo:`https://eiec.kdi.re.kr/policy/materialView.do?num=289899`,
  ddaily:`https://m.ddaily.co.kr/page/view/2026083113431317164`,
  unesco:`https://unesco.org.nz/knowledge-hub/unesco-ai-competency-framework-for-students-and-teachers`,
  ailit:`https://doi.org/10.1787/65cd27d4-en`,
  oecd:`https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html`,
  bastani:`https://doi.org/10.1073/pnas.2422633122`,
  kosmyna:`https://arxiv.org/abs/2506.08872`,
  kapur:`https://doi.org/10.3102/00346543211019105`,
  ai4k12:`https://ai4k12.org/wp-content/uploads/AI4K12_Five_Big_Ideas_Poster_v2.pdf`,
  bjork:`https://serc.carleton.edu/resources/36564.html`,
  rtm:`https://berita.rtm.gov.my/?p=717959`,
  utusan:`https://www.utusan.com.my/terkini/2025/07/parlimen-garis-panduan-literasi-ai-siap-september-iini/`,
  bernama:`https://bernama.com/en/news.php?id=2639269`,
  byline:`https://byline.network/2026/01/21-545/`,
  eduLaw:`https://eiec.kdi.re.kr/policy/materialView.do?num=280038`,
  aiactAmend:`https://eiec.kdi.re.kr/policy/materialView.do?num=275565`,
  talent:`https://www.korea.kr/briefing/speechView.do?newsId=132038164`,
  moePlan:`https://www.moe.go.kr/sub/infoRenew.do?m=031101&page=72762`,
  aidt:`https://www.newsis.com/view/NISX20260723_0003721107`,
  ethics:`https://www.korea.kr/briefing/pressReleaseView.do?newsId=156495219`,
  geoAI:`https://georgiatoday.ge/tbc-supports-the-launch-of-ai-education-in-georgian-schools/`,
  geoReform:`https://oc-media.org/georgian-government-unveils-education-reform-project/`,
  geoGuide:`https://btu.edu.ge/wef-content/guiding-principles-of-the-national-strategy-of-georgia-on-artificial-intelligence/`,
  idfi:`https://idfi.ge/en/council-of-europe-framework-convention-on-ai`,
  auFw:`https://www.education.gov.au/node/17417`,
  auRev:`https://www.education.gov.au/node/19182`,
  auPlan:`https://www.industry.gov.au/publications/national-ai-plan/spread-benefits`,
  itnews:`https://www.itnews.com.au/news/la-trobe-university-backs-ai-first-strategy-613062`,
  antara1:`https://jatim.antaranews.com/berita/919017`,
  antara2:`https://en.antaranews.com/news/403178`,
  gebrak:`https://gebrak.id/2026/07/indonesia-dorong-ai-beretika-di-asean.html`,
  digcomp:`https://joint-research-centre.ec.europa.eu/digcomp/digcomp-framework_en`,
  newspim:`https://www.newspim.com/news/view/20261202000202`,
  eduplus:`https://www.eduplusnews.com/news/articleView.html?idxno=20834`,
  jangNewsis:`https://www.newsis.com/view/NISX20260707_0003699718`,
  jangZdnet:`https://zdnet.co.kr/view/?no=20260907222818`,
  collins:`https://www.theregister.com/2025/11/06/vibe_coding_escape_the_clutches/`
};


const ICON = {
  q:`<path d="M6 13a6 6 0 0 1 6-6h22a6 6 0 0 1 6 6v13a6 6 0 0 1-6 6H20l-8 7v-7a6 6 0 0 1-6-6z"/><path d="M19 15a4.5 4.5 0 1 1 6.3 4.1c-1.3.6-1.8 1.5-1.8 2.7v.8"/><circle class="k" cx="23.5" cy="27" r="1.3"/><path class="a" d="M57 47a9 9 0 1 1-3-6.7"/><path class="a" d="M55 34.5v6h-6"/>`,
  solo:`<circle cx="14" cy="22" r="5.5"/><path d="M4 41c0-6 4.5-10 10-10s10 4 10 10"/><path d="M28 30h9M33.5 26l4 4-4 4"/><g class="a"><rect x="42" y="21" width="17" height="17" rx="3"/><path d="M47 21v-4M54 21v-4M47 38v4M54 38v4"/></g><text x="50.5" y="32.6" font-size="7.5" text-anchor="middle" class="af" font-family="IBM Plex Sans KR,sans-serif" font-weight="600">AI</text><path d="M6 52h52" stroke-dasharray="1 5"/><text x="14" y="62" font-size="8" text-anchor="middle" class="k" font-family="Noto Serif KR,serif">1</text><text x="50.5" y="62" font-size="8" text-anchor="middle" class="af" font-family="Noto Serif KR,serif">2</text>`,
  trail:`<path d="M40 6h12l7 7v25H40z"/><path d="M52 6v7h7"/><path d="M44 19h11M44 25h11M44 31h7"/><g class="af"><ellipse cx="9" cy="56" rx="2.2" ry="3.4" transform="rotate(-35 9 56)" opacity=".35"/><ellipse cx="16" cy="51" rx="2.2" ry="3.4" transform="rotate(-35 16 51)" opacity=".5"/><ellipse cx="18" cy="43" rx="2.2" ry="3.4" transform="rotate(-35 18 43)" opacity=".65"/><ellipse cx="25.5" cy="40" rx="2.2" ry="3.4" transform="rotate(-35 25.5 40)" opacity=".8"/><ellipse cx="27" cy="32" rx="2.2" ry="3.4" transform="rotate(-35 27 32)" opacity=".9"/><ellipse cx="34" cy="29" rx="2.2" ry="3.4" transform="rotate(-35 34 29)"/></g>`,
  hill:`<path d="M3 52h58"/><path d="M5 52c4 0 6-9 10-9s6 9 10 9" stroke-dasharray="2.5 3.5"/><path d="M11 36h8"/><path d="M29 52c6 0 9-26 16-26s9 26 16 26"/><circle class="af" cx="36" cy="38.5" r="4.2"/><path class="a" d="M41 31.5l3.5-4.5M44.5 27h-4M44.5 27v4"/>`,
  talk:`<circle cx="13" cy="30" r="6"/><path d="M3 54c0-6.5 4.5-11 10-11s10 4.5 10 11"/><rect x="40" y="27" width="20" height="16" rx="4"/><path d="M50 27v-5"/><circle cx="50" cy="20" r="2"/><circle class="k" cx="45.5" cy="34.5" r="1.4"/><circle class="k" cx="54.5" cy="34.5" r="1.4"/><path d="M42 54c0-4.5 3.5-8 8-8s8 3.5 8 8"/><path class="a" d="M21 8h16a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-9l-5 4v-4h-2a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3z"/><path class="a" d="M24.5 14h.01M29 14h.01M33.5 14h.01" stroke-width="3"/>`,
  share:`<circle class="af" cx="32" cy="32" r="6"/><path d="M40 32h9M36 38.9l4.5 7.8M28 38.9l-4.5 7.8M24 32h-9M28 25.1l-4.5-7.8M36 25.1l4.5-7.8"/><circle cx="54" cy="32" r="4.5"/><circle cx="43" cy="51.1" r="4.5"/><circle cx="21" cy="51.1" r="4.5"/><circle cx="10" cy="32" r="4.5"/><circle cx="21" cy="12.9" r="4.5"/><circle cx="43" cy="12.9" r="4.5"/>`,
  people:`<g class="a"><circle cx="32" cy="27" r="5.5"/><path d="M22.5 43c0-5.5 4.2-9 9.5-9s9.5 3.5 9.5 9"/></g><circle cx="32" cy="7" r="2.6"/><circle cx="49" cy="14" r="2.6"/><circle cx="56" cy="31" r="2.6"/><circle cx="49" cy="48" r="2.6"/><circle cx="32" cy="55" r="2.6"/><circle cx="15" cy="48" r="2.6"/><circle cx="8" cy="31" r="2.6"/><circle cx="15" cy="14" r="2.6"/>`,
  think:`<path d="M9 55l3-10 21-21 7 7-21 21z"/><path d="M29 28l7 7M12 45l7 7"/><path class="a" d="M42 20a5 5 0 0 1 .8-9.9 6.5 6.5 0 0 1 12.4 0A5 5 0 0 1 56 20z"/><circle class="af" cx="47" cy="25.5" r="1.8"/><circle class="af" cx="43.5" cy="29.5" r="1.1"/>`,
  compare:`<rect x="5" y="12" width="21" height="32" rx="2"/><path d="M10 20h11M10 26h11M10 32h8"/><rect x="38" y="12" width="21" height="32" rx="2"/><path d="M43 20h11M43 32h11"/><path class="a" d="M43 26h7" stroke-width="3"/><path d="M28.5 26h7M28.5 31h7M34 22l-4 13"/><path d="M5 52h54" stroke-dasharray="1 5"/>`,
  scale:`<path d="M32 12v40M22 54h20M12 19h40"/><circle cx="32" cy="10" r="2.4"/><path d="M12 19l-6 14M12 19l6 14M6 33a6 6 0 0 0 12 0"/><g class="a"><path d="M52 19l-6 14M52 19l6 14M46 33a6 6 0 0 0 12 0"/></g>`,
  ask:`<path d="M5 12a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5H17l-7 6v-6a5 5 0 0 1-5-5z"/><path d="M17.5 13a3.8 3.8 0 1 1 5.3 3.5c-1 .5-1.5 1.2-1.5 2.3v.4"/><circle class="k" cx="21.3" cy="23" r="1.1"/><path class="a" d="M59 35a5 5 0 0 0-5-5H32a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h13l7 6v-6h2a5 5 0 0 0 5-5z"/><path class="a" d="M33 38h19M33 43h12"/>`,
  brain:`<path d="M38 56v-8h7a4 4 0 0 0 4-4v-6l5-2-5-7c0-12-9-21-21-21S10 17 11 29c.6 7 6 11 8 17v10"/><path class="a" d="M17 27c3-4 5.5 4 8.5 0s5.5 4 8.5 0 5.5 4 8.5 0"/>`,
  lanes:`<rect x="8" y="7" width="20" height="50" rx="4"/><path d="M18 13v38" stroke-dasharray="4 5"/><g class="a"><rect x="36" y="7" width="20" height="50" rx="4"/><path d="M46 13v38" stroke-dasharray="4 5"/></g>`,
  globe:`<circle cx="32" cy="32" r="23"/><path d="M9 32h46M13 20h38M13 44h38"/><ellipse class="a" cx="32" cy="32" rx="10" ry="23"/>`,
  five:`<path d="M32 14L49.1 26.4 42.6 46.6H21.4L14.9 26.4z" stroke-dasharray="2 4"/><circle cx="32" cy="14" r="6" style="fill:var(--fill,var(--tint))"/><circle cx="49.1" cy="26.4" r="6" style="fill:var(--fill,var(--tint))"/><circle cx="42.6" cy="46.6" r="6" style="fill:var(--fill,var(--tint))"/><circle cx="21.4" cy="46.6" r="6" style="fill:var(--fill,var(--tint))"/><circle class="a" cx="14.9" cy="26.4" r="6" style="fill:var(--fill,var(--tint))"/>`,
  rail:`<path d="M24 58l7-50M44 58l-7-50"/><path d="M34 54v-6M34 40v-6M34 26v-5M34 15v-3"/><g class="a"><path d="M6 46L19 12"/><path d="M8 56V44M13 43V30M18 28V16"/></g>`,
  heart:`<path d="M32 55S8 42 8 25a11.5 11.5 0 0 1 24-5.5A11.5 11.5 0 0 1 56 25c0 17-24 30-24 30z"/><g class="a"><path d="M32 45V30"/><path d="M32 35c-5 0-8-3-8-7 5 0 8 3 8 7zM32 32c5 0 8-3 8-7-5 0-8 3-8 7z"/></g>`,
  feel:`<circle cx="12" cy="32" r="8"/><circle class="k" cx="9.5" cy="30" r="1"/><circle class="k" cx="14.5" cy="30" r="1"/><path d="M9 36.5h6"/><g class="a"><circle cx="32" cy="32" r="9.5"/><path d="M28 30.5h.01M36 30.5h.01" stroke-width="2.6"/><path d="M27.5 35c2.5 3 6.5 3 9 0"/></g><circle cx="52" cy="32" r="8"/><circle class="k" cx="49.5" cy="30" r="1"/><circle class="k" cx="54.5" cy="30" r="1"/><path d="M49 37c2-1.6 4-1.6 6 0"/><path d="M6 50h52" stroke-dasharray="1 5"/>`,
  doccheck:`<path d="M12 7h27l11 11v39H12z"/><path d="M39 7v11h11"/><path d="M18 26h24M18 32h24M18 38h14"/><path class="a" d="M30 48l5 5 12-13" stroke-width="2.6"/>`
};

const FACE = [
  {expression:`happy`, accessory:`blossom`},
  {expression:`think`, accessory:`glasses:black pencil`},
  {expression:`idea`, accessory:`beret:pink`},
  {expression:`focus`, accessory:`cap:mint`},
  {expression:`idea`, accessory:`goggles`}
];

const CHECK = [
  {q:`말레이시아 교사 30만 명 이상 AI 역량 강화`, s:0, n:`교사 329,414명 AI 연수(2026.10.29 장관 하원 답변).`, l:[[`The Star`,U.star]]},
  {q:`말레이시아 교육부 AI 리터러시 지침 시행일`, s:1, n:`RTM은 '2024.5.8부터 시행'으로 썼지만, 2025년에 '9월 완성 예정'이라는 보도와 11.25 'AI Temu AI' 행사 출시 보도가 함께 있어요. 자료집 2024.5.8 표기는 다시 확인해 주세요.`, l:[[`RTM`,U.rtm],[`Utusan(2025.7)`,U.utusan],[`Bernama`,U.bernama]]},
  {q:`말레이시아 2027 교육과정 AI 기초`, s:0, n:`Kurikulum Persekolahan 2027에서 '기술·디지털' 교과로 초·중등 AI 기초를 도입해요.`, l:[[`RTM`,U.rtm]]},
  {q:`AI 기본법 시행, 교육은 고영향 AI 영역`, s:0, n:`2026.1.22 시행. 교육을 포함한 10개 영역에서 사람 개입 없이 기본권에 큰 영향을 주는 AI가 고영향 AI예요.`, l:[[`정책브리핑`,U.aiact],[`바이라인네트워크`,U.byline]]},
  {q:`교육기본법 개정, AI 활용·윤리 국가 책무`, s:1, n:`2026.4.23 국회 통과는 확인. 조문 번호와 시행일은 원문 확인이 필요해요.`, l:[[`KDI 경제정보센터`,U.eduLaw]]},
  {q:`하정우 국가인공지능전략위원회 상근부위원장`, s:0, n:`2026.8.31 취임.`, l:[[`지디넷코리아`,U.zdnet]]},
  {q:`라트로브대 학생·교직원 45,000명 AI 도구 공평 접근`, s:0, n:`OpenAI 발표 기준 45,000명, 2027년 1분기 전원 접근 계획. 자료집은 대학 보도자료 기준 '2027년까지 4만 명'으로 적어 출처마다 수치가 달라요.`, l:[[`OpenAI 발표`,U.openai]]},
  {q:`호주 최초 AI공학 학사, AI-first MBA`, s:0, n:`AI공학 학사(Honours) 2027년 첫 입학, Cisco·Rockwell과 공동 설계. 호주 첫 AI MBA도 확인.`, l:[[`IT Brief`,U.itbrief],[`CDO Magazine`,U.cdo]]},
  {q:`호주 고등교육 규제기관 TEQSA 평가 혁신 권고`, s:0, n:`『Assessment reform for the age of AI』(2023.11), 후속 『Enacting assessment reform in a time of AI』(2025.9).`, l:[[`TEQSA 2025`,U.teqsa25],[`TEQSA 2023`,U.teqsa23]]},
  {q:`소셜 로봇 Fletch, 학부모와의 어려운 대화 연습`, s:0, n:`Therese Keane 교수 연구. 성적 하락 항의·정학 처분 이의 등 실제 경험 기반 시나리오.`, l:[[`La Trobe 보도자료`,U.fletch]]},
  {q:`Miriam Tanti 교수, 학습과학 기반 중등 교사용 AI 가이드`, s:0, n:`Tanti·Maddox·Phillips(2026). 주의·인지부하 / 기억·지식 / 전이·문제해결 / 메타인지·자기조절 4영역.`, l:[[`EducationHQ`,U.tanti]]},
  {q:`AI Business Studio, 호주 중소기업 약 100만 개 중 19%`, s:1, n:`스튜디오는 확인. 공식 목표는 2027~2028년 중소기업 1,000곳 이상 지원. 100만 개·19%는 출처 미확인.`, l:[[`La Trobe 보도자료`,U.studio]]},
  {q:`호주 10~17세 1,950명 중 78%가 학습에 AI 이용`, s:1, n:`표본·비율은 맞지만 78%는 'AI 어시스턴트를 써 본 적 있음' 비율이에요. 학습 목적은 사용자 중 91%(정보·학습·번역).`, l:[[`eSafety`,U.esafety]]},
  {q:`디지털 트윈 관개, 물 20%·전기비 50%·경유 90만 L 절감`, s:1, n:`Wei Xiang 교수와 기업 Aglantis(기록상 'Eglantis')의 퀸즐랜드 시스템은 확인. 절감 수치·2026 수상은 미확인.`, l:[[`La Trobe 보도자료`,U.aglantis]]},
  {q:`LEAP, 데이터 스트림 6,000개·데이터 포인트 10억 개`, s:1, n:`6,000개 이상 스트림·10억 개 이상 포인트 확인(누리집 스테이징 사본). 15분 갱신·학생 100명 참여는 미확인.`, l:[[`La Trobe 페이지`,U.leap]]},
  {q:`2027년 1학년 교과목 50개 → 2030년 전 교과목`, s:2, n:`전 교육과정 AI 내재화 목표만 공개. 50개·2030년 일정은 공식 문서 미확인.`, l:[]},
  {q:`한-조지아·한-말레이시아 교육 협력 MOU (포럼 당일)`, s:2, n:`두 장관 축사에서 직접 밝힌 내용이에요. 교육부 공식 보도자료는 아직 확인하지 못했어요. 2026.9 행정안전부-조지아 법무부 디지털정부 MOU는 별건.`, l:[]},
  {q:`호주 최초 의료 AI 슈퍼컴퓨터`, s:2, n:`라트로브 ACAMI 슈퍼컴퓨터 가동 보도(2025.6)는 있으나 강연 속 장비와 같은지 미확인.`, l:[]},
  {q:`Tina Kao·Tim Berg 사례, 심리학 우등과정 평가 85%`, s:2, n:`대학 내부 수업 사례라 공개 자료 미확인. "강연에서 소개된 사례"로만 인용.`, l:[]}
];
const SNAME = [`확인됨`,`일부 확인`,`확인 필요`];

const GROUPS = [
  {n:`AI사회정서`, m:`AI는 연습 상대, 진짜 대화는 사람과`, c:`라트로브대 Fletch 사례(1-7)와 인도네시아의 '깊은 학습'(1-8)이 닿는 분과예요. 호주 eSafety 조사에서 AI를 써 본 10~17세의 54%가 개인적·사회적 이유로 썼다고 답했고, 교육부는 2026학년도부터 모든 학교로 사회정서교육을 넓혔어요.`, e:[[`eSafety`,U.esafetyMr],[`교육부(KDI 정책자료)`,U.sel]],
   tp:[[`어려운 대화 리허설`,`상황 카드 → AI 상대역과 3분 역할극 → 짝과 실제 회복적 대화 → 사건-감정-이유·필요-다음 행동 쓰기`,`상황 카드 30장, 역할극 프롬프트`],
       [`마음 데이터는 지원의 신호`,`감정체크인 데이터를 교사가 만든 대시보드로 보고, 원본 글과 대조해 다음 날 수업을 바꾸는 교사 실행연구`,`지표 해석 가이드(마음 출석률·말문 열림 등)`],
       [`AI에게 고민을 말하는 아이들`,`AI에게 조언을 구한 경험을 나누고 'AI에게 물을 것 / 사람에게 말할 것'을 구분하는 디지털 웰빙 수업`,`믿을 수 있는 어른 지도, 가정 안내문`],
       [`(교사용) 학부모 상담 리허설`,`경력 교사 사례로 시나리오를 만들고 AI 역할극으로 연습하는 Fletch의 초등 교사판`,`시나리오 10종, 원격연수 1차시`]],
   task:`AI 상대와 연습한 사과 대화와 실제 친구와 나눈 대화를 비교해, 무엇이 달랐는지 감정과 이유를 들어 쓰시오. 다음에 비슷한 일이 생기면 어떻게 할지도 쓰시오.`,
   q:[`왜 그 말을 골랐어?`,`AI의 반응과 친구의 반응은 어떻게 달랐어?`,`친구가 사과를 받아 주지 않으면 어떻게 할 거야?`],
   keep:`실제 사람 앞에서 감정을 말로 꺼내는 어색함`, cut:`체크인 집계와 기록 정리`, note:`안전 원칙: 실명·개인정보 입력 금지, 역할극 프롬프트는 교사가 미리 설정, 위기 신호는 AI가 아니라 담임·상담교사가 판단해요.`},
  {n:`AI RAS`, m:`내 것 먼저, AI는 비교 대상`, c:`Reading·Art·Sports 모두 '먼저 혼자, 그다음 AI'(1-7) 순서를 따라요. 세션 1에서는 AI 결과물 때문에 배웠다고 착각하는 메타인지 문제가 반복해서 나왔어요. MIT 연구진은 LLM으로 에세이를 쓴 집단의 뇌 연결성이 가장 약했고 반복 사용 뒤 '인지 부채'가 쌓인다고 보고했어요(2025 프리프린트).`, e:[[`Kosmyna 외, 2025`,U.kosmyna],[`Sinha & Kapur, 2021`,U.kapur]],
   tp:[[`Reading · AI 비평가와 함께 읽기`,`내 해석 먼저 → AI 해석 → 본문과 대조해 AI가 놓친 것·틀린 것 찾기 → 더 타당한 해석을 근거로 정하기`,`해석 비교지, 본문 근거 루브릭`],
       [`Reading · AI 동화작가 데뷔 스튜디오 2`,`내 줄거리 → AI 버전 → 편집자 노트(받아들인 것·버린 것과 이유) → 작가와의 대화`,`편집자 노트 양식, 북토크 질문지`],
       [`Art · 플립 스튜디오 2`,`스케치와 작가 노트 먼저 → AI 이미지 → 내 의도와 다른 부분 찾기 → 출처·AI 사용 표기`,`작가 노트 + AI 표기 카드`],
       [`Sports · 모지 T-ball 2`,`직접 해 보기 → AI 동작 분석 → 받아들일 조언·거를 조언 고르기 → 다음 연습 계획`,`동작 성찰지, 연습 계획표`]],
   task:`AI가 쓴 결말과 내가 쓴 결말 중 인물의 마음에 더 맞는 것을 고르고, 본문 근거 두 가지를 들어 설명하시오. (Art·Sports는 'AI 결과 중 받아들인 것 1가지, 받아들이지 않은 것 1가지와 그 이유'로 같은 틀을 써요.)`,
   q:[`AI 해석에서 틀린 곳은 어떻게 알았어?`,`본문 어디가 네 생각을 뒷받침해?`,`결말을 하나 더 쓴다면 무엇을 바꿀 거야?`],
   keep:`처음부터 혼자 읽고 쓰고 그리고 움직이는 시간`, cut:`자료 찾기, 영상 녹화·자르기, 출력 준비`, note:`초등 2~5학년은 '설명 먼저'가 유리한 경향도 보고됐어요(Sinha & Kapur, 2021). 저학년은 '먼저 생각' 시간을 짧게, 문장 시작어·그림 단서를 함께 주세요.`},
  {n:`AI 콘텐츠 제작`, m:`제작 일지가 곧 평가`, c:`대화 기반 평가(1-7)와 '평가는 결과물에서 과정으로'(1-9)가 만나는 분과예요. 2026.1.22 시행된 인공지능 기본법은 생성형 AI 결과물 표시 의무를 AI 사업자에게 지웠어요. 학생도 'AI가 만든 부분을 밝히는 습관'을 지금부터 연습해요.`, e:[[`정책브리핑`,U.aiact]],
   tp:[[`제작 일지가 곧 평가다`,`기획안 → 프롬프트·수정 이력 기록 → 쇼츠 완성 → 시사회에서 '제작자 인터뷰'(대화 기반 평가)`,`제작 일지 양식, 인터뷰 루브릭`],
       [`진짜와 합성 사이`,`딥페이크 판별 활동 → 우리 반 'AI 사용 표기 규칙' 만들기 → 초상권·동의 캠페인 쇼츠`,`학생용 AI 표기 가이드, 캠페인 쇼츠`],
       [`크리스마스 선물 쇼츠 2`,`받는 사람을 먼저 인터뷰하고 그 이야기를 AI로 영상화 → 받는 사람의 반응으로 성찰`,`쇼츠 갤러리, 성찰지`],
       [`(교사용) 3분 튜토리얼 라이브러리`,`회원이 찾은 편집·모션 노하우를 3분 영상으로 쌓아 연수팀 미니연수와 지역연구회로 보내기`,`튜토리얼 20편, 미니연수 키트`]],
   task:`내 쇼츠에서 AI가 만든 부분과 내가 직접 만든 부분을 구분하고, AI 결과를 그대로 쓰지 않고 고친 장면 하나를 골라 고친 이유를 쓰시오.`,
   q:[`이 장면에서 AI 대신 네가 결정한 건 뭐야?`,`보는 사람이 AI 영상인 줄 몰랐다면 어떤 문제가 생길까?`,`같은 메시지를 30초로 줄이면 무엇을 남길 거야?`],
   keep:`무엇을 왜 말할지 정하는 기획, 스토리보드`, cut:`자막 달기, 컷 편집 반복, 배경음악 맞추기`, note:``},
  {n:`바이브코딩`, m:`설명할 수 있어야 내 앱`, c:`라트로브대 교수자가 직접 만든 피드백 대시보드(1-7)가 교사용 모델이에요. '목적함수는 사람이 준다'(1-9 이상욱)는 질문도 이 분과의 몫이에요. 튀르키예 고등학생 약 1,000명의 수학 수업 실험에서 제한 없는 GPT-4 집단은 도구를 거둔 뒤 17% 낮았고, 힌트형 튜터는 그 피해를 대부분 막았어요.`, e:[[`Bastani 외, PNAS 2025`,U.bastani],[`Collins 올해의 단어`,U.collins]],
   tp:[[`교사가 만든 다음 날 수업`,`출구카드 → 바이브코딩 대시보드 → 원본 응답과 대조 → 다음 날 수업 조정(교사 실행연구)`,`대시보드 템플릿, 수업 결정 기록지`],
       [`설명할 수 있어야 내 앱`,`프로젝트 뒤 '코드 설명 인터뷰': 기능 하나를 바꾸면 무엇이 달라질지 예측하기`,`설명 인터뷰 루브릭, 버그 일지`],
       [`답을 주지 않는 AI 튜터 만들기`,`힌트만 주는 튜터를 설계하고, 정답을 바로 주는 튜터와 비교하기`,`힌트형 튜터 프롬프트 템플릿`],
       [`스쿱마켓 바이브코딩 갤러리 2기`,`회원이 만든 수업 도구를 '만든 이유·쓴 장면·고친 점'과 함께 공개`,`갤러리 작품 카드`]],
   task:`내 앱에서 AI가 만든 코드가 잘못 동작한 부분을 하나 골라, 어떻게 발견하고 고쳤는지 순서대로 쓰시오. 고친 뒤 무엇으로 확인했는지도 쓰시오.`,
   q:[`이 버튼을 누르면 무슨 일이 일어나?`,`AI가 제안했지만 안 쓴 기능은 뭐고, 왜?`,`사용자가 30명에서 300명으로 늘면 무엇이 문제가 될까?`],
   keep:`문제 정의, 사용자 인터뷰, 직접 테스트`, cut:`문법 오류, 배포 설정, 반복 코드`, note:``},
  {n:`피지컬AI`, m:`사람을 먼저 보고, 로봇의 판단을 따져 보기`, c:`장병탁 교수 기조연설(1-6)의 '예측 → 생성 → 에이전틱 → 피지컬' 네 단계가 분과의 지도예요. 장비보다 AI가 몸을 갖고 현실에서 움직일 때의 질문을 다뤄요. 라트로브대 Aglantis·LEAP(1-7)도 연결 고리예요. 하정우 부위원장은 반도체·피지컬AI·AI 데이터센터를 축으로 한 3대 메가프로젝트를 밝혔어요.`, e:[[`디지털데일리`,U.ddaily],[`AI4K12 5대 빅아이디어`,U.ai4k12]],
   tp:[[`센서-판단-행동, 몸으로 먼저`,`언플러그드 '사람 로봇' 놀이로 지각 과정 체험 → 실제 로봇 영상과 비교 → 로봇이 잘못 알아차리는 상황 찾기`,`활동 카드, 피지컬AI 개념 카드`],
       [`라이프봇 프로젝트 2`,`학교·동네에서 도움이 필요한 장면을 먼저 관찰 → 로봇 설계안 → '로봇이 하면 안 되는 일' 토론`,`설계안 포스터, 토론 기록`],
       [`우리 교실, 살아 있는 실험실`,`교실 온도·밝기·소음 기록(손 기록도 가능) → 패턴 찾기 → 운영 제안 → 바꾸고 다시 재기`,`교실 데이터 보고서, 제안서`],
       [`소셜 로봇은 위로할 수 있을까`,`AI사회정서 분과와 공동. 사람 역할 로봇 사례를 보고 로봇과 사람의 위로를 비교하는 토론`,`공동 수업안 1편`]],
   task:`라이프봇이 '도움이 필요한 사람'을 알아차리는 과정을 센서-판단-행동 순서로 설명하시오. 로봇이 잘못 알아차릴 수 있는 상황 1가지와 그 대비책도 쓰시오.`,
   q:[`로봇이 틀렸을 때 누가 책임져야 할까?`,`센서를 하나 뺀다면 무엇이 달라져?`,`이 로봇이 없어도 되는 상황은 언제야?`],
   keep:`현실의 오차·안전 문제를 직접 겪고, 사람이 필요한 순간을 직접 관찰하기`, cut:`데이터 집계, 그래프 그리기`, note:`대회 연결: 과기정통부 「2026 청소년 로보틱스 챌린지」는 초·중·고 팀이 로봇으로 '보건 응급상황' 과제를 푸는 대회였어요. 라이프봇과 결이 같아요.`}
];

const STEPS = [
  [`생각 먼저`,`AI 없이 내 답·작품·계획을 먼저 남겨요. 3~10분, 저학년은 문장 시작어를 줘요.`,`지킬 마찰 · AI 없이`],
  [`AI와 견주기`,`같은 과제의 AI 결과를 받아 차이·오류·누락을 찾아요.`,`AI 활용 구간`],
  [`내 판단 밝히기`,`무엇을 받아들이고 버렸는지 근거로 써요.`,`AI 서·논술형 평가 지점`],
  [`말로 확인하기`,`"왜? 어떻게 확인했어? 조건이 바뀌면?" 3질문으로 짧게 대화해요.`,`대화 기반 평가`]
];
const RUBRIC = [
  [`내 생각`,`AI 없이 쓴 초안이 분명하고 근거가 있음`,`초안은 있으나 근거가 약함`,`초안이 없거나 AI 결과를 옮김`],
  [`AI 결과 검토`,`오류·누락을 2개 이상 찾고 출처와 대조함`,`차이를 1개 찾음`,`차이를 찾지 못함`],
  [`판단의 근거`,`받아들인 것·버린 것을 각각 근거로 설명함`,`한쪽만 설명함`,`"좋아서"처럼 근거 없이 고름`],
  [`다음 행동`,`수정안이나 다음 계획을 구체적으로 제시함`,`방향만 제시함`,`제시하지 않음`]
];
const YEAR = [
  [`1.23 총회`,1,1,`분과 연구 질문 선언`,1],
  [`1.27~29 교육박람회`,1,1,`대표 활동 시연`,0],
  [`대면 정기모임`,4,7,`루틴 수업 적용 · 과정 기록 모으기`,0],
  [`에듀플러스위크 (예정)`,8,8,`중간 공유`,0],
  [`대면 정기모임`,9,10,`필수과제 시행 · 협의 채점`,1],
  [`JUST VUILD 2 · 경기교육연구페스타 (예정)`,11,11,`성과 발표`,0],
  [`대면 정기모임`,12,12,`결산 · 대회 원고화`,0]
];
const SHARE = [`분과 회의에서 발견한 수업 장면을 3분 튜토리얼 + 템플릿 1장으로 정리`,`연수팀이 회원 선생님의 미니연수로 열기`,`지역연구회가 자기 지역 모임에서 다시 해 보기`,`적용한 수업 기록을 분과로 돌려보내 다음 연구 질문으로 쓰기`];
const CHECKS = [`무료 도구 또는 교육청 플랫폼으로도 가능한가`,`기기 없이도 참여할 대안(종이·짝 활동)이 있는가`,`다문화·기초학력 학생을 위한 언어·그림 발판이 있는가`,`학생 실명·얼굴·개인정보가 AI에 들어가지 않는가`,`AI가 만든 부분을 표기하는가`];

const KW = [
  [`인간 중심 AI`,`Human-centred mindset`,`AI 활용의 목적을 사람의 성장과 권리에 둔다.`,`연구 목적`,[[`UNESCO AI 역량 프레임워크(2024) · 학생 12개·교사 15개 역량`,U.unesco]]],
  [`AI 리터러시 4영역`,`AILit framework`,`AI와 관계 맺기·함께 만들기·관리하기·설계하기, 22개 역량.`,`교육과정 재구성`,[[`OECD·EC AILit (2026.6)`,U.ailit]]],
  [`인지적 외주화·인지 부채`,`Cognitive offloading / debt`,`생각을 AI에 맡길수록 스스로 생각하는 힘이 약해지는 현상.`,`연구의 필요성`,[[`Kosmyna 외(2025)`,U.kosmyna],[`OECD(2026)`,U.oecd]]],
  [`가드레일 있는 AI`,`AI with guardrails`,`정답 대신 힌트를 주도록 설계한 AI.`,`도구 설계 원리`,[[`Bastani 외(2025)`,U.bastani]]],
  [`생각 먼저`,`Think-first`,`AI를 쓰기 전에 자기 답을 먼저 만드는 순서 설계.`,`수업 모형 이름`,[[`1-7 라트로브대 사례 · 자료집 p.24`,`#speech`]]],
  [`생산적 실패`,`Productive failure`,`먼저 문제와 씨름하고 나중에 설명을 듣는 설계.`,`이론적 배경`,[[`Sinha & Kapur(2021)`,U.kapur]]],
  [`바람직한 어려움`,`Desirable difficulties`,`당장은 힘들지만 장기 기억과 전이를 돕는 어려움.`,`'지킬 마찰'의 근거`,[[`Bjork(1994)`,U.bjork]]],
  [`교육적 마찰의 구별`,`Productive vs. unnecessary friction`,`줄일 장벽(행정·절차)과 지킬 도전(설명·비판·판단)을 나눈다.`,`수업 설계 원칙`,[[`1-7 라트로브대 강연 · 자료집 p.27`,`#speech`]]],
  [`학습 과정의 증거`,`Evidence of learning process`,`결과물과 함께 계획·점검·수정의 흔적을 모은다.`,`평가 설계`,[[`TEQSA(2025)`,U.teqsa25],[`TEQSA(2023)`,U.teqsa23]]],
  [`대화 기반 평가`,`Dialogic assessment`,`선택·검증·조건 변화를 말로 설명하게 하는 평가.`,`평가 방법`,[[`포럼 라트로브대 사례 + TEQSA`,U.teqsa25]]],
  [`주도성`,`Agency`,`질문하고, 이의를 제기하고, 결과에 책임지는 능력과 기회.`,`핵심 역량`,[[`UNESCO(2024)`,U.unesco]]],
  [`학습과학 4영역`,`Science of learning`,`주의·인지부하 / 기억·지식 / 전이·문제해결 / 메타인지·자기조절.`,`수업 분석 틀`,[[`Tanti 외(2026)`,U.tanti]]],
  [`교사 행위주체성`,`Teacher agency`,`AI를 쓰되 판단과 책임은 교사에게 둔다.`,`교사 연구·연수`,[[`OECD(2026)`,U.oecd]]],
  [`AI 서·논술형 평가`,`AI-assisted written assessment`,`교사가 설계한 기준으로 AI가 채점·피드백을 보조한다.`,`경기 정책 연계`,[[`경기도교육청(2026.9.9)`,U.goe1]]],
  [`사회정서교육`,`Social-emotional learning`,`사회정서역량과 마음건강을 키우는 교육. 2026학년도 모든 학교로 확대.`,`정책 연계`,[[`교육부(2026.1.27)`,U.sel]]],
  [`디지털 웰빙·AI 동반자`,`Digital wellbeing, AI companions`,`AI에 감정·조언을 기대는 경험을 다루는 교육.`,`SEL 문제 제기`,[[`eSafety(2026)`,U.esafety]]],
  [`바이브코딩`,`Vibe coding`,`자연어로 AI에게 코드를 만들게 하는 개발 방식.`,`분과 정의`,[[`Collins 2025 올해의 단어`,U.collins]]],
  [`지각·사회적 영향`,`Perception, societal impact`,`센서로 세상을 읽는 AI의 원리, AI가 사회에 미치는 영향.`,`피지컬AI 개념 틀`,[[`AI4K12 5대 빅아이디어`,U.ai4k12]]],
  [`살아 있는 실험실`,`Living lab`,`실제 운영 데이터와 제약 속에서 배우는 학습 환경.`,`프로젝트 설계`,[[`포럼 LEAP 사례`,U.leap]]],
  [`공평한 접근·AI 취약계층`,`Equitable access`,`누구도 소외되지 않게 도구와 지원을 보장한다.`,`포용성`,[[`인공지능 기본법 개정(2026.1.20)`,U.aiactLaw]]]
];

const PHR = [
  [`연구의 필요성`,`인지적 외주화 · 인간 중심 AI`,`생성형 AI는 과제를 쉽게 끝내 주지만, 생각을 AI에 맡기는 순간 배움은 멈출 수 있다. 본 연구는 AI 앞에서 학생이 먼저 생각하는 순서를 수업에 설계하였다.`],
  [`이론적 배경`,`생산적 실패 · 바람직한 어려움 · 학습과학`,`학습에 필요한 인지적 노력은 보존하고, 행정적·절차적 부담만 AI로 덜어내는 '마찰의 구별'을 설계 원리로 삼았다.`],
  [`수업 모형`,`생각 먼저 · AI와 견주기 · 판단 정당화`,`생각 먼저 – AI와 견주기 – 내 판단 밝히기 – 말로 확인하기의 4단계 루틴을 모든 차시에 적용하였다.`],
  [`평가`,`학습 과정의 증거 · 대화 기반 평가 · AI 서·논술형`,`결과물과 함께 수정 이력과 판단 근거를 평가 자료로 모으고, 짧은 대화로 학생의 실제 이해를 확인하였다.`],
  [`교사 전문성`,`교사 행위주체성 · 데이터는 지원의 신호`,`AI는 교사의 판단을 대체하지 않았다. 교사는 AI가 정리한 패턴을 원본 응답과 수업 맥락에 대조해 다음 수업을 결정하였다.`],
  [`사회정서`,`디지털 웰빙 · 회복적 대화`,`AI는 어려운 대화를 미리 연습하는 상대로만 쓰고, 진짜 대화와 회복은 친구와 교사 사이에서 이루어지도록 설계하였다.`],
  [`포용성`,`공평한 접근 · AI 취약계층`,`무료 도구와 종이 대안을 함께 준비해 기기·언어의 차이가 참여의 차이로 이어지지 않게 하였다.`],
  [`확산`,`지식 공유 · 실천 공동체`,`한 교사의 발견을 3분 튜토리얼과 미니연수로 묶어 지역연구회까지 나누었다.`]
];
const TITLES = [
  [`AI사회정서`,`AI는 연습 상대, 진짜 대화는 친구와 — AI 역할극 기반 회복적 대화 수업의 설계와 적용`],
  [`AI RAS`,`생각 먼저, AI는 나중에 — 'AI 비평가와 함께 읽기'로 키우는 초등 비판적 읽기`],
  [`AI 콘텐츠 제작`,`제작 일지가 곧 평가다 — AI 영상 제작 과정 포트폴리오와 제작자 인터뷰를 활용한 과정 중심 평가`],
  [`바이브코딩`,`데이터는 지원의 신호 — 교사가 만든 실시간 피드백 대시보드로 다음 날 수업을 바꾼 실행연구`],
  [`피지컬AI`,`사람을 먼저 보는 로봇 설계 — 지각과 사회적 영향을 함께 묻는 라이프봇 프로젝트`],
  [`분과 공통`,`AI 앞에서 먼저 생각하기 — 생각 먼저 루틴과 대화 확인을 결합한 AI 서·논술형 평가 모형 개발`]
];
const METS = [
  [`학생`,[`스스로 만든 질문 수와 수준`,`AI 결과에서 찾은 오류·누락 건수`,`4요소 루브릭 점수 변화`,`대화 확인 질문 응답 수준`,`수정 이력 횟수`]],
  [`교사`,[`데이터를 보고 바꾼 수업 결정 기록 수`,`AI로 덜어낸 업무 시간(분)`]],
  [`확산`,[`튜토리얼 수`,`미니연수 참여 교사 수`,`지역연구회 적용 사례 수`]]
];
const SWAP = [[`AI로 수업 혁신`,`AI 결과를 '정답'이 아닌 '검토 대상'에 두는 수업 순서를 설계`],[`AI가 학생을 평가`,`AI는 교사의 채점·피드백을 보조하고 최종 판단은 교사가 함`],[`효과가 입증되었다`,`(표본이 작으면) 가능성을 확인하였다, 변화가 관찰되었다`],[`학생들이 AI를 잘 활용하게 됨`,`학생이 AI 결과의 오류를 찾고 자기 판단의 근거를 설명하게 됨`]];

const SRC = [
  [`국내 정책`,[
    [`교육부, 사회정서교육 모든 학교 확대 (2026.1.27)`,U.sel,`2026학년도부터 전 학교 확대`],
    [`교육부, 2026 하반기 업무계획 (2026.8.5)`,U.moe,`교육기관 AI 대전환, 교원용 AI 수업자료·연수 확대, 'AI 온이음'`],
    [`국가인공지능전략위원회·과기정통부, 인공지능행동계획 (2026.2)`,U.plan,`2026~2028 기본계획, 교육부 주관 정책권고 32개`],
    [`인공지능 기본법 시행 (2026.1.22)`,U.aiact,`생성형 AI 결과물 표시 의무(AI 사업자 대상)`],
    [`경기도교육청, AI 서·논술형 평가 연구학교 컨퍼런스 (2026.9.9)`,U.goe1,`연구학교 성과 공유, '사람 중심 AI 교육'`],
    [`경기도교육청, 2026 중등 논술형 평가 포럼 (2026.9.30)`,U.goe2,`'AI 시대, 생각하는 힘을 평가에 담다'`],
    [`과기정통부, 2026 청소년 로보틱스 챌린지 (2026.11.21)`,U.robo,`초·중·고 팀 로봇 대회, 주제 '보건 응급상황'`]]],
  [`해외 정책·보고서`,[
    [`UNESCO, AI 역량 프레임워크 학생용·교사용 (2024)`,U.unesco,`학생 4차원 12역량, 교사 5차원 15역량`],
    [`OECD·EC, AI 리터러시 프레임워크 AILit (2026.6.18)`,U.ailit,`초·중등용, 4영역 22역량`],
    [`OECD 디지털교육전망 2026`,U.oecd,`교수 목적 없는 AI 사용은 수행만 높이고 학습으로 이어지지 않음`],
    [`TEQSA, Assessment reform for the age of AI (2023.11)`,U.teqsa23,`평가 개혁 원칙과 제안`],
    [`TEQSA, Enacting assessment reform in a time of AI (2025.9)`,U.teqsa25,`프로그램 단위 평가 개혁 등 3가지 경로`],
    [`eSafety, Talking to machines (2026.8)`,U.esafety,`10~17세 1,950명, 78% AI 어시스턴트 사용`],
    [`말레이시아 교육부 장관 의회 답변 (2026.10.29)`,U.star,`교사 329,414명 AI 연수`]]],
  [`연구·이론`,[
    [`Bastani 외 (2025), PNAS`,U.bastani,`안전장치 없는 GPT-4는 도구를 거둔 뒤 성적 17% 하락`],
    [`Kosmyna 외 (2025), arXiv 프리프린트`,U.kosmyna,`LLM 글쓰기 집단의 뇌 연결성이 가장 약함, 54명`],
    [`Sinha & Kapur (2021), Review of Educational Research`,U.kapur,`53개 연구·166개 비교, 문제 먼저 설계가 대체로 유리`],
    [`Tanti·Maddox·Phillips (2026), 라트로브대 (소개 기사)`,U.tanti,`학습과학 기반 중등 교사용 AI 가이드`],
    [`AI4K12, Five Big Ideas in AI`,U.ai4k12,`지각·표현과 추론·학습·상호작용·사회적 영향`],
    [`Bjork (1994), 바람직한 어려움`,U.bjork,`당장 어렵게 하는 조작이 장기 수행을 높일 수 있음`]]],
  [`포럼 교차검증`,[
    [`La Trobe·OpenAI 협력 발표`,U.openai,`학생·교직원 45,000명 AI 접근`],
    [`IT Brief, 호주 첫 AI공학 학사`,U.itbrief,`2027년 첫 입학`],
    [`La Trobe 보도자료, Fletch`,U.fletch,`학부모 역할 소셜 로봇`],
    [`La Trobe 보도자료, AI Business Studio`,U.studio,`중소기업 1,000곳 이상 지원 목표`],
    [`La Trobe 보도자료, Aglantis 스마트 관개`,U.aglantis,`퀸즐랜드 관개 시스템`]]]
];

const TODO = [
  `세션 2 「교사의 역할과 전문성」 패널 명단과 발표 내용 (자료집 미수록)`,
  `인도네시아 오찬 축사 연사의 이름·직함 (압둘 무티 장관 본인인지)`,
  `한-말레이시아 기초교육 MOU, 한-조지아 교육 협력 MOU의 교육부 공식 보도자료`,
  `교육기본법 개정(2026.4.23 통과)의 조문 번호와 시행일`,
  `인공지능 행동계획(기본계획 2026–2028) 원문, 교육분야 AI 윤리원칙 확정본 세부원칙 명칭`,
  `말레이시아 AI 리터러시 지침 시행일(2024.5.8 표기 vs 2025~2026 출시 보도), 교육 청사진 기간(2026–2035 / 2026–2036)`,
  `라트로브대: 1학년 50개 교과목 → 2030년 계획, ChatGPT Edu 대상(4만 명 vs 45,000명), 의료 AI 슈퍼컴퓨터`,
  `세션 1 인용 연구: 미취학 아동 1분 1질문, 2021 신입생 디지털 역량 연구, MIT 8월 논문, 'EU 이사회 11월 권고' 문서명`,
  `장병탁 교수 기조연설 발표 자료(녹음 없음), 호주 NSWEduChat·EdChat 규모, 인도네시아 AI 윤리 지침 문서`
];
const CAU = [
  [`eSafety 78%`,`'학습에 AI를 쓴다'가 아니라 'AI 어시스턴트를 써 본 적 있다'는 비율이에요. 학습 목적은 사용자 중 91%로 따로 인용하세요.`],
  [`Kosmyna 외(2025)`,`54명 규모, 동료 심사 전 프리프린트예요. '시사한다' 정도로만 쓰세요.`],
  [`Bastani 외(2025)`,`튀르키예 고등학생 수학 실험이에요. 초등으로 일반화하지 말고 '설계 원리의 근거'로 쓰세요.`],
  [`Sinha & Kapur(2021)`,`초등 2~5학년은 '설명 먼저'가 유리한 경향도 보고했어요. '생각 먼저'는 비계와 함께 설계했다고 밝히세요.`],
  [`경기도교육감`,`2026.9 보도자료부터 교육감이 안민석으로 표기돼요. 정책 인용 시 발표 시점의 교육감 명의를 맞춰 주세요.`],
  [`포럼 발언`,`현장 음성 인식 기록이라 큰따옴표 직접 인용은 피하고 "…라는 취지로 발표했다"로 요약하세요.`],
  [`자료집 녹취`,`자동 받아쓰기 정리본이라 공식 연설문이 아니에요. 보고서에는 주최 측 공식 자료와 대조한 뒤 인용하세요.`],
  [`블로그 후기`,`현장 사진의 참석자 얼굴은 흐림 처리해 주세요. 플립북 23쪽 사진도 흐림 처리해 두었어요.`]
];

/* 참고 영상: 제목·채널은 원본 그대로(유튜브 oEmbed로 확인), 설명은 보드에서 쓴 요약 */
const VCAT = [`생각 먼저·학습과학`,`평가 혁신`,`AI 리터러시·정책`,`AI 원리·피지컬`,`사회정서`];
const VIDS = [
  {c:0, w:`바람직한 어려움`, kk:`gocognitive`, ic:`hill`, t:`robert bjork - desirable difficulties: slowing down learning`, ch:`gocognitive`, y:``, kind:`영상`, ko:`당장은 더디게 배우게 하는 조건이 오래 남는 배움을 만든다는 '바람직한 어려움'을 연구자가 직접 설명해요. '지킬 마찰'의 근거로 보기 좋아요.`, ln:`AI RAS · 지킬 마찰`, u:`https://www.youtube.com/watch?v=gtmMMR7SJKw`},
  {c:0, w:`답 대신 질문`, kk:`TED2023`, ic:`ask`, t:`How AI Could Save (Not Destroy) Education | Sal Khan | TED`, ch:`TED`, y:`2023`, kind:`영상`, ko:`칸아카데미 설립자가 AI 튜터 '칸미고'를 시연해요. 답을 바로 내주지 않고 학생에게 되묻는 장면이 '생각 먼저 루틴'과 닿아 있어요.`, ln:`생각 먼저 루틴 · 힌트형 튜터`, u:`https://www.youtube.com/watch?v=hJP5GqnTrNo`},
  {c:0, w:`생산적 실패`, kk:`IATED · ICERI 2022`, ic:`q`, t:`Manu Kapur - Productive Failure - ICERI2022 Keynote Speech`, ch:`IATED`, y:`2022`, kind:`영상`, ko:`먼저 문제와 씨름하게 한 뒤 가르치는 '생산적 실패' 설계를 소개하는 기조강연이에요.`, ln:`AI RAS · 이론적 배경`, u:`https://www.youtube.com/watch?v=kC8O-2y5pyE`},
  {c:0, w:`오래 남는 공부`, kk:`TEDx`, ic:`think`, t:`How to study to maximize performance | Elizabeth Bjork & Robert Bjork | TEDxManhattanBeach`, ch:`TEDx Talks`, y:``, kind:`영상`, ko:`학습과학 연구자 부부가 오래 남게 공부하는 방법을 일반 청중에게 풀어 줘요.`, ln:`생각 먼저 루틴`, u:`https://www.youtube.com/watch?v=0NIXM74NwXs`},
  {c:0, w:`생산적 실패, 더 깊이`, kk:`EARLI 2019`, ic:`solo`, t:`EARLI 2019 - Keynote - Prof. Dr. Manu Kapur`, ch:`EARLI`, y:`2019`, kind:`영상`, ko:`유럽학습교수연구학회(EARLI) 2019 기조강연이에요.`, ln:`이론적 배경`, u:`https://www.youtube.com/watch?v=eI2ko8sbtcg`},
  {c:0, w:`인지 부채`, kk:`StarTalk`, ic:`brain`, t:`Your Brain on ChatGPT with Nataliya Kosmyna`, ch:`StarTalk`, y:``, kind:`팟캐스트`, ko:`'Your Brain on ChatGPT' 연구 책임자가 LLM이 생각·기억·학습에 주는 영향을 이야기해요.`, ln:`인지적 외주화`, u:`https://startalkmedia.com/show/your-brain-on-chatgpt-with-nataliya-kosmyna/`},
  {c:1, w:`AI 서·논술형`, kk:`경기교육정책`, ic:`scale`, t:`AI 서•논술형 평가 확산을 위한 연구학교 콘퍼런스ㅣ 경기도교육청`, ch:`경기교육정책`, y:``, kind:`영상`, ko:`경기도교육청 AI 서·논술형 평가 연구학교가 성과를 나눈 콘퍼런스예요. 분과 필수과제를 설계하기 전에 먼저 보세요.`, ln:`분과 필수과제`, u:`https://www.youtube.com/watch?v=fjxr2WlIYHo`},
  {c:1, w:`하이러닝 A to Z`, kk:`경기교사크리에이터`, ic:`doccheck`, t:`하이러닝 서논술형 평가 A to Z`, ch:`경기교사크리에이터`, y:``, kind:`영상`, ko:`하이러닝 서·논술형 평가를 처음부터 끝까지 따라가 보는 안내 영상이에요.`, ln:`공통 평가 틀`, u:`https://www.youtube.com/watch?v=EBs-eapZCzU`},
  {c:1, w:`얽힌 지능과 타당도`, kk:`CRADLE · 2026`, ic:`compare`, t:`CRADLE Seminar Series 2026 #4: Entangled intelligence? Distributed cognition, AI agents, & validity`, ch:`CRADLEdeakin`, y:`2026`, kind:`영상`, ko:`퀸즐랜드대 제이슨 로지 교수가 생성형 AI가 학생의 생각하는 방식 자체를 바꾸고 있는지 묻고, 사람과 AI가 함께 생각할 때 평가 타당도를 어떻게 지킬지 짚어요.`, ln:`평가 타당도 · 학습 과정의 증거`, u:`https://www.youtube.com/watch?v=Igmg0FDvW3I`},
  {c:1, w:`평가 개혁`, kk:`CRADLE · Deakin`, ic:`trail`, t:`Chat GPT Webinar #5: Assessment reform for the Age of Artificial Intelligence.`, ch:`CRADLEdeakin`, y:``, kind:`영상`, ko:`포럼에서 인용된 TEQSA 권고(2023)와 같은 제목의 웨비나예요. 권고문과 함께 보세요.`, ln:`학습 과정의 증거`, u:`https://www.youtube.com/watch?v=8F5jZrFbjJY`},
  {c:1, w:`두 갈래 평가`, kk:`ASCILITE`, ic:`lanes`, t:`Business Ed SIG Webinar 18 March 2025 - Program-Level Assessment Design and the Two-Lane Approach`, ch:`ASCILITE`, y:`2025`, kind:`영상`, ko:`AI 사용을 확인하는 평가와 AI를 열어 두는 평가를 나눠 설계하는 'Two-Lane' 접근이에요.`, ln:`공통 평가 틀`, u:`https://www.youtube.com/watch?v=esnEair-RU0`},
  {c:1, w:`AI를 두려워 말고`, kk:`Werklund · Calgary`, ic:`rail`, t:`Don't Fear the Robot - Presentation by Professor Phillip Dawson`, ch:`Werklund School of Education`, y:``, kind:`영상`, ko:`생성형 AI가 학습 목표를 채운 듯한 결과물까지 만들어 내는 상황에서 평가를 어떻게 다시 설계할지, 평가 연구자 필립 도슨이 발표해요.`, ln:`공통 평가 틀`, u:`https://www.youtube.com/watch?v=ZEhRFVO6rr0`},
  {c:1, w:`형성평가 녹이기`, kk:`QTiP23 · 기조강연`, ic:`talk`, t:`QTiP23 Keynote: Emeritus Professor Dylan Wiliam`, ch:`Quality Teaching Academy`, y:`2023`, kind:`영상`, ko:`수업 중 분·일 단위로 학습을 확인하는 형성평가를 교실에 뿌리내리는 방법을 딜런 윌리엄이 설명해요. 과정을 보는 평가의 기본기를 다지기 좋아요.`, ln:`학습 과정의 증거`, u:`https://www.youtube.com/watch?v=ZZ743aMpNWs`},
  {c:2, w:`디지털교육전망 2026`, kk:`EduSkills OECD`, ic:`globe`, t:`Launch of the 2026 Digital Education Outlook`, ch:`EduSkills OECD`, y:`2026`, kind:`영상`, ko:`OECD 디지털교육전망 2026 발표 행사예요. '연구의 필요성'에 인용하는 보고서를 발표 현장에서 직접 들을 수 있어요.`, ln:`연구의 필요성`, u:`https://www.youtube.com/watch?v=um6BZFrD36k`},
  {c:2, w:`AI 리터러시 틀`, kk:`OECD · EC · Code.org`, ic:`five`, t:`Empowering Learners for the Age of AI: Draft AI Literacy Framework Launch`, ch:`CodeAI`, y:`2025`, kind:`영상`, ko:`유럽연합 집행위원회와 OECD가 Code.org와 함께 만든 초·중등 AI 리터러시 프레임워크(AILit) 초안 발표 행사예요(2025.5). 분과별 역량 목표를 잡을 때 국제 기준으로 대 보기 좋아요.`, ln:`전 분과 · 역량 기준`, u:`https://www.youtube.com/watch?v=5bDpqVGFVSE`},
  {c:2, w:`가드레일 없는 AI`, kk:`Edutopia`, ic:`rail`, t:`How AI Vaporizes Long-Term Learning`, ch:`Edutopia`, y:`2025`, kind:`영상`, ko:`고등학생 약 1,000명 연구(Bastani 외)를 바탕으로, 답을 바로 주는 AI가 연습 점수는 올려도 오래 남는 배움은 줄일 수 있다고 설명해요.`, ln:`바이브코딩 · 힌트형 튜터`, u:`https://www.edutopia.org/video/how-ai-vaporizes-long-term-learning/`},
  {c:2, w:`수업을 바꾸는 AI`, kk:`AI 101 for Teachers`, ic:`people`, t:`AI 101 for Teachers: Transforming Learning with AI`, ch:`CodeAI`, y:`2023`, kind:`영상`, ko:`와튼스쿨 이선·릴라 몰릭이 교실에서 AI 쓰는 법, 수업 규칙, AI 탐지기의 한계, 학생과 AI 이야기 나누기를 차례로 다뤄요.`, ln:`교사 행위주체성 · 교실 규칙`, u:`https://www.youtube.com/watch?v=cGWEYDt4Dt0`},
  {c:2, w:`생성형 AI와 교육`, kk:`OECD`, ic:`compare`, t:`How is Generative AI impacting education?`, ch:`OECD`, y:``, kind:`영상`, ko:`생성형 AI가 교육에 주는 영향을 OECD가 정리한 영상이에요.`, ln:`전 분과`, u:`https://www.youtube.com/watch?v=FTZus_AbJbc`},
  {c:2, w:`효과적인 활용`, kk:`EduSkills OECD`, ic:`share`, t:`OECD Insights for the effective use of GenAI in education + Q&A`, ch:`EduSkills OECD`, y:``, kind:`영상`, ko:`교육에서 생성형 AI를 효과적으로 쓰기 위한 OECD의 시사점과 질의응답이에요.`, ln:`교사 행위주체성`, u:`https://www.youtube.com/watch?v=Md2wOABWzLY`},
  {c:3, w:`세상을 겪는 AI`, kk:`티타임즈TV`, ic:`brain`, t:`맥주 한잔 마신 것 같은 AI를 개발해야 하는 이유 (장병탁 서울대 AI연구원장)`, ch:`티타임즈TV`, y:``, kind:`영상`, ko:`포럼 기조연설자 장병탁 교수가 글을 읽고 말하는 것만으로는 세상을 이해한다고 보기 어렵다며, 몸으로 세상을 겪으며 배우는 AI 이야기를 해요. 기조연설(1-6)의 '피지컬' 단계를 미리 들어 보기 좋아요.`, ln:`피지컬AI · 기조연설 1-6`, u:`https://www.youtube.com/watch?v=e_LN2m4CKhc`},
  {c:3, w:`5대 빅아이디어`, kk:`Raspberry Pi Foundation`, ic:`five`, t:`Teaching AI in K-12: AI4K12 project – Dave Touretzky & Fred Martin | Computing education research`, ch:`Raspberry Pi Foundation`, y:``, kind:`영상`, ko:`AI4K12를 이끈 연구자들이 K-12 AI 교육의 큰 그림을 설명하는 세미나예요.`, ln:`피지컬AI · 지각`, u:`https://www.youtube.com/watch?v=JNh_llZEmTQ`},
  {c:3, w:`머신러닝이란?`, kk:`CodeAI · How AI Works`, ic:`think`, t:`What is Machine Learning?`, ch:`CodeAI`, y:``, kind:`영상`, ko:`Code.org 'How AI Works' 시리즈의 한 편이에요. 머신러닝이 무엇이고 일상 어디에 들어와 있는지 짧게 보여 줘서 학생과 함께 보기 좋아요.`, ln:`AI 원리 수업`, u:`https://www.youtube.com/watch?v=KHbwOetbmbs`},
  {c:3, w:`데이터와 편향`, kk:`CodeAI · How AI Works`, ic:`scale`, t:`AI: Training Data & Bias`, ch:`CodeAI`, y:``, kind:`영상`, ko:`어떤 데이터로 학습했느냐가 AI의 예측을 어떻게 바꾸는지, 치우친 데이터가 왜 문제인지 보여 줘요.`, ln:`AI 윤리 · 데이터`, u:`https://www.youtube.com/watch?v=x2mRoFNm22g`},
  {c:3, w:`점수만 쫓는 AI`, kk:`OpenAI · 2016`, ic:`trail`, t:`Faulty reward functions in the wild`, ch:`OpenAI`, y:`2016`, kind:`영상·글`, ko:`보트 경주 게임에서 결승선 대신 점수 아이템만 맴도는 강화학습 AI 영상이 담긴 글이에요. 보상을 잘못 정하면 AI가 엉뚱하게 배운다는 걸 학생에게 보여 주기 좋아요.`, ln:`피지컬AI · 강화학습`, u:`https://openai.com/index/faulty-reward-functions/`},
  {c:4, w:`마음도 배워야 자란다`, kk:`2026 캠페인`, ic:`heart`, t:`2026 「마음도 배워야 자란다」 학생 마음건강 증진 캠페인 및 선포식`, ch:``, y:`2026`, kind:`영상`, ko:`학생 마음건강 증진 캠페인과 선포식 영상이에요. 사회정서교육이 모든 학교로 넓어진 정책 맥락을 보여 줘요.`, ln:`AI사회정서 · 정책 연계`, u:`https://www.youtube.com/watch?v=wmfGiUEXQRo`},
  {c:4, w:`K-사회정서학습`, kk:`EBS뉴스`, ic:`feel`, t:`학교에서 배우는 마음 관리…'K-사회정서학습' 내년부터 시작 [청소년 마음건강 심층 기획] / EBS뉴스 2024. 11. 12`, ch:`EBS뉴스`, y:`2024`, kind:`영상`, ko:`한국형 사회정서학습 도입을 다룬 EBS 심층 기획 뉴스예요.`, ln:`AI사회정서`, u:`https://www.youtube.com/watch?v=tGdS1uJIkco`},
  {c:4, w:`미술실의 사회정서`, kk:`교육부 · 클래스 업!`, ic:`heart`, t:`사회정서학습, 미술실로 들어오다│클래스 업! 교실을 깨워라`, ch:`교육부`, y:``, kind:`영상`, ko:`그리기에 자신 없는 학생도 자기 마음을 들여다보고 친구의 감정까지 이해하도록 돕는 고등학교 미술 수업이에요. 교과 안에 사회정서를 녹이는 장면을 볼 수 있어요.`, ln:`AI사회정서 · 교과 연계`, u:`https://www.youtube.com/watch?v=3iZ5QECQPiM`},
  {c:4, w:`교실 속 SEL 운영`, kk:`Seoul PBS · 알쓸긍정`, ic:`people`, t:`교실 속 사회정서학습 운영 실제(1)`, ch:`Seoul PBS`, y:`2024`, kind:`영상`, ko:`초등 교사가 교실에서 사회정서학습을 실제로 어떻게 운영하는지 들려주는 연수 영상이에요(2024 알쓸긍정).`, ln:`AI사회정서 · 학급 운영`, u:`https://www.youtube.com/watch?v=lroUq50LOVA`},
  {c:4, w:`SEL이란?`, kk:`CASEL`, ic:`share`, t:`What is Social and Emotional Learning (SEL)?`, ch:`CASEL`, y:`2021`, kind:`영상`, ko:`사회정서학습(SEL)이라는 말을 처음 정리한 CASEL이 교사·학생·학부모 목소리로 SEL이 무엇이고 왜 필요한지 3분 안쪽으로 보여 줘요.`, ln:`이론적 배경`, u:`https://www.youtube.com/watch?v=Y-XNp3h3h4A`},
  {c:4, w:`감정 이름 붙이기`, kk:`Dartmouth · 2024`, ic:`feel`, t:`The Dialogue Project Presents Marc Brackett on Emotional Intelligence`, ch:`Dartmouth`, y:`2024`, kind:`영상`, ko:`RULER를 만든 예일대 감정지능센터 마크 브래킷의 다트머스 강연이에요. 감정을 알아차리고 이름 붙이는 힘을 다뤄서 감정체크인 지표를 설계할 때 근거로 삼기 좋아요.`, ln:`AI사회정서 · 감정체크인`, u:`https://www.youtube.com/watch?v=EP1JBWQd9Cw`}
];

/* ── 자료집(GATE2026 정책자료집 v1.2) 내용 ── */
const FACTS = [
  [`주제`,`AI 시대, 인재를 다시 그리다 — 학습과 일의 변화하는 세계 속 교육의 새로운 역할`],
  [`일시·장소`,`2026.12.3(목) 10:00–17:00 · 호텔 나루 서울 엠갤러리`],
  [`주최·주관`,`교육부 / APEC국제교육협력원(ACE). 한-호주 대학 리더스 세미나는 주한호주대사관 공동`],
  [`참석`,`약 150명. 말레이시아·조지아·인도네시아 장관단과 각국 대표단`],
  [`당일 체결`,`한-말레이시아 기초교육 협력 MOU, 한-조지아 교육 협력 MOU (장관 축사 기준, 공식 보도자료 확인 필요)`]
];
const CLUSTERS = [
  [`사람과 교사`,`AI가 정교해질수록 또렷해지는 것`,[`교사는 대체되지 않는다`,`교사에 대한 투자`,`가르치는 사람의 역량`,`신뢰와 돌봄`,`혼자 말고 함께`]],
  [`배움`,`무엇을, 어떤 순서로`,[`질문하는 힘`,`먼저 혼자, 그다음 AI`,`핵심 지식`,`메타인지`,`생산적 고투`,`즐거운 배움`]],
  [`평가`,`결과물만으로는 알 수 없을 때`,[`결과에서 과정으로`,`대화 기반 평가`,`학습 과정의 증거`,`교사-AI 병렬 평가`,`적어야 가르친다`]],
  [`정책과 협력`,`각 나라가 꺼낸 카드`,[`교육기본법 AI 책무`,`AI 기본법`,`2027 AI 기초 교육과정`,`DigComp 3.0`,`AI 도구 접근 격차`,`국제 협력 MOU`]]
];
const ONE = `다섯 명의 연사가 모두 다른 말로 같은 이야기를 했어요. "AI가 정교해질수록 사람이 하는 일, 특히 교사가 하는 일은 더 또렷해진다."`;

/* 연설별 기록: 요약·시사점은 자료집 그대로 줄여 옮김. g = 연결 분과(0 사회정서 1 RAS 2 콘텐츠 3 바이브 4 피지컬, 9 공통) */
const SPEECH = [
  {id:`1-1`, k:`개회사`, t:`"학생이 실제로 무엇을 배웠는지 확인하는 일"`, who:`최은옥 교육부 장관 직무대행`, note:`녹음은 개회사 후반부부터`, p:8, g:[9],
   s:[`AI 시대 미래 인재의 조건으로 생활과 공동체의 문제를 해결하는 힘과 자신의 판단에 책임지는 자세를 꼽았어요.`,`AI를 학습에 쓸 때 핵심은 학생이 실제로 무엇을 배우고 어떤 역량을 길렀는지 확인하는 일이라고 했어요.`,`포럼 의제: 교육과정, 수업·평가 방식, 교사의 역할과 전문성.`,`정책 근거로 '모두를 위한 AI 인재양성 방안'(2025.11)과 교육기본법 개정(AI 활용 역량·AI 윤리 공적 책무)을 들었어요.`,`성공 사례만이 아니라 풀지 못한 과제까지 나누자고 제안했어요.`],
   i:[[`평가가 다음 쟁점이다`,`AI와 함께 만든 산출물에서 학생 몫을 어떻게 드러낼지(과정 기록, 구술 확인, 성찰지) 학교 차원의 기준이 필요해요.`],[`교육기본법 개정은 학교의 근거 조항`,`학교 교육과정·자율시간에서 AI 리터러시와 윤리 교육을 편성할 명분이 분명해져요. 조문과 시행 시점은 원문 확인이 필요해요.`],[`"풀지 못한 과제"를 말할 자리`,`현장의 시행착오를 정책 피드백으로 올릴 통로예요. 연구회·교사 공동체의 실천 기록이 그 근거가 돼요.`]]},
  {id:`1-2`, k:`축사`, t:`"가르치는 사람의 역량부터 업그레이드해야"`, who:`김희정 국회 교육위원장`, note:``, p:10, g:[9],
   s:[`'바담 풍' 비유와 부산 사투리 경험을 들어, 배움은 가까이에서 지도하는 사람의 역량에 크게 좌우된다고 했어요.`,`AI 시대 교육의 출발점은 교원 역량의 업그레이드와 이를 뒷받침하는 교육 당국의 지원이라고 강조했어요.`,`선생님은 학생과 함께 배우면서 동시에 가르쳐야 하는 이중의 부담을 진다고 짚었어요.`,`'윈도우(엿보기)'에서 '게이트(직접 들어가기)'로, 포럼 이름에 담긴 적극적 참여의 뜻을 풀었어요.`],
   i:[[`"선생님도 배워야 하는데, 동시에 가르쳐야 한다"`,`연수 시간, 수업 준비 시간, 동료 학습 공동체처럼 '배울 시간'을 제도로 요구할 수 있는 근거 발언이에요.`],[`교원 역량은 '교실에서의 지도 역량'`,`AI를 다루는 교사의 시범(검증하는 습관, 출처 확인, 한계 인정)이 곧 학생의 AI 리터러시가 돼요.`],[`국회 교육위원회 의제로 연결`,`연수 예산, AI 교육자료 지원, 업무 경감은 예산 사안이에요. 현장 단체가 데이터로 의견을 내기 좋은 시점이에요.`]]},
  {id:`1-3`, k:`축사 · MALAYSIA`, t:`"AI는 교사를 보완할 뿐, 결코 대체하지 않는다"`, who:`파들리나 시덱 말레이시아 교육부 장관`, note:`영어 연설`, p:12, g:[9,1],
   s:[`당일 오전 한-말레이시아 기초교육 협력 MOU를 체결했다고 밝혔어요.`,`교육 청사진 2026–2035가 포용·형평·인간 발달을 중심에 둔 디지털·AI 전환 방향을 제시한다고 했어요.`,`교육 분야 AI는 행정 간소화로 교사가 가르치는 일에 집중하게 하는 데 쓰겠다고 했어요.`,`2027 교육과정 AI 기초(기술·디지털 교과부터), AI 리터러시 지침, 교사 30만 명 이상 AI 연수.`,`"구슬이 서 말이라도 꿰어야 보배" — 데이터와 기술의 가치는 사람의 지혜와 윤리적 판단으로 꿰어야 생긴다고 했어요.`],
   i:[[`AI의 첫 쓸모를 '교사 행정 경감'으로`,`우리 학교도 공문·기록·통계 같은 반복 업무부터 AI 활용 우선순위를 정하자는 논의의 참고 사례예요.`],[`교과 속 AI 기초`,`기존 '기술·디지털' 교과에 넣는 방식은 정보 시수 확대, 학교자율시간 AI 융합 수업과 비교해 볼 만해요.`],[`리터러시 지침이 학교 수업 언어가 된다`,`학부모·교사·행정가·학생의 책임을 담은 틀은 학급 AI 사용 약속, 가정통신문에 그대로 옮겨 쓸 수 있어요.`],[`MOU 이후 교류 기회`,`교사 교류, 양국 학생 AI 윤리 토론 같은 공동 수업 프로젝트를 연구회 차원에서 제안해 볼 수 있어요.`]]},
  {id:`1-4`, k:`축사 · GEORGIA`, t:`"성공의 척도는 기술의 정교함이 아니라 사람에게 열린 기회"`, who:`기비 미카나제 조지아 교육과학청년부 장관`, note:`영어 연설`, p:15, g:[9],
   s:[`교육의 책임은 기술 사용법을 넘어 스스로 생각하고 책임 있게 행동하며 변화에 적응하는 사람을 기르는 것이라고 했어요.`,`일반·직업·고등교육 전반의 종합 개혁 속에서 디지털 전환과 AI의 책임 있는 통합을 중시해요.`,`학교급별 방향: 일반교육은 비판적·창의적·책임 있는 사용, 직업교육은 노동시장 연계, 고등교육은 윤리·질 관리·학문적 진실성.`,`교사는 변화의 중심이며, AI는 인간관계·전문적 판단·지도를 대신할 수 없다고 했어요.`,`AI가 기존 격차를 메워야지 새 격차를 만들면 안 된다며 한-조지아 교육 협력 MOU 체결을 알렸어요.`],
   i:[[`'전문적 판단'이라는 단어`,`AI 코스웨어 데이터, 자동 피드백을 쓸 때 최종 판단 주체가 교사라는 원칙을 학교 지침에 넣을 근거가 돼요.`],[`학교급별로 AI 교육의 결이 다르다`,`초등에서는 AI를 의심하고 확인하는 습관, 함께 쓰는 규칙 만들기가 우선이에요.`],[`격차 관점`,`기기·계정·유료 도구 접근 여부가 수업 참여를 가르지 않도록 학교 단위 점검이 필요해요.`]]},
  {id:`1-5`, k:`축사`, t:`"AI 시대 교실은 정답을 확인하는 곳이 아니라 마음껏 질문하는 곳"`, who:`하정우 국가인공지능전략위원회 부위원장`, note:``, p:18, g:[9,1],
   s:[`AI가 정교해질수록 역설적으로 인간 고유의 영역은 더 선명해진다고 했어요.`,`미래 인재의 핵심은 정답을 빨리 찾는 능력이 아니라 스스로 생각하고 질문하는 능력, 문제를 새롭게 정의하는 힘이에요.`,`이 힘은 '왜?'를 묻고 시행착오를 거치며 자라므로, 교실은 질문하고 실패해도 괜찮은 곳이 되어야 한다고 했어요.`,`위원회는 교실–대학–연구실–일터를 잇는 전 주기 인재양성 생태계와 안전한 공교육 AI 기반을 설계 중이에요.`,`즉석 발언: 사람보다 뛰어난 지능체와 살아갈 첫 세대의 정답을 아는 나라는 없으니 각국이 함께 시행착오를 나누자.`],
   i:[[`질문 중심 수업과 서·논술형 평가로`,`교육부 2026 업무계획의 '질문하는 학교'와 같은 방향이에요. 학생 질문의 질을 수업 목표와 평가 기준에 넣어 볼 때예요.`],[`'실패해도 되는 교실'은 평가 설계의 문제`,`첫 시도의 실패가 점수로 굳지 않도록 과정 중심 평가, 재도전 기회, 성찰 기록을 둬요.`],[`"안전한 공교육 AI 기반"을 지켜볼 것`,`개인정보 보호, 연령 적합성, 교사 관리 기능을 갖춘 AI가 생기면 교사 개인의 도구 검증 부담이 줄어요.`],[`"정답을 아는 나라는 없다"`,`학생과 함께 AI 사용 규칙을 만들고 고쳐 가는 과정 자체가 AI 시대 시민교육이에요.`]]},
  {id:`1-6`, k:`기조연설 1`, t:`AI 시대의 학습과 일: 산업계가 요구하는 미래 인재`, who:`장병탁 서울대 컴퓨터공학부 교수 · K-휴머노이드 연합 위원장`, note:`녹음 없음 · 슬라이드와 공개 발언 기준`, p:20, g:[4],
   s:[`현장 슬라이드는 AI의 발전을 예측 → 생성 → 에이전틱 → 피지컬 네 단계로 정리했어요.`,`연사는 올해 강연에서 AI가 언어에서 행동으로 나아가며, 다음 단계는 몸을 가진 AI라고 밝혀 왔어요(서울신문 2026.3.26).`,`한국은 제조·반도체·자동차 현장의 강점을 살려 피지컬 AI로 승부해야 하고, 병목은 '좋은 행동 데이터'라고 했어요(뉴시스 2026.7.8 등).`,`시도하고 고쳐 가는 AI 문화를 받아들이는 것이 가장 큰 과제라고 했어요.`,`교육·인재에 관한 구체 발언은 녹음이 없어 담지 못했어요.`],
   i:[[`네 단계는 수업 도입용 지도`,`추천·그림 생성처럼 아는 AI에서 출발해 스스로 일하는 AI, 몸을 가진 AI로 넓히면 AI를 '챗봇' 하나로 보는 시야를 깰 수 있어요.`],[`피지컬 AI 시대의 학습은 다시 '몸'으로`,`손으로 만들고 센서로 재고 실제 세계에서 확인하는 경험이 중요해져요. 피지컬 컴퓨팅, 메이커, 과학 탐구가 AI 교육의 한복판이에요.`],[`'시도하고 고쳐 가는 문화'는 교실 문화`,`첫 시도의 실패가 점수로 굳지 않는 평가 구조가 함께 가야 해요.`]]},
  {id:`1-7`, k:`기조연설 2 · AUSTRALIA`, t:`"AI-first 대학: 먼저 혼자 생각하고, AI는 검증의 대상으로"`, who:`필 라우펜버그 라트로브대 부총장`, note:`현장 통역 기반 정리자 재구성`, p:23, g:[9,0,1,2,3],
   s:[`AI 교육을 규정 준수 → 기술적 역량 → 전문직 형성의 세 층위로 나누고, 핵심은 전공 지식으로 AI 답을 검증하고 책임지는 주도성이라고 했어요.`,`학과별 산발적 도입 대신 대학 전체 교육과정을 재설계해요. 2027년 1학년 50개 교과목, 2030년 전 교과목(발언 기준).`,`수업: 먼저 혼자 → AI와 비교 → AI를 검증하고 판단 근거 대기. 이 순서가 AI를 '대체물'이 아닌 '검토 대상'으로 만들어요.`,`평가: AI 허용 뒤 서면 결과물만으로는 이해를 확인할 수 없어 대화 기반 평가와 학습 과정의 증거를 더해요.`,`교육적 마찰: 행정·절차 장벽은 AI로 줄이고, 설명·비판·판단 같은 지적 도전은 지켜요.`,`교수자 지원: 안전한 AI 환경, 활용법 공유, 학부모 상담 연습 로봇 Fletch.`],
   i:[[`'먼저 혼자, 그다음 AI' 순서`,`독서 감상문을 먼저 쓰고 → AI 감상문과 비교 → 놓친 장면·틀린 내용 찾기 → "믿을 수 있을까?" 근거 말하기.`],[`대화 기반 평가는 초등에서 이미 하는 일`,`"왜 그렇게 생각했어?", "다른 방법이면?"을 과정 중심 평가 기록에 남기면 학생 몫의 학습 증거가 돼요.`],[`교육적 마찰의 구별을 학교 AI 원칙 첫 줄로`,`반복 업무에는 AI를 적극 쓰고, 학생이 생각할 단계에서는 AI를 늦게 꺼내요.`],[`개인의 발견을 공동체 자산으로`,`한 교사의 활용법을 워크숍·튜토리얼로 나누는 일은 교사 연구회가 하는 일과 같아요.`],[`학부모 상담 연습 시뮬레이션`,`신규교사 연수, 교권 보호 연수에 바로 응용할 수 있어요.`],[`대학 이전부터 사고력 보호`,`금지보다 학습과학에 근거한 사용 순서와 활동 템플릿을 교사에게 주는 것이 현실적이에요.`]]},
  {id:`1-8`, k:`오찬 축사 · INDONESIA`, t:`"AI를 준비한다는 것은 곧 교사에게 투자하는 일"`, who:`인도네시아 초·중등교육부 대표 (이름·직함 확인 필요)`, note:`영어 연설`, p:28, g:[0,9],
   s:[`도시 교실과 외딴 섬 학교가 똑같이 혜택을 받는 혁신을 AI 교육의 출발점으로 삼았어요.`,`코딩·AI를 선택과목으로 단계적 도입하고, '깊은 학습' 교수법으로 마음챙김·의미·즐거움이 있는 배움을 추구해요.`,`AI는 설명과 수업 준비를 돕지만, 학생에게는 AI의 답을 의심하고 한계를 알아보는 판단력이 필요하다고 했어요.`,`교사는 신뢰와 돌봄의 관계 속에서 호기심·끈기·정직·공감·책임을 길러 주는 존재라서, AI 준비는 곧 교사 투자예요.`],
   i:[[`'즐거운 배움'이 정책 언어로`,`사회정서교육과 AI 교육을 떼어 놓지 않는 접근이라 감정 체크인, 관계 중심 수업과 맞닿아 있어요.`],[`섬 학교와 도시 학교`,`"가장 멀리 있는 학교에서도 되는가"를 먼저 묻는 관점은 도서·벽지·소규모 학교 지원 계획에 그대로 쓸 만해요.`],[`AI 답을 의심하는 힘은 신뢰에서 자란다`,`판단력을 기술로만 가르치지 않고, 교사가 정직과 책임을 몸으로 보여 주는 관계 안에서 길러요.`]]},
  {id:`1-9`, k:`세션 1 · 패널 토론`, t:`AI가 대체하기 어려운 인간 고유의 역량과 대학의 역할`, who:`좌장 김현철(고려대) · 베헤시티(맥쿼리대) · 도마니-푼탄(fit4internet) · 이상욱(한양대) · 송현주(연세대)`, note:`약 1시간 30분 녹음 대조`, p:30, g:[9,1,2,3],
   s:[`필요한 역량은 AI 리터러시, 사람과의 연결·협업, 인간 고유의 강점(창의·비판·주도성), 지식 기반 문제 해결력 네 갈래로 모였어요.`,`네 패널 모두 핵심 지식은 여전히 필요하다고 했어요. 답을 검증하고 질문을 세우려면 도메인 지식이 있어야 해요.`,`메타인지: AI 결과물이 좋으니 내가 배웠다고 착각하는 문제가 반복해서 나왔어요.`,`가르치는 법: 플립러닝 + 심층 토론, PBL, 경험 학습, 산업 협력.`,`평가: 결과물에서 과정으로, 지식에서 보편적 사고·수행 역량으로. AI 에이전트와 함께하는 구술 평가 실험도 소개됐어요.`,`거버넌스·형평성: 역량을 적고 평가해야 가르칠 수 있고, 상용 AI 도구 접근 비용이 새 격차가 되고 있어요.`],
   i:[[`질문이 줄어드는 시점이 초등학교 입학`,`질문을 칭찬하고 기록하고 평가 기준에 넣는 일부터 시작할 수 있어요.`],[`"암기는 이제 필요 없나요?"`,`핵심 지식은 외우고, 외운 지식을 쓰는 경험이 뒤따라야 해요. 학부모 안내문에 옮겨도 좋아요.`],[`'AI 덕분에 똑똑해졌다'는 착각 다루기`,`"AI 없이 다시 설명해 보기", "내가 한 부분과 AI가 한 부분 나눠 보기"가 초등 메타인지 수업이 돼요.`],[`쓰지 말아야 할 때를 아는 것도 역량`,`교실 약속 한 줄: "처음 생각은 내 머리로, 확인은 AI와 함께".`],[`교사 개인의 실험을 학교의 자산으로`,`학교 수업 나눔, 연구회 사례 공유가 그 빈칸을 메워요.`],[`AI 채점 보조는 교사가 최종 판단`,`같은 루브릭으로 따로 평가해 일치도를 보고, 이의 제기 절차와 최종 책임은 교사에게 둬요.`],[`역량을 같은 말로 부르기`,`초·중·고·대학과 직업이 하나의 역량 틀을 공유하면 AI 교육이 끊기지 않아요.`],[`유료 AI 도구 격차`,`학교·교육청 차원의 공용 AI 환경을 형평성 문제로 다뤄야 해요.`]]},
  {id:`1-10`, k:`세션 2`, t:`교사의 역할과 전문성`, who:`패널 명단 확인 필요`, note:`녹음·현장 기록 없음`, p:38, g:[9],
   s:[`이 세션은 녹음과 현장 기록이 없어 자료집에 싣지 못했어요.`,`발표 자료나 메모를 구하면 보강할 예정이에요. '확인 필요' 탭에 올려 두었어요.`], i:[]}
];
const QUOTES = [
  [`최은옥 교육부 장관 직무대행`,`학생이 실제로 무엇을 배웠는지 확인하는 일`,`1-1`],
  [`김희정 국회 교육위원장`,`가르치는 사람의 역량부터 업그레이드해야`,`1-2`],
  [`파들리나 시덱 말레이시아 교육부 장관`,`AI should complement and enhance teaching and learning — never, ever replace the invaluable role of teachers.`,`1-3`],
  [`기비 미카나제 조지아 교육과학청년부 장관`,`The true measure of our success will not be the sophistication of the technologies we adopt, but the opportunities they create for people.`,`1-4`],
  [`하정우 국가인공지능전략위원회 부위원장`,`그 방향을 이끄는 것은 정답이 아니라 질문에 있습니다.`,`1-5`],
  [`필 라우펜버그 라트로브대 부총장`,`AI 시대의 가장 큰 기회는 AI 자체가 아니라, 사람이 AI와 함께 무엇을 해낼 수 있게 되는가에 있다.`,`1-7`],
  [`인도네시아 초·중등교육부 대표`,`Preparing for AI therefore means investing in teachers.`,`1-8`],
  [`울리케 도마니-푼탄 fit4internet`,`What is not described is hardly taught. And what is not assessed is not valued.`,`1-9`],
  [`칠리지 마르왈라 유엔대 총장(영상)`,`Without deliberate action, a new digital divide will emerge, one that magnifies existing inequalities.`,`1-9`],
  [`울리케 도마니-푼탄 fit4internet`,`Employers don't hire frameworks, they hire people whose competencies they can recognize.`,`1-9`]
];

/* Part 3 · 교실로 가져갈 질문 */
const CONNECT = [
  [`지킬 어려움`,`라트로브대의 '교육적 마찰'(1-7)과 세션 1의 '생산적 고투'(1-9)는 같은 이야기예요. 행정·절차의 장벽은 AI로 줄이되, 배움에 필요한 생각의 어려움은 지켜요.`],
  [`먼저 혼자, 그다음 검증`,`'논문을 먼저 스스로 평가한 뒤 AI 평가와 비교'(1-7)는 오후의 핵심 지식·메타인지·학습 착각 논의(1-9)와 맞물려요. 머릿속 기준이 있어야 AI를 검증할 수 있어요.`],
  [`말로 확인하는 평가`,`대화 기반 평가(1-7), 교사-AI 병렬 구술평가(1-9), "실제로 무엇을 배웠는지 확인"(1-1)이 한 줄로 이어져요.`],
  [`현실 문제로 배우기`,`AI Business Studio(1-7)와 연세대 사회혁신 교과목(1-9). 교실 안 문제가 아니라 진짜 문제를 찾게 하는 경험 학습이에요.`],
  [`혼자 말고 함께`,`교수자 활용법 공유(1-7), DigComp 실천공동체 1,300명(1-9), 각국의 교사 지원과 국제 협력(1-3·1-4·1-8). 한 사람의 시도를 공동체 자산으로 만드는 구조예요.`]
];
const QUESTIONS = [
  [`학생이 실제로 배운 것을 무엇으로 확인하는가?`,`산출물 외에 과정 기록, 구술 설명, 성찰지를 어떻게 남길지.`],
  [`AI의 진단·추천을 교사가 최종 판단하는 절차가 있는가?`,`AI 코스웨어·자동 채점 결과를 성적·상담에 쓰는 기준.`],
  [`학생이 마음껏 질문하고 틀려도 되는 장면이 한 차시에 몇 번 있는가?`,`질문의 질을 목표와 평가 기준에 넣는 방법.`],
  [`학급 AI 사용 약속과 가정 안내문이 있는가?`,`말레이시아 리터러시 지침, 호주 6원칙을 참고해 학교판 한 쪽 원칙 만들기.`],
  [`우리 교실에서 학생의 질문은 늘고 있는가, 줄고 있는가?`,`질문을 칭찬하고 기록하고 평가에 넣는 방법.`],
  [`선생님이 배울 시간은 어디에 있는가?`,`연수 이수 시간이 아니라 동료와 함께 시도하고 나누는 시간을 학교 일정에 확보하기.`]
];
const RESEARCH = [
  [`'먼저 혼자, 그다음 AI'는 효과가 있을까`,`스스로 생각한 뒤 AI를 검증한 학생이 AI 없는 새 과제에서도 잘할까`,[`전이 과제`,`사전·사후 비교`],1],
  [`질문을 이끄는 AI 독서와 호기심`,`AI가 질문을 유도하면 아이들의 질문이 깊어지고 스스로 묻게 될까`,[`질문 빈도·깊이`,`자발성 관찰`],1],
  [`교사와 AI가 따로 채점하면`,`같은 루브릭으로 평가할 때 둘은 얼마나 일치하고 어디서 갈릴까`,[`평가 일치도`,`편향 점검`,`최종 판단은 교사`],2],
  [`마음과 관계, 그리고 AI`,`감정 체크인과 관계 활동이 AI 수업의 주도성과 즐거움을 높일까`,[`사회정서학습`,`학습 주도성`],0],
  [`가치가 부딪칠 때 AI에게 무엇을 맡길까`,`목적함수·리워드 해킹을 소재로 한 토론이 윤리적 판단을 기를까`,[`가치 갈등 토론`,`AI 윤리`],3],
  [`작게 쪼갠 교사 AI 연수`,`짧은 모듈과 실천공동체로 연수하면 수업이 실제로 바뀔까`,[`마이크로 크리덴셜`,`교원 역량 틀`],9]
];
const FRICTION = [[`서류와 행정 절차`,`도움을 청하러 찾아다니는 일`,`공문·알림장 같은 반복 업무`],[`내 답을 설명하기`,`비판적으로 따져 보기`,`판단을 검증하기`]];
const PROC = [[`완성된 결과물 하나로 평가`,`과정 기록, 중간 발표, 동료 학습까지`],[`전공 지식을 외웠는지 평가`,`두루 쓰이는 사고력과 수행 능력`],[`시험지로 한 번에 평가`,`토론에서 '똑똑한 이야기'에 별 주기`],[`교수 혼자 하는 구술 면담`,`교수와 AI 에이전트가 따로 구술 평가`]];

/* 분과별 자료집 근거(쪽) */
const GBOOK = [
  [[`1-7 사례 ⑥ 학부모 상담 로봇 Fletch`,24],[`1-8 깊은 학습: 마음챙김·의미·즐거움`,28],[`1-4 AI는 관계와 전문적 판단을 대신 못 해요`,15]],
  [[`1-7 사례 ① 먼저 혼자, AI는 비판의 대상`,24],[`1-9 핵심 지식·메타인지·학습 착각`,31],[`1-5 질문하는 교실`,18]],
  [[`1-7 사례 ② 대화 기반 평가`,24],[`1-9 평가는 결과물에서 과정으로`,35],[`2-1 생성형 AI 결과물 표시 의무`,41]],
  [[`1-7 사례 ④⑤ 교수자가 만든 대시보드`,24],[`1-9 목적함수는 사람이 준다`,30],[`용어 사전: 리워드 해킹`,33]],
  [[`1-6 예측 → 생성 → 에이전틱 → 피지컬`,20],[`용어 사전: 피지컬 AI·행동 데이터`,22],[`1-7 Aglantis 스마트 관개·LEAP`,24]]
];

/* 용어 사전(자료집) [말, 영문, 뜻, 예, 쪽] */
const TERMS = [
  [`피지컬 AI`,`Physical AI`,`센서와 몸으로 현실 세계를 알아보고 직접 움직이는 AI.`,`휴머노이드 로봇, 자율주행차`,22],
  [`행동 데이터`,`Action Data`,`사람이나 기계가 실제로 움직인 기록. 피지컬 AI를 가르치는 교과서 같은 자료.`,`컵을 집어 드는 손의 움직임`,22],
  [`에이전틱 AI`,`Agentic AI`,`목표만 주면 스스로 계획을 세우고 여러 단계를 거쳐 일을 끝내는 AI.`,`자료를 찾아 정리하고 보고서까지 쓰는 AI`,22],
  [`주도성`,`Agency`,`좋은 질문을 던지고, AI 답에 이의를 달고, 결과까지 책임지는 힘.`,``,26],
  [`전문직 형성`,`Professional Formation`,`AI 활용을 자기 전공의 실력으로 키워 가는 과정.`,``,26],
  [`대화 기반 평가`,`Dialogic Assessment`,`결과물과 함께 학생과 직접 이야기를 나누며 이해했는지 확인하는 평가.`,``,26],
  [`교육적 마찰`,`Educational Friction`,`배우는 길의 어려움 가운데 AI로 없앨 것과 교육이 지킬 것을 나누는 생각.`,``,26],
  [`디지털 역량 프레임워크`,`DigComp`,`유럽연합이 정한 디지털 역량의 공통 틀. 2025년 11월 3.0판에서 모든 영역에 AI를 넣었어요.`,``,33],
  [`생산적 분투`,`Productive Struggle`,`새로운 걸 배울 때 꼭 겪어야 하는 어려움. AI가 대신 건너뛰게 하지 않고 지켜요.`,``,33],
  [`디지털 주권`,`Digital Sovereignty`,`내 데이터와 쓰는 도구를 스스로 고르고 다스리는 힘.`,``,33],
  [`리워드 해킹`,`Reward Hacking`,`AI가 사람의 의도와 다르게 점수 기준만 채우는 길을 찾아내는 일.`,`보트 경주 게임 AI가 결승선 대신 점수 아이템만 빙빙 돌기`,33],
  [`고영향 AI`,`High-impact AI`,`사람의 생명·안전·기본권에 큰 영향을 주는 AI. AI 기본법은 교육을 포함한 10개 영역을 정했어요.`,`사람 개입 없이 학생 평가를 확정하는 AI`,40],
  [`AI 중점학교`,`AI focus school`,`정보·AI 수업 시간을 늘려 운영하는 학교. 2028년까지 2,000곳으로 늘릴 계획이에요.`,``,40],
  [`AIGE`,`AI Governance and Ethics`,`말레이시아 과학기술혁신부의 AI 거버넌스·윤리 지침(2024.9). 자율 지침이에요.`,``,40],
  [`학교 생성형 AI 프레임워크`,`Australian Framework`,`호주 교육장관회의가 승인한 학교용 6원칙(2023.10). 해마다 다시 검토해요.`,``,40],
  [`깊은 학습`,`Pembelajaran Mendalam`,`인도네시아의 교수법 원칙. 마음챙김·의미·즐거움이 있는 배움으로, 기계학습의 딥러닝과는 달라요.`,``,40]
];

/* Part 2 · 참가국 정책 [제목, 한 줄, 묶음[[묶음명,[[정책,내용,확인필요?]]]], 교실에서, 쪽, 출처] */
const NATIONS = [
  {n:`대한민국`, en:`REPUBLIC OF KOREA`, h:`AI 기본법 시행 첫해, 교육기본법에 AI 책무를 담다`, p:41, b:[
    [`국가 AI 법·전략`,[[`AI 기본법`,`2026.1.22 시행. 국가인공지능전략위원회를 컨트롤타워로 법제화하고 2025.12.30 개정으로 근거를 보강했어요.`],[`고영향 AI`,`교육을 포함한 10개 영역에서 기본권에 중대한 영향을 주며 사람 개입 없이 작동하는 AI. 최종 결정에 사람이 개입하면 제외.`],[`생성형 AI 표시`,`결과물임을 알 수 있게 표시, 딥페이크는 명확히. 최소 1년 이상 계도기간.`],[`국가 AI 계획`,`대한민국 인공지능 행동계획(인공지능기본계획 2026–2028).`,1]]],
    [`교육 분야 AI`,[[`교육기본법 개정`,`2026.4.23 국회 통과. AI 기술 활용과 윤리 확립을 위한 국가 책무 명문화.`,1],[`AI 인재양성 방안`,`2025.11.10. AI 중점학교 730곳 → 2,000곳(2028), 시도 AI 교육지원센터, 질문하는 학교 선도학교 200곳(2027).`],[`2026 업무계획`,`AI 중점학교 시수 초 34→68, 중 68→102시간. 'K교육 AI', 질문 중심 수업·서논술형 평가 확대.`],[`AI 디지털교과서`,`2025.8 '교육자료'로 지위 변경. 2025학년도 채택 학교 32%. 발행사 소송 2026.7.23 각하.`]]],
    [`윤리 원칙`,[[`교육분야 AI 윤리원칙`,`대원칙 '사람의 성장을 지원하는 인공지능'. 학습자 주도성, 교수자 전문성 존중, 기술의 합목적성.`,1],[`AI 기본법과 교육`,`학생 평가·진로 같은 중대한 결정에 AI를 쓸 때 사람의 최종 판단이 법적 쟁점이 돼요.`]]]],
   c:`AI 코스웨어가 진단·추천을 하더라도 성적·진급·진로 결정은 교사가 확인하고 판단한다는 절차를 학교 규정에 적어 두면 안전해요.`,
   src:[[`정책브리핑 AI 기본법`,`aiact`],[`인재양성 방안`,`talent`],[`교육기본법 개정`,`eduLaw`],[`2026 업무계획`,`moePlan`],[`AI교과서 소송`,`aidt`],[`윤리원칙 공청회`,`ethics`]]},
  {n:`말레이시아`, en:`MALAYSIA`, h:`2027 교육과정 AI 기초, 교사 32만 명 연수, 자율 윤리 지침`, p:43, b:[
    [`국가 AI 전략·윤리`,[[`AIGE 국가 지침`,`2024.9 과학기술혁신부(MOSTI) 발표, 자발적 지침. 7대 원칙: 공정성, 신뢰성·안전·통제, 개인정보·데이터 보안, 포용성, 투명성, 책임성, 인간의 이익.`],[`정부 AI 도입`,`총리가 부처·기관 전반의 디지털·AI 도입 확대를 주문(장관 축사 기준).`]]],
    [`교육 분야 AI`,[[`교육 청사진`,`Malaysia Education Blueprint 2026–2035. 학교 자율성, 학생 발달, 디지털·AI 통합, 괴롭힘·정신건강, 형평성. 2026–2036 표기도 있어요.`,1],[`2027 교육과정`,`'기술·디지털' 교과로 초·중등 AI 기초. 사실 확인, 의심스러운 답 평가, 윤리적 사용이 목표.`],[`교사 연수`,`329,414명 이수(2026.10.29 하원 답변). 학생 150만 명 이상이 STEM·프로그래밍·로봇으로 AI 경험.`],[`AI 리터러시 지침`,`비판적·안전·윤리적 사용, 학부모·교사·행정가·학생·지역사회 책임. 시행일은 보도마다 달라 확인이 필요해요.`,1],[`한국과의 협력`,`2026.12.3 한-말레이시아 기초교육 협력 MOU(장관 축사).`]]]],
   c:`학부모까지 책임 주체로 넣은 리터러시 지침은 학급 AI 사용 약속과 가정통신문의 틀로 옮겨 쓰기 좋아요.`,
   src:[[`The Star`,`star`],[`RTM`,`rtm`]]},
  {n:`조지아`, en:`GEORGIA`, h:`교육개혁의 해, 민관 협력으로 여는 학교 AI 리터러시`, p:44, b:[
    [`국가 AI 전략·규제`,[[`국가 AI 전략`,`'국가 AI 전략 지침 원칙' 문서는 공개돼 있지만 정식 채택 전략은 확인되지 않았어요.`,1],[`국제 규범`,`유럽평의회 AI 기본협약 2024.9 서명(비준 미확인). 법무부가 AI 법률센터 개설 계획.`]]],
    [`교육 분야 AI`,[[`교육개혁`,`2025 발표, 2026 주요 시행. 국립대 신입생 무상교육(2026.9.1~), 단일 교과서, 초등 입학 6세, 수업 중 휴대전화 금지.`],[`학교 AI 리터러시`,`GAIA·TBC 은행과 교육과학청년부 협력. 2026 상반기 12개교 약 200명 시범 → 2026–27학년도 선택과목·방과후(최대 30개교, 교사 80명+ 연수).`],[`AI 영재`,`국가 AI 올림피아드(8~12학년) 2회째, 국제 AI 올림피아드 참가.`],[`장관 축사 속 방향`,`일반교육 비판적·창의적·책임 있는 사용, 직업교육 노동시장 연계, 고등교육 학문적 진실성. 2026.12.3 한-조지아 MOU.`]]]],
   c:`학교 AI 프로젝트 수치는 민간 파트너 발표 기사 기준이에요. 정부 공식 문서로는 확인하지 못했어요.`,
   src:[[`Georgia Today`,`geoAI`],[`OC Media`,`geoReform`],[`IDFI`,`idfi`]]},
  {n:`호주`, en:`AUSTRALIA`, h:`학교 생성형 AI 프레임워크를 매년 고치는 나라`, p:45, b:[
    [`국가 AI 전략·윤리`,[[`National AI Plan`,`2025.12. 기회 포착 / 혜택 확산 / 호주인의 안전. 책임 있는 AI 마이크로크리덴셜 15만 명+ 등록, AI Safety Institute 추진.`],[`AI 윤리 원칙`,`2019 자발적 8원칙과 자율 안전 표준을 발전시킨 Guidance for AI Adoption(2025.10.21).`]]],
    [`교육 분야 AI`,[[`학교 생성형 AI 프레임워크`,`2023.10.5 승인, 2024년 1학기 시행. 6원칙: 교수·학습, 인간·사회적 웰빙, 투명성, 공정성, 책무성, 개인정보·보안·안전.`],[`2024 검토`,`2025.6 승인. 딥페이크 같은 새 위험까지 예견했다고 평가하고 매년 검토하기로 합의.`],[`주정부 사례`,`NSW NSWEduChat, 남호주 EdChat 등 교육청이 직접 운영하는 학교용 생성형 AI.`,1],[`라트로브대`,`2024.11 'AI-first' 전략. ChatGPT Edu 확대, 호주 첫 AI MBA, AI공학 학사 2027 첫 입학, AI Business Studio(1,000곳+ 목표).`]]]],
   c:`짧고 명확한 학교용 원칙 문서를 해마다 고쳐 가는 방식은 우리 학교 AI 원칙 만들기에 바로 참고할 수 있어요.`,
   src:[[`학교 프레임워크`,`auFw`],[`2024 검토`,`auRev`],[`National AI Plan`,`auPlan`],[`iTnews`,`itnews`]]},
  {n:`인도네시아`, en:`INDONESIA`, h:`초등 5학년부터 코딩·AI 선택과목, '깊은 학습'과 함께`, p:46, b:[
    [`교육 분야 AI`,[[`담당 부처`,`초·중등교육부, 장관 압둘 무티. 오찬 축사 연사가 장관 본인인지는 확인이 필요해요.`,1],[`코딩·AI 과목`,`2025.5 교육과정 준비·교사 연수 시작, 2026.7 기준 초등 5학년 선택과목 시행 중. 가르친 시간을 교사 수업시수·자격 인증과 연계 추진.`],[`필수화 계획`,`인력·인프라가 갖춰지면 모든 학교 필수 과목으로(2026.7 장관 발언). 시점 미정.`]]],
    [`교수법·윤리`,[[`깊은 학습`,`Pembelajaran Mendalam. 마음챙김·의미·즐거움이 있는 배움, 개념 이해와 기능 숙달 중심.`],[`AI 윤리`,`2026 아세안 교육장관회의에서 교육 분야 윤리적 AI 사용에 합의, AI 사용의 '예의(keadaban)' 강조. 지침 문서는 확인 필요.`,1],[`장관 메시지`,`"AI는 도구일 뿐, 교육은 여전히 인격을 기르는 일"(2026.2).`]]]],
   c:`연수 교사 수·운영 학교 수 같은 규모는 공개 보도에서 찾지 못했어요.`,
   src:[[`ANTARA(2025.5)`,`antara1`],[`ANTARA(2026.2)`,`antara2`],[`Gebrak`,`gebrak`]]}
];
const COMPARE = {
  head:[`대한민국`,`말레이시아`,`조지아`,`호주`],
  rows:[
    [`국가 AI 규범`,`AI 기본법(구속력, 2026.1 시행)`,`AIGE 지침(자발적, 2024.9)`,`전략 지침 원칙 단계, CoE 협약 서명`,`국가 AI 계획(2025.12), 자발적 윤리 원칙·도입 지침`],
    [`학교 AI 교육`,`정보 교과 시수 확대, AI 중점학교, 학교자율시간`,`기술·디지털 교과에 AI 기초(2027)`,`AI 선택과목·방과후(2026–27), 민관 협력`,`주정부별 교육과정, 국가 프레임워크로 사용 원칙`],
    [`학교용 AI 지침`,`교육분야 AI 윤리원칙, 교과 연계 AI 윤리 콘텐츠`,`교육부 AI 리터러시 지침`,`확인되지 않음`,`학교 생성형 AI 프레임워크(2023, 매년 검토)`],
    [`교사 지원`,`예비교원~현직 AI 역량, 시도 AI 교육지원센터`,`교사 32만 명 연수`,`프로젝트 참여 교사 80명+ 연수`,`교사 업무 경감 목적 시범사업`]
  ],
  common:`AI는 교사를 대체하지 않는다 · 비판적이고 책임 있는 사용 · 격차 해소 · 사람의 최종 판단`,
  see:`한국은 네 나라 중 유일하게 구속력 있는 AI 기본법과 교육기본법상의 AI 책무를 모두 갖췄어요. 다만 호주처럼 학교 현장을 위한 짧고 명확한 원칙 문서를 매년 고쳐 가는 방식은 아직 약해요. 우리 학교에 필요한 건 법보다 한 단계 아래, 교사가 수업 전에 펼쳐 보는 한두 쪽짜리 원칙일지 몰라요.`
};

/* 플립북 차례 [쪽, 이름] */
const TOC = [[1,`표지`],[2,`일러두기·차례`],[4,`포럼 한눈에 보기`],[7,`Part 1 연설별 기록`],[8,`1-1 개회사`],[10,`1-2 축사 · 국회`],[12,`1-3 말레이시아`],[15,`1-4 조지아`],[18,`1-5 축사 · 하정우`],[20,`1-6 기조연설 1`],[23,`1-7 기조연설 2`],[28,`1-8 인도네시아`],[30,`1-9 세션 1`],[38,`1-10 세션 2`],[39,`Part 2 참가국 정책`],[40,`용어 사전`],[41,`2-1 대한민국`],[43,`2-2 말레이시아`],[44,`2-3 조지아`],[45,`2-4 호주`],[46,`2-5 인도네시아`],[47,`2-6 비교`],[49,`Part 3 교실로 가져갈 질문`],[50,`다섯 갈래`],[51,`여섯 가지 질문`],[52,`여섯 가지 주제`],[53,`참고 자료`]];
const PAGES = 54;
