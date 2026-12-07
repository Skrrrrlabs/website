import Head from 'next/head';
import log from '../content/labLog.json';
import styles from '../styles/Studio.module.css';
import lab from '../styles/Lab.module.css';
import { studioFontVars } from '../lib/studioFonts';

// 작업 기록(2026-12-04): 스레드에 올린 '해 본 것' 카드를 날짜별로 쌓는 곳.
// 기록은 content/labLog.json, 그림은 public/sns/<날짜>/ — content_factory 의 pipeline/site_sns.py 가 채운다.
const fmt = (d) => d.replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$1. $2. $3.');
// 훑어보기용: '한 줄 팁:' 줄을 따로 꺼낸다 (2026-12-04 오빠: "사람들이 훑어볼수도있게끔").
const split = (text) => {
  const lines = text.split('\n').filter((l) => l.trim());
  const tipLine = lines.find((l) => /^한 줄 팁\s*:/.test(l));
  return { tip: tipLine ? tipLine.replace(/^한 줄 팁\s*:\s*/, '') : null, body: lines.filter((l) => l !== tipLine) };
};

export default function Lab() {
  const rows = [...log].sort((a, b) => (a.id < b.id ? 1 : -1));
  return (
    <div className={`${styles.site} ${studioFontVars}`} lang="ko">
      <Head>
        <title>작업 기록 — SkrrrrLabs</title>
        <meta name="description" content="AI로 직접 해 본 것, 된 것과 안 된 것을 날짜별로 남기는 스껄랩스 작업 기록." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://skrrrrlabs.com/lab" />
        <link rel="icon" href="/skrrr_labs_favicon.ico" />
        {rows[0] && <meta property="og:image" content={`https://skrrrrlabs.com${rows[0].image}`} />}
      </Head>
      <header className={styles.header}>
        <a className={styles.wordmark} href="/">SkrrrrLabs</a>
        <nav className={styles.nav}><a href="/">Studio</a><a href="/lab">작업 기록</a></nav>
      </header>
      <main className={lab.wrap}>
        <p className={lab.label}>LAB NOTES</p>
        <h1 className={lab.title}>작업 기록</h1>
        <p className={lab.intro}>AI로 직접 해 본 것을 남겨요. 무엇을 했는지, 된 것과 안 된 것, 한 줄 팁까지.</p>
        {rows.length > 1 && (
          <nav className={lab.index} aria-label="한눈에 보기">
            <p className={lab.indexLabel}>한눈에 보기 · {rows.length}개</p>
            <ul>
              {rows.map((r) => {
                const { tip } = split(r.text);
                return (
                  <li key={r.id}><a href={`#${r.id}`}>
                    <time dateTime={r.date}>{r.date.slice(5).replace('-', '.')}</time>
                    <strong>{r.title}</strong>
                    {tip && <span>{tip}</span>}
                  </a></li>
                );
              })}
            </ul>
          </nav>
        )}
        <ol className={lab.list}>
          {rows.map((r) => { const { tip, body } = split(r.text); return (
            <li key={r.id} id={r.id} className={lab.item}>
              <img className={lab.image} src={r.image} alt={r.title} width={r.width} height={r.height} loading="lazy" />
              <div className={lab.body}>
                <time className={lab.date} dateTime={r.date}>{fmt(r.date)}</time>
                <h2 className={lab.itemTitle}>{r.title}</h2>
                {tip && <p className={lab.tip}><b>한 줄 팁</b>{tip}</p>}
                {body.map((line, i) => <p key={i}>{line}</p>)}
                {r.threads && <a className={lab.more} href={r.threads} target="_blank" rel="noopener noreferrer">스레드에서 보기 ↗</a>}
              </div>
            </li>
          ); })}
        </ol>
      </main>
      <footer className={styles.footer}>
        <div><a className={styles.wordmark} href="/">SkrrrrLabs</a></div>
        <div className={styles.footerLinks}><a href="/">Studio</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
        <span className={styles.copy}>© {new Date().getFullYear()} SkrrrrLabs</span>
      </footer>
    </div>
  );
}
