import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import './ValuesWeLove.css';

// Pictures live in public/home-images/ (file names are case-sensitive).
const HOME_IMAGES = '/';

// If a picture is not uploaded yet, hide it instead of showing a broken-image icon
const hideIfMissing = (event) => {
  event.currentTarget.style.visibility = 'hidden';
};

const TEXT = {
  title: { en: 'Values we love', ko: '우리가 사랑하는 가치' },
  intro: {
    en: "We love the simplest, most ordinary things—saying hello, sharing home-cooked food, and thanking our hosts for having us today.",
    ko: '만나는 사람에게 밝게 인사하고 따뜻한 음식을 나누고 고맙다고 말하는 것들은 아주 단순하고 평범한 것들이지요',
  },
};

// image: file name inside public/home-images/
// term / sound / note: the sentence is written as  ‘term’ [sound] note
const VALUES = [
  {
    id: 'anyeong',
    image: 'values-hello.png',
    title: { en: 'An-Yeong · Hello', ko: '안녕 · Hello' },
    term: { en: 'Anyeong', ko: '안녕' },
    sound: { en: 'annyeong', ko: 'annyeong' },
    italicSound: true,
    note: {
      en: 'is a Korean greeting that means "hi" or "bye," literally rooted in "peace" or "well-being."',
      ko: '은 “안녕하세요”와 “잘 가”를 모두 뜻하는 한국어 인사예요. 글자 그대로 “평화”와 “평안”에서 왔어요.',
    },
  },
  {
    id: 'jipbap',
    image: 'values-jipbap.png',
    title: { en: 'Jipbap · Home-Cooked Meal', ko: '집밥 · Home-Cooked Meal' },
    term: { en: 'Jipbab', ko: '집밥' },
    sound: { en: 'jeep-bahp', ko: 'jeep-bahp' },
    note: {
      en: 'is a Korean term for a comfort-focused, home-cooked meal.',
      ko: '은 편안함에 초점을 둔, 집에서 만든 한 끼를 뜻하는 한국어예요.',
    },
  },
  {
    id: 'gomaweo',
    image: 'values-thanks.png',
    title: { en: 'Go-Ma-Weo · Thanks', ko: '고마워 · Thanks' },
    term: { en: 'Gomaweo', ko: '고마워' },
    sound: { en: 'go-mah-wuh', ko: 'go-mah-wuh' },
    note: {
      en: 'is the casual Korean word for "thanks."',
      ko: '는 “고맙다”를 뜻하는 한국어의 편한 말이에요.',
    },
  },
];

const NAV_HEIGHT = 75; // height of the fixed top menu
// Share of the pinned scroll after which step 1, 2 and 3 start
//   step 0: the three patches lie in a pile
//   step 1: only An-Yeong (patch + text)
//   step 2: only Jipbap (patch + text)
//   step 3: only Go-Ma-Weo (patch + text)
const STEP_AT = [0.12, 0.38, 0.64];
const ALL_SHOWN = STEP_AT.length + 1; // phone / reduced motion: everything is shown, one under the other

// What each patch is doing in each step: pile | wait | out | past
const stateOf = (index, step) => {
  if (step === ALL_SHOWN) return 'out';
  if (step === 0) return 'pile';
  if (step === 1) return index === 0 ? 'out' : 'wait';
  if (step === 2) {
    if (index === 0) return 'past';
    return index === 1 ? 'out' : 'wait';
  }
  return index === 2 ? 'out' : 'past';
};

const ValuesWeLove = () => {
  const { currentLanguage } = useTranslation('common');
  const lang = currentLanguage === 'ko' ? 'ko' : 'en';
  const wrapRef = useRef(null);
  const [step, setStep] = useState(0); // see STEP_AT

  // First the three patches lie in a pile. Then one scroll shows An-Yeong, the next one shows Jipbap and Go-Ma-Weo.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    let frame = 0;

    const update = () => {
      frame = 0;
      const small = window.matchMedia('(max-width: 768px)').matches;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (small || reduce) {
        setStep(ALL_SHOWN);
        return;
      }
      const rect = wrap.getBoundingClientRect();
      const pinnedRange = rect.height - (window.innerHeight - NAV_HEIGHT);
      const scrolled = NAV_HEIGHT - rect.top;
      const progress = scrolled / pinnedRange;
      setStep(STEP_AT.filter((at) => progress > at).length);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={wrapRef}
      className="values-section"
      data-step={step}
      aria-labelledby="values-title"
    >
      <div className="values-sticky">
        {/* The apron sits behind everything, centered; it slides up with every step */}
        <div className="values-apron-clip" aria-hidden="true">
          <img
            className="values-apron"
            src={`${HOME_IMAGES}values-apron.png`}
            alt=""
            decoding="async"
            onError={hideIfMissing}
          />
        </div>

        <div className="landing-section-inner values-inner">
          <div className="values-head">
            <h2 id="values-title" className="values-title">
              {TEXT.title[lang]}
            </h2>
            <p className="values-intro">{TEXT.intro[lang]}</p>
          </div>

          <ul className="values-grid">
            {VALUES.map((value, index) => (
              <li key={value.id} className={`values-item values-item--${value.id} is-${stateOf(index, step)}`} style={{ '--i': index }}>
                <div className="values-badge">
                  <img
                    src={`${HOME_IMAGES}${value.image}`}
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                    onError={hideIfMissing}
                  />
                </div>
                <div className="values-copy">
                  <h3 className="values-item-title">{value.title[lang]}</h3>
                  <p className="values-item-text">
                    <strong>‘{value.term[lang]}’</strong>{' '}
                    {value.italicSound ? <em>[{value.sound[lang]}]</em> : `[${value.sound[lang]}]`}
                    {lang === 'ko' ? '' : ' '}
                    {value.note[lang]}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ValuesWeLove;
