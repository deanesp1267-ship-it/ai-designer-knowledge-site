import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Bot,
  Box,
  Braces,
  Clapperboard,
  Layers3,
  MonitorSmartphone,
  PenTool,
  Play,
  Wand2,
} from 'lucide-react';
import CircularGallery from './CircularGallery';
import GlassSurface from './GlassSurface';
import Grainient from './Grainient';
import './styles.css';

const navItems = [
  { label: 'AI工作流演示', href: '#workflow' },
  { label: '常用Skill', href: '#skills' },
  { label: '人机互训经历', href: '#training' },
  { label: '总结', href: '#summary' },
];

const heroPreviews = [
  { text: '品牌视觉', image: '/gallery/card-01.png' },
  { text: '运营设计', image: '/gallery/card-02.png' },
  { text: '视觉系统', image: '/gallery/card-03.png' },
  { text: 'IP延展', image: '/gallery/card-04.png' },
  { text: '品牌套件', image: '/gallery/card-05.png' },
  { text: '内容封面', image: '/gallery/card-06.png' },
  { text: '活动视觉', image: '/gallery/card-07.png' },
  { text: 'UI界面', image: '/gallery/card-08.png' },
  { text: '数据图形', image: '/gallery/card-09.png' },
  { text: '动效方向', image: '/gallery/card-10.png' },
  { text: '海报矩阵', image: '/gallery/card-11.png' },
];

const workflowCards = [
  {
    title: '品牌套件',
    href: '/workflow-demo#brand-kit',
    tag: 'Brand Kit',
    icon: Box,
    image:
      'radial-gradient(circle at 18% 24%, rgba(98, 234, 255, 0.95), transparent 22%), linear-gradient(135deg, #171c22 0%, #0d1015 42%, #24242a 100%)',
    copy: '从IP人格、关键词和视觉母题出发，快速生成Logo方向、字体层级、主辅色和基础识别规范。',
  },
  {
    title: '运营视觉',
    href: '/workflow-demo#campaign',
    tag: 'Campaign',
    icon: PenTool,
    image:
      'radial-gradient(circle at 72% 24%, rgba(255, 196, 85, 0.9), transparent 18%), linear-gradient(150deg, #101010 0%, #191d22 58%, #2f3135 100%)',
    copy: '把品牌规则延展为海报、封面、信息流长图和活动主视觉，保持统一但不重复。',
  },
  {
    title: 'UI界面',
    href: '/workflow-demo#interface',
    tag: 'Interface',
    icon: MonitorSmartphone,
    image:
      'linear-gradient(120deg, rgba(104, 233, 185, 0.42), transparent 32%), linear-gradient(135deg, #0b0f11 0%, #171b21 50%, #27323b 100%)',
    copy: '将IP资产转换为产品界面语言，覆盖卡片、导航、状态、图标和关键页面布局。',
  },
  {
    title: '动效',
    href: '/workflow-demo#motion',
    tag: 'Motion',
    icon: Clapperboard,
    image:
      'radial-gradient(circle at 52% 48%, rgba(158, 124, 255, 0.72), transparent 24%), linear-gradient(145deg, #111114 0%, #1f2028 50%, #090a0d 100%)',
    copy: '用AI辅助拆解镜头、节奏和转场，输出短视频、开屏、贴片和交互动效方案。',
  },
];

const skillCards = [
  {
    title: 'Skill 01 / IP视觉拆解',
    icon: Wand2,
    image:
      'linear-gradient(135deg, rgba(99, 226, 255, 0.55), transparent 34%), linear-gradient(150deg, #13181d, #0a0d10 55%, #25282e)',
    copy: '将一句IP设定拆成角色人格、视觉关键词、风格禁区和可执行的设计提示词。',
  },
  {
    title: 'Skill 02 / 运营物料矩阵',
    icon: Layers3,
    image:
      'radial-gradient(circle at 20% 70%, rgba(241, 198, 91, 0.72), transparent 18%), linear-gradient(145deg, #101112, #21242a 54%, #0d1013)',
    copy: '把一次活动需求转成多尺寸、多渠道、多主题的运营设计清单和出图结构。',
  },
  {
    title: 'Skill 03 / UI概念转译',
    icon: Braces,
    image:
      'linear-gradient(125deg, rgba(121, 255, 188, 0.45), transparent 36%), linear-gradient(145deg, #0a0e0f, #191f24 54%, #283037)',
    copy: '从品牌图形语言推导UI组件气质，让界面不是贴皮，而是系统化延展。',
  },
];

function App() {
  return (
    <main>
      <TopNav />
      <Hero />
      <div className="belowHero">
        <div className="belowHeroBackground" aria-hidden="true">
          <Grainient
            color1="#39063f"
            color2="#001e44"
            color3="#807dbf"
            timeSpeed={0.4}
            colorBalance={0}
            warpStrength={1}
            warpFrequency={5}
            warpSpeed={2}
            warpAmplitude={50}
            blendAngle={0}
            blendSoftness={0.05}
            rotationAmount={500}
            noiseScale={2}
            grainAmount={0.1}
            grainScale={2}
            grainAnimated={false}
            contrast={1.5}
            gamma={1}
            saturation={1}
            centerX={0}
            centerY={0}
            zoom={0.9}
          />
        </div>
        <div className="belowHeroContent">
          <Workflow />
          <Skills />
          <TrainingStory />
          <BlankSection id="summary" eyebrow="Wrap Up" title="总结模块" page="05" />
        </div>
      </div>
    </main>
  );
}

const workflowDemoAnchors = [
  { id: 'brand-kit', label: '品牌套件', top: '0%' },
  { id: 'campaign', label: '运营视觉', top: '26.4%' },
  { id: 'interface', label: 'UI界面', top: '69.5%' },
  { id: 'motion', label: '动效', top: '89%' },
];

const workflowMotionVideos = [
  { label: '站着微笑打招呼', src: '/workflow-demo/motion/greeting.mp4', left: '18.25%', top: '90.86%' },
  { label: '发红包', src: '/workflow-demo/motion/red-packet.mp4', left: '40.08%', top: '90.86%' },
  { label: '拉开横幅', src: '/workflow-demo/motion/banner.mp4', left: '61.75%', top: '90.86%' },
  { label: '开车', src: '/workflow-demo/motion/driving.mp4', left: '18.25%', top: '94.52%' },
  { label: '挥舞世界杯旗子', src: '/workflow-demo/motion/world-cup-flag.mp4', left: '40.08%', top: '94.52%' },
  { label: '举起盾牌', src: '/workflow-demo/motion/shield.mp4', left: '61.75%', top: '94.52%' },
];

function scrollToWorkflowAnchor() {
  const id = window.location.hash.slice(1) || 'brand-kit';
  const anchor = document.getElementById(id);
  if (anchor) {
    window.scrollTo({ top: anchor.offsetTop, left: 0, behavior: 'auto' });
  }
}

function WorkflowDemoPage() {
  useEffect(() => {
    scrollToWorkflowAnchor();
    window.addEventListener('hashchange', scrollToWorkflowAnchor);
    return () => window.removeEventListener('hashchange', scrollToWorkflowAnchor);
  }, []);

  return (
    <main className="workflowDemoPage">
      <a className="workflowDemoBack" href="/#workflow" aria-label="返回工作流演示列表">
        <ArrowLeft size={18} />
        <span>返回</span>
      </a>
      <div className="workflowDemoArtwork">
        {workflowDemoAnchors.map((anchor) => (
          <span
            className="workflowDemoAnchor"
            id={anchor.id}
            key={anchor.id}
            style={{ top: anchor.top }}
            aria-label={anchor.label}
          />
        ))}
        <img
          src="/workflow-demo/AI-workflow-demo.png"
          alt="AI工作流演示：品牌套件、运营视觉、UI界面和动效案例"
          width="3840"
          height="24400"
          onLoad={scrollToWorkflowAnchor}
        />
        <div className="workflowMotionVideos" aria-label="小T动效延展">
          {workflowMotionVideos.map((video) => (
            <video
              className="workflowMotionVideo"
              key={video.src}
              src={video.src}
              style={{ left: video.left, top: video.top }}
              aria-label={video.label}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />
          ))}
        </div>
      </div>
    </main>
  );
}

function TopNav() {
  const [isNavFloating, setIsNavFloating] = useState(false);

  useEffect(() => {
    const updateNavState = () => {
      setIsNavFloating(window.scrollY >= window.innerHeight * 0.92);
    };
    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });
    window.addEventListener('resize', updateNavState);
    return () => {
      window.removeEventListener('scroll', updateNavState);
      window.removeEventListener('resize', updateNavState);
    };
  }, []);

  return (
    <GlassSurface
      className={isNavFloating ? 'navGlass isFloating' : 'navGlass'}
      width="min(1800px, calc(100vw - 72px))"
      height={66}
      borderRadius={999}
      backgroundOpacity={0.08}
      saturation={1.7}
      distortionScale={-120}
      redOffset={8}
      greenOffset={18}
      blueOffset={28}
    >
      <header className="navShell" aria-label="主导航">
        <GlassSurface className="brandGlass" width={226} height={46} borderRadius={999} backgroundOpacity={0.05}>
          <a className="brand" href="#top">
            <span className="brandMark">AI</span>
            <span>Designer Workflow</span>
          </a>
        </GlassSurface>
        <nav className="navLinks">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <GlassSurface className="pagePillGlass" width={96} height={46} borderRadius={999} backgroundOpacity={0.08}>
          <a className="pagePill" href="#summary">联系我</a>
        </GlassSurface>
      </header>
    </GlassSurface>
  );
}

function Hero() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let progress = 0;
    let finishTimer;
    const timer = window.setInterval(() => {
      progress = Math.min(100, progress + 7);
      setLoadProgress(progress);
      if (progress === 100) {
        window.clearInterval(timer);
        finishTimer = window.setTimeout(() => setIsLoaded(true), 260);
      }
    }, 55);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  return (
    <section className="hero" id="top">
      <div className={isLoaded ? 'heroLoader isComplete' : 'heroLoader'} aria-hidden="true">
        <div className="loaderGlow" />
        <span>LOADING AI WORKFLOW</span>
        <strong>{loadProgress}%</strong>
      </div>
      <div className="heroSceneCycle" aria-hidden="true">
        <div className="heroSceneFrame heroSceneDay" />
        <div className="heroSceneFrame heroSceneNight" />
        <div className="heroSceneClouds" />
        <div className="heroSceneSnow" />
      </div>

      <div className="heroInner">
        <div className="heroMeta animateFadeRise">
          <span>AI设计师知识分享</span>
          <span>Workflow / Skill / Co-training</span>
        </div>
        <h1 className="animateFadeRise"><em>AI如何</em>打造运营设计高效生产工作流</h1>
        <p className="animateFadeRiseDelay">
          以IP为起点，将策略、视觉、界面和动效串联成可复用的生产链路，
          让创意探索和交付效率同时向前。
        </p>
        <div className="heroActions animateFadeRiseDelay2">
          <GlassSurface className="heroButtonGlass" width={132} height={54} borderRadius={999} backgroundOpacity={0.06}>
            <a className="primaryButton" href="#workflow">
              <Play size={18} />
              查看演示
            </a>
          </GlassSurface>
          <GlassSurface className="heroIconGlass" width={54} height={54} borderRadius={999} backgroundOpacity={0.06}>
            <a className="iconButton" href="#skills" aria-label="前往常用Skill">
              <ArrowDown size={20} />
            </a>
          </GlassSurface>
        </div>
      </div>
      <div className="heroPreviewRail">
        <CircularGallery
          items={heroPreviews}
          bend={2.4}
          borderRadius={0.08}
          textColor="#ffffff"
          font="bold 26px Inter"
          scrollSpeed={1.7}
          scrollEase={0.035}
          autoScrollSpeed={0.024}
        />
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section className="section" id="workflow">
      <SectionHead
        page="02"
        eyebrow="AI Workflow Demo"
        title="从一个IP，一键延展完整设计生产链路"
        desc="先建立IP的识别核心，再让AI持续生成品牌套件、运营视觉、UI界面和动效方向，形成可复用、可迭代的工作流。"
      />
      <div className="workflowRail" aria-label="AI工作流步骤">
        {['IP输入', '策略拆解', '风格生成', '多场景延展', '人工校准'].map((step, index) => (
          <div className="railItem" key={step}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            {step}
          </div>
        ))}
      </div>
      <div className="cardGrid">
        {workflowCards.map((card) => (
          <ShowcaseCard {...card} key={card.title} />
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skillSection" id="skills">
      <SectionHead
        page="03"
        eyebrow="Practical Skill"
        title="3个常用Skill分享"
        desc="先用占位作品卡承载内容结构，后续可以直接替换为你的真实截图、提示词拆解和案例复盘。"
      />
      <div className="skillGrid">
        {skillCards.map((card) => (
          <ShowcaseCard {...card} key={card.title} compact />
        ))}
      </div>
    </section>
  );
}

function TrainingStory() {
  return (
    <section className="trainingStorySection" id="training" aria-label="人机互训经历">
      <img
        src="/training/human-ai-training.png"
        alt="从互相折磨到彼此默契的人机互训经历"
        width="3840"
        height="6090"
      />
    </section>
  );
}

function BlankSection({ id, eyebrow, title, page }) {
  return (
    <section className="section blankSection" id={id}>
      <SectionHead page={page} eyebrow={eyebrow} title={title} desc="内容待补充，先保留完整页面空间和导航锚点。" />
      <div className="emptyPanel">
        <Bot size={32} />
        <span>待补充</span>
      </div>
    </section>
  );
}

function SectionHead({ page, eyebrow, title, desc }) {
  return (
    <div className="sectionHead">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <div className="sectionMeta">
        <span>{page} / 05</span>
        <p>{desc}</p>
      </div>
    </div>
  );
}

function ShowcaseCard({ title, tag, icon: Icon, image, copy, href, compact = false }) {
  const content = (
    <>
      <div className="imageStage" style={{ background: image }}>
        <div className="mockWindow">
          <div className="mockTop">
            <span />
            <span />
            <span />
          </div>
          <div className="mockBody">
            <div />
            <div />
            <div />
          </div>
        </div>
      </div>
      <div className="cardContent">
        <div className="cardTitle">
          <Icon size={22} />
          <h3>{title}</h3>
          {href && <ArrowUpRight className="cardLinkIcon" size={20} />}
        </div>
        {tag && <span className="tag">{tag}</span>}
        <p>{copy}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <a className={compact ? 'showcaseCard compact' : 'showcaseCard isLinked'} href={href} aria-label={`查看${title}工作流演示`}>
        {content}
      </a>
    );
  }

  return <article className={compact ? 'showcaseCard compact' : 'showcaseCard'}>{content}</article>;
}

const isWorkflowDemo = window.location.pathname.replace(/\/+$/, '') === '/workflow-demo';

createRoot(document.getElementById('root')).render(isWorkflowDemo ? <WorkflowDemoPage /> : <App />);
