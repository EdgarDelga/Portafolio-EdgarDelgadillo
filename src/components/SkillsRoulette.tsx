import { useState, useMemo, useRef, useEffect } from 'react';
import {
  Sparkles,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Cloud,
  Database,
  Layout,
  Compass,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import {
  Language,
  ThemeMode,
  SkillCategoryId,
  SkillItem,
  SKILLS_DATA,
  FULL_SKILLS_MATRIX,
  UI_COPY,
} from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';
import { trackEvent } from '../utils/analytics';

interface SkillsRouletteProps {
  lang: Language;
  theme: ThemeMode;
}

const CATEGORIES: { id: SkillCategoryId; icon: typeof Sparkles }[] = [
  { id: 'spotlight', icon: Sparkles },
  { id: 'ai', icon: Cpu },
  { id: 'cloud', icon: Cloud },
  { id: 'backend', icon: Database },
  { id: 'frontend', icon: Layout },
  { id: 'methodologies', icon: Compass },
];

const DARK_PALETTE = [
  '#0f2942',
  '#172554',
  '#1e1b4b',
  '#132f3a',
  '#271c47',
  '#142d3b',
  '#1a2744',
  '#251f42',
  '#112e3d',
  '#1f2937',
];

const DARK_ACCENTS = [
  '#38bdf8',
  '#818cf8',
  '#f59e0b',
  '#34d399',
  '#c084fc',
  '#22d3ee',
  '#fb7185',
  '#60a5fa',
  '#2dd4bf',
  '#fbbf24',
];

const COLOR_PALETTE = [
  '#2563eb',
  '#7c3aed',
  '#0d9488',
  '#ea580c',
  '#db2777',
  '#0284c7',
  '#4f46e5',
  '#059669',
  '#d97706',
  '#9333ea',
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createSlicePath(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startAngle: number,
  endAngle: number
) {
  const outerStart = polarToCartesian(cx, cy, rOuter, startAngle);
  const outerEnd = polarToCartesian(cx, cy, rOuter, endAngle);
  const innerEnd = polarToCartesian(cx, cy, rInner, endAngle);
  const innerStart = polarToCartesian(cx, cy, rInner, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export function SkillsRoulette({ lang, theme }: SkillsRouletteProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('spotlight');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [rotation, setRotation] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const spinTimeoutRef = useRef<number | null>(null);

  const t = UI_COPY[lang].skills;

  const wheelSkills = useMemo<SkillItem[]>(() => {
    if (activeCategory === 'spotlight') {
      return SKILLS_DATA.filter((s) => s.spotlight);
    }
    return SKILLS_DATA.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const safeIndex = selectedIndex < wheelSkills.length ? selectedIndex : 0;
  const activeSkill = wheelSkills[safeIndex] ?? wheelSkills[0];
  const sliceCount = wheelSkills.length;
  const sliceAngle = 360 / sliceCount;

  useEffect(() => {
    return () => {
      if (spinTimeoutRef.current !== null) {
        window.clearTimeout(spinTimeoutRef.current);
      }
      soundEngine.clearSpinTicks();
    };
  }, []);

  const rotateToIndex = (targetIdx: number, extraTurns = 0, durationMs = 750) => {
    const targetMod = (360 - ((targetIdx * sliceAngle) % 360)) % 360;
    setRotation((prev) => {
      const currMod = ((prev % 360) + 360) % 360;
      let delta = (targetMod - currMod + 360) % 360;
      if (extraTurns === 0 && delta > 180) {
        delta -= 360;
      }
      return prev + extraTurns * 360 + delta;
    });
    setSelectedIndex(targetIdx);

    if (extraTurns > 0) {
      setIsSpinning(true);
      soundEngine.playRouletteSpin(durationMs);
      if (spinTimeoutRef.current !== null) {
        window.clearTimeout(spinTimeoutRef.current);
      }
      spinTimeoutRef.current = window.setTimeout(() => {
        setIsSpinning(false);
      }, durationMs);
    } else {
      soundEngine.playTick(1.04);
    }
  };

  const handleCategoryChange = (cat: SkillCategoryId) => {
    if (spinTimeoutRef.current !== null) {
      window.clearTimeout(spinTimeoutRef.current);
    }
    soundEngine.clearSpinTicks();
    setIsSpinning(false);
    setActiveCategory(cat);
    setSelectedIndex(0);
    setRotation(0);
  };

  const handleSpin = () => {
    if (isSpinning || sliceCount <= 1) return;
    let nextIdx = Math.floor(Math.random() * sliceCount);
    if (nextIdx === safeIndex) {
      nextIdx = (safeIndex + 1 + Math.floor(Math.random() * (sliceCount - 1))) % sliceCount;
    }
    const turns = 3 + Math.floor(Math.random() * 2);
    const targetSkill = wheelSkills[nextIdx];
    if (targetSkill) {
      trackEvent('roulette_spin', { category: activeCategory, skill: targetSkill.id });
    }
    rotateToIndex(nextIdx, turns, 2400);
  };

  const handleStep = (dir: -1 | 1) => {
    if (isSpinning) return;
    const nextIdx = (safeIndex + dir + sliceCount) % sliceCount;
    rotateToIndex(nextIdx, 0, 550);
  };

  const handleFocusFromMatrix = (skillId: string, cat: Exclude<SkillCategoryId, 'spotlight'>) => {
    soundEngine.clearSpinTicks();
    trackEvent('skill_focus', { category: cat, skill: skillId });
    const currentIdx = wheelSkills.findIndex((s) => s.id === skillId);
    if (currentIdx !== -1) {
      rotateToIndex(currentIdx, 0, 650);
      return;
    }
    const targetList = SKILLS_DATA.filter((s) => s.category === cat);
    const targetIdx = Math.max(
      0,
      targetList.findIndex((s) => s.id === skillId)
    );
    const nextSliceAngle = 360 / targetList.length;
    setActiveCategory(cat);
    setSelectedIndex(targetIdx);
    setRotation((360 - ((targetIdx * nextSliceAngle) % 360)) % 360);
    soundEngine.playTick(1.08);
  };

  const cx = 190;
  const cy = 190;
  const rOuter = 168;
  const rInner = 54;
  const rText = 104;

  const activeAccent =
    theme === 'dark'
      ? DARK_ACCENTS[safeIndex % DARK_ACCENTS.length]
      : COLOR_PALETTE[safeIndex % COLOR_PALETTE.length];

  return (
    <div className="roulette-wrapper">
      {/* Category Filter Tabs */}
      <div className="roulette-tabs" role="tablist" aria-label={t.title}>
        {CATEGORIES.map(({ id, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeCategory === id}
            className={`roulette-tab ${activeCategory === id ? 'is-active' : ''}`}
            onClick={() => handleCategoryChange(id)}
          >
            <Icon size={15} aria-hidden="true" />
            <span>{t.categories[id]}</span>
          </button>
        ))}
      </div>

      {/* Main Roulette + Spotlight Grid */}
      <div className="roulette-stage">
        <div className="roulette-wheel-column">
          <div className="roulette-wheel-frame">
            {/* Top Pointer */}
            <div
              className={`roulette-pointer ${isSpinning ? 'is-ticking' : ''}`}
              style={{ color: activeAccent }}
              aria-hidden="true"
            >
              <svg width="28" height="26" viewBox="0 0 28 26" fill="none">
                <path
                  d="M14 25L2.5 4.5C1.9 3.4 2.7 2 4 2H24C25.3 2 26.1 3.4 25.5 4.5L14 25Z"
                  fill="currentColor"
                  stroke="var(--bg-surface)"
                  strokeWidth="2.5"
                />
              </svg>
            </div>

            {/* Precision SVG Wheel */}
            <svg
              viewBox="0 0 380 380"
              className="roulette-svg"
              role="img"
              aria-label={`${t.selectedLabel}: ${activeSkill.name}`}
            >
              {/* Outer Bezel Ring */}
              <circle
                cx={cx}
                cy={cy}
                r={178}
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="2"
                strokeDasharray="4 6"
                className="roulette-bezel"
              />
              <circle
                cx={cx}
                cy={cy}
                r={172}
                fill="none"
                stroke={activeAccent}
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />

              {/* Rotating Wheel Group */}
              <g
                className={`roulette-rotor ${isSpinning ? 'is-spinning' : ''}`}
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transformOrigin: `${cx}px ${cy}px`,
                }}
              >
                {wheelSkills.map((skill, idx) => {
                  const centerAngle = -90 + idx * sliceAngle;
                  const startAngle = centerAngle - sliceAngle / 2;
                  const endAngle = centerAngle + sliceAngle / 2;
                  const isSelected = idx === safeIndex;

                  const fillColor =
                    theme === 'dark'
                      ? isSelected
                        ? DARK_ACCENTS[idx % DARK_ACCENTS.length]
                        : DARK_PALETTE[idx % DARK_PALETTE.length]
                      : COLOR_PALETTE[idx % COLOR_PALETTE.length];

                  const fillOpacity =
                    theme === 'dark'
                      ? isSelected
                        ? 0.3
                        : 0.96
                      : isSelected
                        ? 1
                        : 0.86;

                  const strokeColor =
                    theme === 'dark'
                      ? isSelected
                        ? DARK_ACCENTS[idx % DARK_ACCENTS.length]
                        : 'rgba(255,255,255,0.12)'
                      : '#ffffff';

                  const textPos = polarToCartesian(cx, cy, rText, centerAngle);
                  const textRotation = centerAngle;
                  const sliceAccent = DARK_ACCENTS[idx % DARK_ACCENTS.length];
                  const dotPos = polarToCartesian(cx, cy, rOuter - 7, centerAngle);

                  return (
                    <g
                      key={skill.id}
                      className={`roulette-slice ${isSelected ? 'is-selected' : ''}`}
                      data-sfx="custom"
                      onClick={() => {
                        if (!isSpinning) rotateToIndex(idx, 0, 650);
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={skill.name}
                      onKeyDown={(e) => {
                        if ((e.key === 'Enter' || e.key === ' ') && !isSpinning) {
                          e.preventDefault();
                          rotateToIndex(idx, 0, 650);
                        }
                      }}
                    >
                      <path
                        d={createSlicePath(cx, cy, rOuter, rInner, startAngle, endAngle)}
                        fill={fillColor}
                        fillOpacity={fillOpacity}
                        stroke={strokeColor}
                        strokeWidth={isSelected ? 2.4 : 1.2}
                      />

                      {/* Rim accent node */}
                      <circle
                        cx={dotPos.x}
                        cy={dotPos.y}
                        r={isSelected ? 3.5 : 2.3}
                        fill={theme === 'dark' ? sliceAccent : '#ffffff'}
                        fillOpacity={isSelected ? 1 : 0.78}
                      />

                      {/* Radial label */}
                      <text
                        x={textPos.x}
                        y={textPos.y}
                        fill={
                          theme === 'dark'
                            ? isSelected
                              ? '#ffffff'
                              : '#cbd5e1'
                            : '#ffffff'
                        }
                        fontSize={sliceCount > 8 ? '9.1' : '10.2'}
                        fontWeight={isSelected ? '700' : '600'}
                        fontFamily="var(--font-body)"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${textRotation}, ${textPos.x}, ${textPos.y})`}
                        style={{ pointerEvents: 'none', userSelect: 'none' }}
                      >
                        {skill.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Center Hub Circle */}
              <circle
                cx={cx}
                cy={cy}
                r={50}
                fill="var(--bg-surface)"
                stroke={activeAccent}
                strokeWidth="2.5"
              />
            </svg>

            {/* Center Spin Trigger Button */}
            <button
              type="button"
              data-sfx="custom"
              className={`roulette-hub-btn ${isSpinning ? 'is-spinning' : ''}`}
              onClick={handleSpin}
              disabled={isSpinning}
              aria-label={t.spinButton}
              style={{ borderColor: activeAccent, '--hub-accent': activeAccent } as React.CSSProperties}
            >
              <RotateCw size={20} className={isSpinning ? 'spin-icon' : ''} aria-hidden="true" />
              <span>{lang === 'es' ? 'GIRAR' : 'SPIN'}</span>
            </button>
          </div>

          {/* Wheel Controls */}
          <div className="roulette-controls">
            <button
              type="button"
              data-sfx="custom"
              className="btn btn--ghost btn--icon"
              onClick={() => handleStep(-1)}
              disabled={isSpinning}
              aria-label="Previous skill"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              data-sfx="custom"
              className="btn btn--primary"
              onClick={handleSpin}
              disabled={isSpinning}
            >
              <RotateCw size={16} className={isSpinning ? 'spin-icon' : ''} aria-hidden="true" />
              <span>{isSpinning ? t.spinning : t.spinButton}</span>
            </button>
            <button
              type="button"
              data-sfx="custom"
              className="btn btn--ghost btn--icon"
              onClick={() => handleStep(1)}
              disabled={isSpinning}
              aria-label="Next skill"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <p className="roulette-tip">{t.randomTip}</p>
        </div>

        {/* Active Skill Detail Spotlight */}
        <div
          className="roulette-spotlight card"
          style={{ '--spotlight-accent': activeAccent } as React.CSSProperties}
        >
          <div key={activeSkill.id} className="roulette-spotlight__anim">
            <div className="roulette-spotlight__top">
              <span className="roulette-spotlight__eyebrow">
                {t.selectedLabel} • {String(safeIndex + 1).padStart(2, '0')}/
                {String(sliceCount).padStart(2, '0')}
              </span>
              <span className="roulette-spotlight__tag">{activeSkill.tag[lang]}</span>
            </div>

            <h3 className="roulette-spotlight__title">{activeSkill.name}</h3>
            <p className="roulette-spotlight__summary">{activeSkill.summary[lang]}</p>

            <div className="roulette-spotlight__meter">
              <div className="roulette-spotlight__meter-header">
                <span>{t.proficiencyLabel}</span>
                <span className="mono">{activeSkill.level}%</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${activeSkill.level}%`,
                    background: activeAccent,
                  }}
                />
              </div>
            </div>

            <div className="roulette-spotlight__applied">
              <h4>
                <Layers size={15} aria-hidden="true" />
                <span>{t.appliedInLabel}</span>
              </h4>
              <ul>
                {activeSkill.appliedIn[lang].map((entry) => (
                  <li key={entry}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Complete 5-Domain Skills Matrix */}
      <div className="skills-matrix">
        <div className="skills-matrix__header" data-reveal>
          <h3>{t.matrixTitle}</h3>
          <p>{t.matrixHint}</p>
        </div>
        <div className="skills-matrix__grid">
          {FULL_SKILLS_MATRIX.map((group, idx) => (
            <div
              key={group.category}
              className={`skills-matrix__card card skills-matrix__card--${group.category}`}
              data-reveal
              data-delay={String((idx % 3) + 1)}
            >
              <h4 className="skills-matrix__cat-title">
                {t.categories[group.category]}
              </h4>
              <div className="skills-matrix__chips">
                {group.items.map((item) => {
                  const isFocused = activeSkill.id === item.skillId;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      data-sfx="custom"
                      className={`skill-chip ${isFocused ? 'is-focused' : ''}`}
                      onClick={() => handleFocusFromMatrix(item.skillId, group.category)}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
