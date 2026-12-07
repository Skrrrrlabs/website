// 정문(/)·작업 기록(/lab) 글꼴 — 2026-12-08
// 예전엔 Studio.module.css 맨 위 @import로 구글 폰트 CSS(약 137KB)를 불렀다. 그 CSS를 받아야 다음 요청이
// 시작되는 줄줄이 구조라 첫 글자가 늦게 떴다. next/font가 빌드할 때 글꼴을 받아 우리 도메인에서 내주고,
// 라틴 글꼴은 미리 불러오며(preload), 한글 글꼴은 화면에 쓰인 글자 조각만 받는다.
import { Cormorant_Garamond, DM_Mono, Josefin_Sans, Noto_Sans_KR, Noto_Serif_KR } from 'next/font/google';

const corm = Cormorant_Garamond({ subsets: ['latin'], display: 'swap', variable: '--f-corm' });
const josefin = Josefin_Sans({ subsets: ['latin'], display: 'swap', variable: '--f-jos' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400'], display: 'swap', variable: '--f-mono' });
// 가변 글꼴(굵기 축 하나)로 받아 굵기별 파일·@font-face 목록을 1/3로 줄인다.
// 한글은 조각(unicode-range)이 많아 미리 불러오지 않는다.
const nSans = Noto_Sans_KR({ display: 'swap', preload: false, variable: '--f-nsans' });
const nSerif = Noto_Serif_KR({ display: 'swap', preload: false, variable: '--f-nserif' });

export const studioFontVars = [corm, josefin, mono, nSans, nSerif].map((f) => f.variable).join(' ');
