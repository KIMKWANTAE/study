import React, { useState, useEffect } from 'react';
import { Copy, Check, Terminal, Briefcase, User, Cpu, BookOpen, Menu, X, ChevronRight } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('basics');
  const [copiedId, setCopiedId] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState(false);

  // 카피 기능
  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setNotification(true);
      setTimeout(() => {
        setCopiedId(null);
        setNotification(false);
      }, 2000);
    });
  };

  // 데이터 정의
  const categories = [
    { id: 'basics', name: '기본 원칙 & 예제', icon: <BookOpen size={20} /> },
    { id: 'advanced', name: '고급 추론 기법', icon: <Cpu size={20} /> },
    { id: 'marketing', name: '마케팅 & 콘텐츠', icon: <Terminal size={20} /> },
    { id: 'business', name: 'PR/HR/제품/회의', icon: <Briefcase size={20} /> },
    { id: 'personal', name: '개인 & 구직', icon: <User size={20} /> },
  ];

  const data = {
    basics: [
      {
        id: 'b1',
        title: '프롬프트 핵심 공식 6요소',
        desc: '완벽한 프롬프트를 구성하기 위한 필수 요소입니다.',
        tags: ['공식', '구조'],
        content: `### 프롬프트 작성 핵심 공식
1. **Task (작업)**: [동사로 시작하는 명확한 작업 지시]
2. **Context (맥락)**: [배경, 성공의 정의, 환경 정보]
3. **Exemplars (예시)**: [원하는 결과물의 예시 데이터]
4. **Persona (페르소나)**: [AI에게 부여할 역할 (예: 마케팅 전문가)]
5. **Format (형식)**: [결과물 형식 (표, 마크다운, 리스트 등)]
6. **Tone (어조)**: [원하는 감정이나 말투 (예: 친근하게, 전문적으로)]`
      },
      {
        id: 'b2',
        title: '운동 프로그램 요청 (기본 예제)',
        desc: 'Context와 Task를 결합한 기본적인 요청입니다.',
        tags: ['건강', '계획'],
        content: `나는 70kg 남성이고, 향후 3개월 동안 5kg의 근육량을 늘리고 싶다. 일주일에 두 번, 한 시간씩만 체육관에 갈 시간이 있다. (Context)
내가 따라야 할 3개월 훈련 프로그램을 알려달라. (Task)`
      },
      {
        id: 'b3',
        title: '이메일 작성 (종합 공식 적용)',
        desc: '페르소나, 맥락, 작업, 형식, 톤을 모두 갖춘 예제입니다.',
        tags: ['이메일', '비즈니스'],
        content: `[Persona] 당신은 Apple의 선임 제품 마케팅 관리자이다.
[Context] Tesla와 협력하여 최신 Apple Car를 공개했고, 목표보다 200% 높은 12,000건의 선주문을 받았다.
[Task] 상사 팀 쿡에게 이 긍정적인 소식을 공유하는 이메일을 작성하라.
[Format] tldr 섹션, 프로젝트 배경, 비즈니스 결과 섹션이 포함되어야 한다.
[Tone] 명확하고 간결한 언어를 사용하고 자신감 있고 친근한 어조로 작성하라.`
      },
      {
        id: 'b4',
        title: '복잡한 작업 분해 (Chain of Thought)',
        desc: '큰 목표를 단계별로 나누어 질문하는 방식입니다.',
        tags: ['기획', '아이디어'],
        content: `1단계: 50대 남성을 위한 취미 유튜브 채널 '50의 발견'을 기획 중이야. 다른 채널과 차별화할 수 있는 핵심 컨셉 세 가지를 제안해 줘.
2단계: (답변 후) 그중 은퇴 후 제2의 직업이 될 수 있는 취미 컨셉으로 가자. 이 컨셉에 맞는 영상 카테고리 다섯 개를 만들어 줘.
3단계: (답변 후) 목공 카테고리 좋네. 초보자가 30만 원으로 시작할 수 있는 원목 도마 만들기 영상 아이디어를 촬영 순서와 함께 제안해 줘.`
      }
    ],
    advanced: [
      {
        id: 'a1',
        title: '퓨샷 (Few-Shot) 프롬프팅',
        desc: '예시를 제공하여 답변의 패턴을 학습시킵니다.',
        tags: ['패턴학습', '예시'],
        content: `다음은 텍스트의 감정을 분석하는 예시입니다.

입력: 이 영화는 정말 시간 낭비였어.
감정: 부정적

입력: 배우들의 연기가 훌륭하고 스토리가 탄탄했어.
감정: 긍정적

입력: [분석할 문장을 입력하세요]
감정:`
      },
      {
        id: 'a2',
        title: '생각의 트리 (Tree of Thought)',
        desc: '여러 옵션을 탐색하고 평가하여 최적의 답을 도출합니다.',
        tags: ['논리', '의사결정'],
        content: `[문제 상황]에 대해 세 가지 서로 다른 해결 전략을 제안해 줘.
각 전략의 장단점과 예상 비용, 성공 확률을 스스로 평가해.
비합리적인 대안은 가지치기(제외)하고, 가장 논리적이고 효과적인 최종 안 하나를 선택한 뒤 그 선택 이유를 설명해 줘.`
      },
      {
        id: 'a3',
        title: '자기 성찰 (Self-Reflection)',
        desc: 'AI가 스스로 결과물을 비평하고 개선하게 합니다.',
        tags: ['품질향상', '검토'],
        content: `위에서 작성한 답변을 객관적인 비평가 입장에서 다시 읽어봐.
논리적 약점, 근거 부족, 혹은 지루한 부분이 있다면 지적해 줘.
그 비평을 바탕으로 내용을 보완하여 더 완벽한 최종 버전을 다시 작성해 줘.`
      },
      {
        id: 'a4',
        title: '메타 프롬프팅 (Meta Prompting)',
        desc: 'AI가 나에게 필요한 정보를 되묻게 하여 최적의 프롬프트를 만듭니다.',
        tags: ['프롬프트설계'],
        content: `당신은 세계 최고의 프롬프트 설계 전문가이다.
나의 목표는 [목표: 예 - 효과적인 다이어트 식단 짜기]이다.
이 목표를 달성하기 위해 당신이 나에게 물어봐야 할 핵심 질문들을 리스트업 해 줘.
내가 그 질문에 답하면, 그 정보를 바탕으로 가장 효과적인 최종 프롬프트를 당신이 직접 작성해 줘.`
      }
    ],
    marketing: [
      {
        id: 'm1',
        title: '블로그 게시물 생성',
        desc: 'Jasper 스타일의 블로그 포스팅 템플릿입니다.',
        tags: ['블로그', '콘텐츠'],
        content: `[Task]: 블로그 게시물을 작성해 주세요.
[Topic]: [주제 입력]
[Target Audience]: [대상 독자 입력]
[Campaign Goal]: [캠페인 목표 입력]
[Key Messages]:
1. [핵심 메시지 1]
2. [핵심 메시지 2]
3. [핵심 메시지 3]
[Tone]: 전문적이면서도 읽기 쉽게`
      },
      {
        id: 'm2',
        title: '랜딩 페이지 카피 (PAS 프레임워크)',
        desc: '문제-심화-해결 구조의 세일즈 카피입니다.',
        tags: ['랜딩페이지', '세일즈'],
        content: `[Product]: [제품/서비스 명]
[Feature]: [제품의 주요 특징]

위 정보를 바탕으로 PAS(Problem-Agitation-Solution) 프레임워크를 사용하여 랜딩 페이지 카피를 작성해 줘.
1. Problem (문제): 사용자의 고통 포인트(Pain Point)를 명확히 제시.
2. Agitation (심화): 그 문제가 해결되지 않았을 때의 스트레스나 비용을 강조.
3. Solution (해결): 우리 제품이 그 문제를 어떻게 완벽하게 해결하는지 제시.`
      },
      {
        id: 'm3',
        title: '이메일 시퀀스 (온보딩/출시)',
        desc: '상황에 따른 연속 이메일 작성 템플릿입니다.',
        tags: ['이메일마케팅', '자동화'],
        content: `[Situation]: [상황: 예 - 신규 회원 가입 / 제품 출시]
[Product]: [제품/서비스 명]
[Goal]: [목표: 예 - 유료 전환 / 기능 사용 유도]

위 상황에 맞는 3단계 이메일 시퀀스를 작성해 줘.
- 이메일 1: 환영 및 가치 제안 (흥미 유발)
- 이메일 2: 주요 기능 소개 및 사회적 증거(사례) 제시
- 이메일 3: 특별 제안 및 명확한 행동 유도(CTA)`
      },
      {
        id: 'm4',
        title: '소셜 미디어 콘텐츠 재사용',
        desc: '긴 콘텐츠를 쪼개서 SNS용으로 변환합니다.',
        tags: ['SNS', '재가공'],
        content: `[Original Content]: 아래의 긴 블로그 글/기사를 분석해 줘.
(여기에 원본 글 붙여넣기)

[Task]: 위 내용을 바탕으로 다음을 생성해 줘.
1. LinkedIn 게시물 3개 (전문적인 톤, 인사이트 강조)
2. 트위터(X) 스레드 1개 (5개의 트윗으로 구성, 핵심 요약)
3. 인스타그램용 카드뉴스 문구 5장 분량`
      }
    ],
    business: [
      {
        id: 'bus1',
        title: '위기 커뮤니케이션 성명서 (PR)',
        desc: '위기 상황 발생 시 신속한 초기 대응을 위한 템플릿입니다.',
        tags: ['PR', '위기관리'],
        content: `[Situation]: [발생한 위기 상황/사고 내용]
[Company Stance]: [회사의 입장: 예 - 전적인 책임 인정 및 사과 / 사실 관계 확인 중]
[Action Plan]: [현재 취하고 있는 조치 사항]

위 정보를 바탕으로 언론 및 대중에게 발표할 공식 성명서 초안을 작성해 줘.
진정성 있고 책임감 있는 어조를 유지하며, 추측성 발언은 배제하고 사실과 향후 계획에 집중해 줘.`
      },
      {
        id: 'bus2',
        title: '성과 평가 피드백 (HR)',
        desc: '직원에게 객관적이고 건설적인 피드백을 주기 위한 이메일입니다.',
        tags: ['HR', '평가'],
        content: `[Employee]: [직원 이름]
[Achievements]: [달성한 성과 1, 2, 3]
[Areas for Improvement]: [개선이 필요한 점 1, 2]
[Goals]: [다음 분기 목표]

위 내용을 바탕으로 직원에게 보낼 성과 평가 피드백 이메일을 작성해 줘.
'샌드위치 화법'(칭찬-개선점-격려)을 사용하여 동기를 부여하면서도 명확한 개선 방향을 제시해 줘.`
      },
      {
        id: 'bus3',
        title: 'SWOT 분석 (제품 관리)',
        desc: '제품의 강점, 약점, 기회, 위협을 분석합니다.',
        tags: ['기획', '전략'],
        content: `[Product]: [제품/서비스 명 및 설명]
[Market]: [타겟 시장 및 경쟁 상황]

위 제품에 대한 포괄적인 SWOT 분석을 수행해 줘.
- Strengths (강점): 내부적 긍정 요인
- Weaknesses (약점): 내부적 부정 요인
- Opportunities (기회): 외부적 긍정 요인
- Threats (위협): 외부적 부정 요인
분석 후, 이를 바탕으로 우선순위를 두어야 할 기능 출시 전략을 한 문단으로 요약해 줘.`
      },
      {
        id: 'bus4',
        title: '회의 요약 및 액션 플랜',
        desc: '회의록을 정리하고 할 일을 도출합니다.',
        tags: ['회의', '생산성'],
        content: `[Meeting Notes]: 아래 회의 속기록/노트를 바탕으로 정리해 줘.
(여기에 회의 내용 붙여넣기)

[Output Format]:
1. 회의 요약 (3문장 이내)
2. 주요 결정 사항 (Key Decisions)
3. 액션 플랜 (Action Items): [담당자] - [할 일] - [기한] 형태로 작성`
      }
    ],
    personal: [
      {
        id: 'p1',
        title: '주간 식사 및 장보기 계획',
        desc: '재료와 취향을 기반으로 식단을 짭니다.',
        tags: ['생활', '요리'],
        content: `[Ingredients]: 냉장고에 있는 재료 [계란, 양파, 돼지고기, 김치 등]
[Preferences]: [선호 스타일: 예 - 한식 위주, 다이어트 식단, 20분 이내 요리]

위 정보를 바탕으로 5일치 저녁 식사 플랜을 짜주고, 추가로 구매해야 할 장보기 목록을 작성해 줘. 레시피는 간단하게 요약해 줘.`
      },
      {
        id: 'p2',
        title: '맞춤형 이력서 작성 (구직)',
        desc: 'ATS(채용 시스템)에 최적화된 이력서 요약입니다.',
        tags: ['취업', '이력서'],
        content: `[My Experience]: [나의 주요 경력 및 스킬 나열]
[Job Description]: [지원하려는 직무의 JD 내용]

위 직무 설명(JD)에 맞춰 나의 경력을 가장 돋보이게 하는 이력서의 '전문가 요약(Summary)' 섹션과 핵심 역량(Key Skills) 리스트를 작성해 줘. 성과는 가능한 수치화해서 표현해 줘.`
      },
      {
        id: 'p3',
        title: '급여 협상 이메일',
        desc: '정중하지만 단호하게 급여 인상을 요구합니다.',
        tags: ['커리어', '협상'],
        content: `[Current Offer]: [현재 제안받은 연봉/조건]
[Desired Offer]: [내가 원하는 연봉/조건]
[Justification]: [나의 핵심 역량 및 시장 가치 근거]

인사 담당자에게 보낼 급여 협상 이메일을 작성해 줘.
회사에 대한 열정을 먼저 표현하고, 나의 가치를 근거로 들어 원하는 조건을 정중하지만 설득력 있게 제시해 줘.`
      },
      {
        id: 'p4',
        title: '여행 일정 플래너',
        desc: '취향을 반영한 여행 계획을 세웁니다.',
        tags: ['여행', '계획'],
        content: `[Destination]: [여행지: 예 - 일본 오사카]
[Duration]: [기간: 예 - 3박 4일]
[Style]: [여행 스타일: 예 - 맛집 탐방 위주, 역사 유적지, 쇼핑, 빡빡하지 않은 일정]
[Companions]: [동행인: 예 - 부모님과 함께, 연인과 함께]

위 조건에 맞는 일별 여행 일정을 시간대별로 추천해 줘. 이동 동선을 고려해서 효율적으로 짜 줘.`
      }
    ]
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 z-50 animate-fade-in-down transition-all duration-300">
          <Check size={18} className="text-green-400" />
          <span className="font-medium">프롬프트가 복사되었습니다!</span>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg text-white">
                <Terminal size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 leading-none">AI 프롬프트 마스터</h1>
                <p className="text-xs text-slate-500 mt-1">by 관태_일상</p>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === cat.id
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100'
                    }`}
                >
                  {cat.icon}
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md text-slate-600 hover:bg-slate-100"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveTab(cat.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 w-full px-3 py-3 rounded-md text-base font-medium ${activeTab === cat.id
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-50'
                    }`}
                >
                  {cat.icon}
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            {categories.find(c => c.id === activeTab)?.icon}
            {categories.find(c => c.id === activeTab)?.name}
          </h2>
          <p className="text-slate-500 mt-2">
            필요한 프롬프트를 선택하고 복사 버튼을 눌러 바로 사용하세요. `[괄호]` 부분만 수정하면 됩니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {data[activeTab].map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col">
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                  </div>
                  <div className="flex gap-1 flex-wrap justify-end max-w-[120px]">
                    {item.tags.map((tag, idx) => (
                      <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10"></div>
                  <pre className="bg-slate-800 text-slate-50 p-4 rounded-lg text-sm overflow-x-auto whitespace-pre-wrap font-mono leading-relaxed border border-slate-700">
                    {item.content}
                  </pre>

                  <div className="absolute top-2 right-2">
                    <button
                      onClick={() => copyToClipboard(item.content, item.id)}
                      className={`p-2 rounded-md shadow-sm border transition-all duration-200 ${copiedId === item.id
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                        }`}
                      title="프롬프트 복사"
                    >
                      {copiedId === item.id ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 rounded-b-xl flex justify-between items-center">
                <span className="text-xs text-slate-400">AI Prompt Dashboard</span>
                <button
                  onClick={() => copyToClipboard(item.content, item.id)}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  프롬프트 사용하기 <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 py-8 text-center text-slate-400 text-sm">
        <p>© 2025 AI Prompt Dashboard by 관태_일상. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
