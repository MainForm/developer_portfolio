import { useState } from 'react'
import { projects, skills, profile } from './data/portfolio'
import './App.css'

function ExternalLink({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<span className="sr-only"> (새 탭)</span></a>
}

function ProjectCard({ project }) {
  return <article className={`project-card ${project.featured ? 'featured' : ''}`}>
    <div className={`project-visual ${project.theme}`}>
      {project.image ? <img src={project.image} alt={project.imageAlt} loading="lazy" /> : <div className="baremetal-art"><span className="mono">AARCH64 / BCM2711</span><div>Startup <span>EL2 → EL1</span></div><div>Kernel / IRQ <span>Vector table</span></div><div>Board HAL <span>MMIO · Timer</span></div></div>}
      <span className="visual-caption">{project.caption}</span>
    </div>
    <div className="project-body">
      <div className="project-meta"><span>{project.category}</span><span className={project.ongoing ? 'status ongoing' : 'status'}>{project.status}</span></div>
      <h3>{project.title}</h3><p>{project.description}</p>
      <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="project-highlight">{project.highlight}</div>
      <details><summary>구현 내용 살펴보기<span aria-hidden="true" className="expand-icon" /></summary><div className="project-details"><h4>직접 담당한 부분</h4><ul>{project.contributions.map(item => <li key={item}>{item}</li>)}</ul><h4>구현 구조</h4><p className="pipeline">{project.pipeline}</p><h4>{project.ongoing ? '진행 현황' : '결과와 검증'}</h4><p>{project.result}</p><ExternalLink href={project.github} className="text-link">GitHub에서 코드 보기</ExternalLink></div></details>
    </div>
  </article>
}

function App() {
  const [filter, setFilter] = useState('전체')
  const filters = ['\uC804\uCCB4', 'HW', 'Embedded', 'Vision']
  const visibleProjects = projects.filter(project => filter === '전체' || project.category === filter)
  return <>
    <a className="skip-link" href="#main">본문으로 이동</a>
    <header className="site-header"><div className="container header-inner"><a href="#home" className="wordmark" aria-label="안규빈 포트폴리오 홈"><span className="brand-mark" aria-hidden="true">ag.</span><span>안규빈<span className="wordmark-sub">EMBEDDED ENGINEER</span></span></a><nav aria-label="주 메뉴"><a href="#about">소개</a><a href="#skills">기술 역량</a><a href="#projects">프로젝트</a></nav><a href="#contact" className="header-contact">연락하기</a></div></header>
    <main id="main">
      <section className="hero container" id="home" aria-labelledby="hero-title"><div className="hero-copy"><p className="eyebrow">EMBEDDED SOFTWARE & BSP</p><h1 id="hero-title">하드웨어를 이해하고,<br /><span>동작하는 시스템</span>을<br />만듭니다.</h1><p className="hero-description">안녕하세요, 임베디드 개발자 <strong>안규빈</strong>입니다.<br />보드 초기화부터 드라이버, Embedded Linux까지.<br />하드웨어와 소프트웨어의 경계를 연결합니다.</p><div className="hero-actions"><a className="button primary" href="#projects">프로젝트 살펴보기</a><a className="button secondary" href={`${import.meta.env.BASE_URL}portfolio.pdf`} target="_blank" rel="noreferrer">포트폴리오 PDF<span className="sr-only"> (새 탭)</span></a></div><div className="hero-links"><ExternalLink className="button secondary social-button" href={profile.github}>GitHub</ExternalLink><ExternalLink className="button secondary social-button" href={profile.blog}>기술 블로그</ExternalLink></div></div>
        <div className="system-visual"><div className="system-top"><span className="mono">HARDWARE MEETS SOFTWARE</span><span className="crosshair" aria-hidden="true">+</span></div><div className="chip-illustration" aria-hidden="true"><div className="chip-pins"><div className="chip"><span>ARM</span><small>Cortex-A / Cortex-M</small></div></div><span className="chip-label chip-label-left">GPIO · UART · I²C</span><span className="chip-label chip-label-right">IRQ · TIMER · MMIO</span></div><div className="system-layers"><div><span className="layer-label">APPLICATION</span><strong>System integration</strong></div><div className="active-layer"><span className="layer-label">PLATFORM</span><strong>Linux · RTOS · Bare-metal</strong></div><div><span className="layer-label">HARDWARE</span><strong>Board · Driver · Interface</strong></div></div><p className="system-bottom mono">FROM BOARD BRING-UP TO SYSTEM</p></div>
      </section>
      <div className="competency-strip"><div className="container"><span>주요 개발 영역</span><strong>Board Bring-up</strong><strong>Device Driver</strong><strong>Embedded Linux</strong><strong>Real-time System</strong></div></div>
      <section className="section container about-section" id="about" aria-labelledby="about-title"><div><p className="eyebrow">ABOUT ME</p><h2 id="about-title">각 계층을 이해하고,<br />하나의 시스템으로.</h2><p className="about-description">회로·PCB 설계부터 저수준 드라이버와 응용 소프트웨어까지 경험하며, 시스템을 여러 관점에서 바라보는 법을 배웠습니다. 구현 과정과 시행착오는 기술 블로그에 기록하고 있습니다.</p><ExternalLink className="text-link" href={profile.blog}>개발 기록 읽어보기</ExternalLink></div><div className="experience-list"><article><span className="mono">2025.12 — 2026.06</span><h3>LIG D&A The SSEN 임베디드 SW 스쿨</h3><p>3기 수료 · EO/IR 시스템 7인 팀장 · 최우수 프로젝트상</p></article><article><span className="mono">RESEARCH & DEVELOPMENT</span><h3>구현을 연구 성과로 연결한 경험</h3><p>ACM VRST 2022 Best Demo Award<br />ACM·IEEE 학회 논문 2편</p></article><article><span className="mono">HARDWARE & SOFTWARE</span><h3>보드 제작부터 펌웨어까지</h3><p>KiCad PCB 설계·제작 및 구동, UART·PWM 기반 햅틱 컨트롤러 구현</p></article></div></section>
      <section className="skills-section" id="skills" aria-labelledby="skills-title"><div className="container section"><div className="section-heading"><div><p className="eyebrow">ENGINEERING TOOLBOX</p><h2 id="skills-title">시스템을 연결하는 기술.</h2></div><p>사용한 도구와 실제 구현 경험을 함께 정리했습니다.</p></div><div className="skills-grid">{skills.map(skill => <article className="skill-item" key={skill.title}><span className="skill-symbol mono" aria-hidden="true">{skill.symbol}</span><h3>{skill.title}</h3><p>{skill.description}</p><div className="skill-tools">{skill.tools}</div></article>)}</div></div></section>
      <section className="section container" id="projects" aria-labelledby="projects-title"><div className="section-heading"><div><p className="eyebrow">SELECTED PROJECTS</p><h2 id="projects-title">코드에서 실제 동작까지.</h2></div><p>직접 설계하고 구현한 시스템과<br className="desktop-break" /> 그 과정에서 해결한 문제들을 소개합니다.</p></div><div className="filter-list" role="group" aria-label="프로젝트 분야 필터">{filters.map(item => <button key={item} type="button" aria-pressed={filter === item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="project-grid">{visibleProjects.map(project => <ProjectCard key={project.id} project={project} />)}</div><div className="more-work"><div><span className="eyebrow">ALSO BUILT</span><h3>회로부터 물리적 피드백까지</h3><p>직접 제작한 Arduino 호환 보드와 VR 햅틱 컨트롤러 펌웨어를 통해 하드웨어와 소프트웨어를 함께 다뤘습니다.</p></div><ExternalLink className="text-link" href={profile.github}>다른 프로젝트 보기</ExternalLink></div></section>
      <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="container contact-inner"><div><p className="eyebrow">LET’S CONNECT</p><h2 id="contact-title">함께 만들 시스템이 있나요?</h2><p>BSP와 임베디드 소프트웨어에 관한 이야기를 기다립니다.</p></div><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a></div></section>
    </main><footer className="container site-footer"><span>© {new Date().getFullYear()} 안규빈</span><span>Built with React. Made to keep learning.</span><a href="#home">맨 위로</a></footer>
  </>
}

export default App
