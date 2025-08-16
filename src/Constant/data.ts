export interface ISkillItem {
    name: string;
    level: number;
}

export interface ISkills {
    frontend: ISkillItem[];
    styling: ISkillItem[];
    tools: ISkillItem[];
}
export const skills: ISkills = {
    frontend: [
        { name: "Vue.js - Option Api, Composition Api", level: 85 },
        { name: "Nuxt.js", level: 80 },
        { name: "TypeScript", level: 80 },
        { name: "JavaScript", level: 85 },
        { name: "React", level: 60 },
        { name: "Zod", level: 75 },
        { name: "Pinia", level: 80 },
        { name: "Vuex", level: 80 },
        { name: "Axios", level: 85 },
    ],
    styling: [
        { name: "HTML5", level: 90},
        { name: "Sass", level: 85 },
        { name: "TailWindCss", level: 90 },
        { name: "CSS3", level: 90 },
    ],
    tools: [
        { name: "Git/GitHub", level: 85 },
        { name: "Svn", level: 80 },
        { name: "SFTP", level: 80 },
        { name: "JenKins", level: 60},
    ]
};
export interface IProject {
    title: string;
    period: string;
    role: string;
    tech: string[];
    achievements: string[];
    link: string | null;
}
export const projects: IProject[] = [
    {
        title: "미트박스 리뉴얼 - J&First",
        period: "2025.05 ~ 2024.7",
        role: "프론트엔드 퍼블리셔 (API 제외 UI/UX 전반 제작)",
        tech: ["Next.js", "TypeScript", "floating-ui", "swiper", "Sass"],
        achievements: [
            "재사용 가능한 공통 UI 컴포넌트 제작 및 반응형 페이지 구현",
            "ClickOutside 훅과 createPortal 기반 레이어 팝업 개발",
            "SVG 아이콘 컴포넌트화 및 지연 로딩으로 렌더링 성능 최적화",
            "모바일 환경 드래그 레이어 기능 구현"
        ],
        link: null
    },
    {
        title: "Roomen (가구 인테리어 쇼핑몰 및 관리자 페이지) - 단독 계약",
        period: "2024.05 ~ 2024.11",
        role: "풀스택 (FE·BE 단독 개발)",
        tech: ["Vue.js 3", "TypeScript", "Spring Boot", "MariaDB", "AWS", "Vercel"],
        achievements: [
            "Vue.js 쇼핑몰 및 React 기반 관리자 페이지 구현",
            "JWT 인증, 게시판 등 백엔드 API 개발 및 연동",
            "AWS·Vercel 배포 환경 구축 및 운영"
        ],
        link: null
    },
    {
        title: "안랩몰, 안랩몰 관리자 홈페이지 리뉴얼 작업 - 비스톤스",
        period: "2023.11 ~ 2024.01",
        role: "시니어 FE 1인, 주니어 FE 1인, 퍼블리셔 2인, BE 6인",
        tech: ["Nuxt.js3", "TypeScript", "Tailwind CSS", "Pinia", "Axios"],
        achievements: [
            "주로 Vite + Nuxt.js3 + TinyMce 기반의 관리자 페이지 핵심 작업",
            "공통 유틸리티 라이브러리 개발 (레이어 및 공통 함수)",
            "반응형 UI 구현 및 CRUD 기능 개발",
            "프로젝트 도중 JS -> TS 로의 마이그레이션",
            "Composable 주요 구성 작업",
            "아토믹 패턴을 활용한 개발 80% 이상"
        ],
        link: null
    },
    {
        title: "영풍문고 리뉴얼 홈페이지 개선작업 - 알루(폐업)",
        period: "2023.08 ~ 2023.09",
        role: "BE 2인, 주니어 FE 1인(본인)",
        tech: ["Vue.js3", "TypeScript", "Axios", "moment.js"],
        achievements: [
            "검색 모달 UI 및 키보드/마우스 이벤트 핸들링 개선",
            "재사용 가능한 필터·검색 컴포넌트 구현",
            "접근성 개선 작업 수행",
            "성인인증 및 구매영수증 인쇄 페이지 등의 작업"
        ],
        link: null
    },
    {
        title: "스카이라이프, 스카이라이프 샵, KT Skylife 기업 홈페이지 운영업무  - (주)단랩",
        period: "2022.07 ~ 2023.03",
        role: "주니어 프론트엔드 (FE 3명, 퍼블리셔 1명)",
        tech: ["Nuxt.js2", "SCSS", "JavaScript(ES6)", "axios", "Rx.js", "moment.js", "i18n", "Vue.js", "Vue-flickity", "Bootstrap"],
        achievements: [
            "Moment.js 및 Rx.js 를 활용하여 REST API 처리 및 모바일 로그인 구현",
            "AsyncData 와 Context 를 활용한 메타 데이터 적용",
            "소셜 API 연동: Facebook API, KakaoTalk API, Instagram 이벤트 게시물 공유 기능 구현",
            "Event Page, 상품 서비스 UI 및 API 연동 작업",
            "크로스 브라우징 및 Jenkins를 통한 머지 후 개발서버 개포",
        ],
        link: null
    },
    {
        title: "국제나은병원 - 단독 계약",
        period: "정확한 시기 불분명",
        role: "퍼블리셔",
        tech: ["HTML5", "CSS3", "Javascript", "J-Query", "SFTP"],
        achievements: [
            "적응형 메인페이지, 병원소개 페이지 단독 작업",
            "주요 구성요소 단독 작업 - 헤더, 푸터, GNB, SNB 등",
            "웹 접근성 체크",
            "디자인에 적합한 애니메이션 효과 작업"
        ],
        link: null
    },
    {
        title: "웹사이트 구축(UI) 및 유지보수 - 디크리에이티브(폐업)",
        period: "2021.09 ~ 2022.06",
        role: "퍼블리셔",
        tech: ["HTML5", "CSS3", "Javascript", "J-Query", "GSAP", "Swiper", "AOS", "SFTP"],
        achievements: [
            "웹사이트 구축 - 잡엑스 웹 페이지, 국가 표준 코디네이터, 전라북도 수출통합지원, 전북 바이오 융합 산업진흥원, 한국표준협회 ",
            "웹사이트 운영 - KBS 교향악단, 리마켓, 가든호텔, 국도호텔, 더좋은타일, 삼성 파트너 서포트 모바일, 파라스파라 호텔(Vue.js2), 굿모닝치과병원, 하이트진로홀딩스",
            "반응형, 접근성 페이지 작업, Sftp, Svn, GitLab으로 형상관리하며 Asp, Jsp, Php(CodeIgniter) 등의 다양한 환경에서 퍼블 및 일부 개발영역 수정",
            "UTF-8과 상이한 Ansi 구성에서의 작업 경험",
            "I18e를 이용한 다국어 관리 경험, 지도 Api 등의 라이브러리 활용",
            "바닐라 자바스크립트를 이용한 기본적인 UI 제어, 프론트엔드( vue.js2 - option api ) 작업"
        ],
        link: null
    }
];