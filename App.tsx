import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, FileText, Coffee, BookOpen, CheckCircle2, MapPin, Calendar, ExternalLink, Mail, Phone, ChevronRight, CheckSquare } from 'lucide-react';
import { SectionTitle, SectionHeader, Container, Card, Badge, Grid, ImageSlider } from './components/UI';
import { TimelineItem, BudgetCategory, ChecklistItem } from './types';

// --- Data ---

const BUDGET_DATA: BudgetCategory[] = [
  { category: "제작비", items: ["실내 현수막", "트레이 매트 (1~2만매)", "포스터", "POP"], cost: "600,000원", note: "비채 측 전액 지원" },
  { category: "배송비", items: ["서울 → 부산 택배 발송"], cost: "10,000원" },
  { category: "지원 도서", items: ["1~4 세트 (148,000원)", "5~8 세트 (99,000원)", "북케이스/포스터/굿즈 포함"], cost: "약 247,000원 상당", note: "전시 및 열람용 증정" },
];

const SCHEDULE_DATA: TimelineItem[] = [
  { period: "12월 중", title: "최종 검토 및 승인", description: "피아크 측 피드백 반영 및 컨펌" },
  { period: "1월", title: "디자인 및 제작", description: "시안 공유 및 인쇄물 제작 착수" },
  { period: "2월 초", title: "배송 및 설치 준비", description: "제작물 발송, 현장 설치 협조" },
  { period: "2월 중순", title: "프로모션 운영", description: "약 2~3주간 진행 (조정 가능)" },
];

const CHECKLIST_PARK: ChecklistItem[] = [
  { label: "디지털 메뉴판 롤링 광고 송출 가능 여부", checked: false, note: "가능 시 해상도 및 영상 포맷 확인 필요" },
  { label: "실내 상단 현수막 설치 가능 여부", checked: false, note: "설치 가능한 위치 및 규격 제안 요청" },
  { label: "트레이 매트 배포 진행 가능 여부", checked: false, note: "기존 사용 중인 매트 사이즈 확인 필요" },
  { label: "도서 세트 전시 및 공간 활용 가능 여부", checked: false, note: "테이블 등 자연스러운 연출이 가능한 공간" },
  { label: "포스터 부착 가능 범위 확인", checked: false, note: "허용 사이즈 (A2/B2) 및 부착 위치" },
];

const TRAY_MAT_IMAGES = [
  "https://i.imgur.com/qym4dvk.jpeg",
  "https://i.imgur.com/MB4iPNg.jpeg"
];

const DIGITAL_MENU_IMAGES = [
  "https://i.imgur.com/W6lxVvJ.jpeg",
  "https://i.imgur.com/zSVXMIb.jpeg"
];

const BANNER_IMAGES = [
  "https://i.imgur.com/03XoJa6.jpeg"
];

const BOOK_DISPLAY_IMAGES = [
  "https://i.imgur.com/nfYeNPK.jpeg"
];

// --- Sections ---

const Header = () => (
  <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-border z-50">
    <Container className="h-16 flex items-center justify-between">
      <div className="font-bold text-primary tracking-tight text-lg">P.ARK x 비채</div>
      <div className="text-sm text-muted hidden md:block">어두운 바다의 등불이 되어 완간 프로모션 제안</div>
    </Container>
  </header>
);

const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-surface">
      <Container>
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mt-6 mb-6 leading-tight">
            가장 아름다운 바다 위,<br />
            깊은 심연의 이야기를 더하다
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed border-l-4 border-secondary pl-6">
            "부산의 바다, 그 너머를 상상하는 공간 경험"<br />
            <span className="text-base text-gray-500 mt-1 block">
              공간의 깊이를 더하는 콘텐츠 협업, <strong>《어두운 바다의 등불이 되어》</strong> 완간 프로모션 제안입니다.
            </span>
          </p>
        </div>
      </Container>
    </section>
  );
};

const Overview = () => {
  return (
    <section className="py-16 bg-white">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-surfaceHighlight rounded-2xl border border-border">
          <div className="flex flex-col gap-2 pl-4 border-l-2 border-secondary/30">
            <div className="flex items-center gap-2 text-muted text-sm font-semibold uppercase tracking-wider">
              <MapPin size={16} /> 장소
            </div>
            <div className="text-lg font-bold text-primary">부산 피아크(P.ARK)</div>
            <div className="text-sm text-gray-500">복합문화공간 및 4F 카페</div>
          </div>
          <div className="flex flex-col gap-2 pl-4 border-l-2 border-secondary/30">
            <div className="flex items-center gap-2 text-muted text-sm font-semibold uppercase tracking-wider">
              <Calendar size={16} /> 시기
            </div>
            <div className="text-lg font-bold text-primary">2026년 2월 이후</div>
            <div className="text-sm text-gray-500">협의 후 일정 조정 가능</div>
          </div>
        </div>
      </Container>
    </section>
  );
};

const ChecklistSection = () => {
  return (
    <section className="py-20 bg-surface border-y border-border">
      <Container>
         <SectionTitle align="left" subtitle="제안 내용 검토에 앞서, 피아크 측의 현황과 가능 여부를 먼저 확인하고자 합니다.">
          사전 확인 요청 사항
        </SectionTitle>
        <div className="bg-white rounded-xl border border-border p-8">
           <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
             <CheckSquare className="text-secondary" /> 피아크 확인 요청 리스트
           </h4>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
             {CHECKLIST_PARK.map((item, idx) => (
               <div key={idx} className="p-3 rounded hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0 md:border-0">
                 <div className="flex items-start gap-3">
                    <input type="checkbox" className="mt-1 w-4 h-4 text-secondary rounded border-gray-300 focus:ring-secondary shrink-0" />
                    <div>
                        <span className="text-gray-800 font-medium block">{item.label}</span>
                        {item.note && <span className="text-sm text-gray-500 mt-0.5 block">- {item.note}</span>}
                    </div>
                 </div>
               </div>
             ))}
           </div>
           <div className="mt-8 p-5 bg-blue-50 text-blue-900 text-sm rounded-lg border border-blue-100 flex items-start gap-3">
             <span className="text-xl">📌</span>
             <p className="leading-relaxed">
               <strong>참고:</strong> 각 항목의 <strong>진행 가능 여부</strong>를 먼저 확인해 주시면, 이후 구체적인 사양(규격, 파일 포맷 등)을 맞추어 준비하겠습니다.
             </p>
           </div>
        </div>
      </Container>
    </section>
  );
};

const Components = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <SectionTitle subtitle="공간에 자연스럽게 스며들어, 방문객에게 새로운 영감을 선사할 것으로 기대합니다.">
          프로모션 구성안
        </SectionTitle>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="flex flex-col">
            <SectionHeader title="디지털 메뉴판 롤링" icon={<Monitor size={20}/>} />
            <div className="mb-4">
              <ImageSlider images={DIGITAL_MENU_IMAGES} />
            </div>
            <p className="text-gray-600 mb-4 flex-grow">
              주문 대기 시간에 고객의 시선을 끄는 감각적인 10~15초 영상 또는 이미지입니다.
              <br/><span className="text-sm text-gray-400 mt-2 block">* 기존 시스템 활용 (추가 비용 없음)</span>
            </p>
            <ul className="space-y-2 text-sm text-gray-600 bg-surface p-4 rounded-lg">
              <li className="flex gap-2">✔ 작품 키 비주얼 + 완간 메시지</li>
              <li className="flex gap-2">✔ 도서 안내 QR코드 포함 고려 등</li>
            </ul>
          </Card>

          <Card className="flex flex-col">
             <SectionHeader title="트레이 매트 배포" icon={<Coffee size={20}/>} />
             <div className="mb-4">
               <ImageSlider images={TRAY_MAT_IMAGES} />
             </div>
             <p className="text-gray-600 mb-4 flex-grow">
               테이블 위, 머무는 시선 끝에 자연스럽게 닿는 이야기입니다.
               <br/><span className="text-sm text-gray-400 mt-2 block">* 1~2만매 제작 (수량 협의)</span>
             </p>
             <ul className="space-y-2 text-sm text-gray-600 bg-surface p-4 rounded-lg">
               <li className="flex gap-2">✔ 작품 속 명대사로 만나는 해저 세계관</li>
               <li className="flex gap-2">✔ 캐릭터 소개 및 구매 QR</li>
             </ul>
          </Card>

          <Card className="flex flex-col">
             <SectionHeader title="실내 상단 현수막" icon={<FileText size={20}/>} />
             <div className="mb-4">
               <ImageSlider images={BANNER_IMAGES} />
             </div>
             <p className="text-gray-600 mb-4 flex-grow">
               공간의 압도적인 분위기와 어우러지는 비주얼 포인트입니다.
               <br/><span className="text-sm text-gray-400 mt-2 block">* 피아크 측 설치 협조 필요</span>
             </p>
             <ul className="space-y-2 text-sm text-gray-600 bg-surface p-4 rounded-lg">
               <li className="flex gap-2">✔ "2022 SF 어워드 대상작 완결"</li>
               <li className="flex gap-2">✔ 피아크 x 비채 협업 표기</li>
             </ul>
          </Card>

          <Card className="flex flex-col">
             <SectionHeader title="도서 세트 전시" icon={<BookOpen size={20}/>} />
             <div className="mb-4">
               <ImageSlider images={BOOK_DISPLAY_IMAGES} />
             </div>
             <p className="text-gray-600 mb-4 flex-grow">
               공간의 오브제가 되는 도서 지원 (전시 및 열람용)
               <br/><span className="text-sm text-gray-400 mt-2 block">* 테이블 등 자연스러운 공간 활용</span>
             </p>
             <ul className="space-y-2 text-sm text-gray-600 bg-surface p-4 rounded-lg">
               <li className="flex gap-2">✔ 북케이스 + 포스터 + 굿즈 키트</li>
               <li className="flex gap-2">✔ 사전 발송 가능</li>
             </ul>
          </Card>
        </div>
      </Container>
    </section>
  );
};

const BudgetTable = () => {
  return (
    <section className="py-20 bg-surface">
      <Container>
        <SectionTitle subtitle="제작 및 설치에 필요한 제반 비용 일체를 비채 측에서 지원합니다.">
          예산 및 지원 내역
        </SectionTitle>

        <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-border">
                <th className="p-4 md:p-6 font-semibold text-gray-600 w-1/4">항목</th>
                <th className="p-4 md:p-6 font-semibold text-gray-600 w-1/2">세부 내용</th>
                <th className="p-4 md:p-6 font-semibold text-gray-600 text-right">비용</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {BUDGET_DATA.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50">
                  <td className="p-4 md:p-6 font-medium text-primary">{item.category}</td>
                  <td className="p-4 md:p-6 text-gray-600">
                    <div className="flex flex-wrap gap-2">
                      {item.items.map((i, k) => (
                        <span key={k} className="inline-block bg-gray-100 px-2 py-1 rounded text-sm">{i}</span>
                      ))}
                    </div>
                    {item.note && <div className="text-sm text-secondary mt-1 font-medium">{item.note}</div>}
                  </td>
                  <td className="p-4 md:p-6 text-right font-medium text-primary">{item.cost}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 border-t border-border">
              <tr>
                <td colSpan={2} className="p-4 md:p-6 font-bold text-primary text-lg">총 합계 (예상)</td>
                <td className="p-4 md:p-6 font-bold text-secondary text-lg text-right">약 857,000원</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Container>
    </section>
  );
};

const BenefitsAndTimeline = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Benefits */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-6">기대 효과</h3>
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-blue-100 text-blue-700 font-bold px-2 py-1 rounded text-sm">P.ARK</span>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-500 mt-1 shrink-0" />
                    <span className="text-gray-700"><strong>콘텐츠 다양화:</strong> 문학 IP 협업을 통한 복합문화공간 이미지 제고</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-500 mt-1 shrink-0" />
                    <span className="text-gray-700"><strong>방문객 체류 경험 강화:</strong> 아름다운 전망에 서사가 더해져, 공간에 머무는 시간의 밀도를 높입니다.</span>
                  </li>
                </ul>
              </div>
              
              <div className="pt-6 border-t border-border">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-gray-100 text-gray-700 font-bold px-2 py-1 rounded text-sm">비채</span>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-gray-500 mt-1 shrink-0" />
                    <span className="text-gray-700"><strong>지역 접점 확대:</strong> 부산권 독자층 대상 오프라인 홍보</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-gray-500 mt-1 shrink-0" />
                    <span className="text-gray-700"><strong>화제성 극대화:</strong> 완결작의 팬덤과 일반 방문객이 함께 즐기는 특별한 온-오프라인 이벤트</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-6">진행 일정 (안)</h3>
            <div className="border-l-2 border-border pl-8 space-y-10">
              {SCHEDULE_DATA.map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-white border-4 border-secondary"></div>
                  <div className="text-sm font-bold text-secondary mb-1">{item.period}</div>
                  <div className="font-bold text-gray-900 text-lg mb-1">{item.title}</div>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

const Contact = () => {
  return (
    <footer className="py-24 bg-white">
      <Container>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-8">문의 및 협의</h2>
          <Card className="bg-surfaceHighlight border-none shadow-none">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
              <div className="text-left">
                <div className="text-sm text-gray-500 mb-1">담당자</div>
                <div className="font-bold text-lg">김영사 마케팅부 이헌영</div>
              </div>
              <div className="h-px w-full md:w-px md:h-12 bg-gray-300"></div>
              <div className="flex flex-col gap-3 items-center md:items-start">
                <a href="mailto:kolhy@gimmyoung.com" className="flex items-center gap-2 text-gray-700 hover:text-secondary transition-colors">
                  <Mail size={18} /> kolhy@gimmyoung.com
                </a>
                <a href="tel:010-7331-7845" className="flex items-center gap-2 text-gray-700 hover:text-secondary transition-colors">
                  <Phone size={18} /> 010-7331-7845
                </a>
              </div>
            </div>
          </Card>
          <div className="mt-12 text-sm text-gray-400">
            © 2025 Gimmyoung Publishers.
          </div>
        </div>
      </Container>
    </footer>
  );
};

const App = () => {
  return (
    <div className="min-h-screen bg-white text-text font-sans selection:bg-blue-100 selection:text-blue-900">
      <Header />
      <Hero />
      <Overview />
      <ChecklistSection />
      <Components />
      <BudgetTable />
      <BenefitsAndTimeline />
      <Contact />
    </div>
  );
};

export default App;