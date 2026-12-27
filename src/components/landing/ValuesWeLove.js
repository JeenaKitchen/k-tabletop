import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import ScrollReveal from './ScrollReveal';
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

const ValuesWeLove = () => {
  const { currentLanguage } = useTranslation('common');
  const lang = currentLanguage === 'ko' ? 'ko' : 'en';

  return (
    <section className="values-section" aria-labelledby="values-title">
      {/* The apron sits behind the text, on the left, and reaches up into the hero above */}
      <img
        className="values-apron"
        src={`${HOME_IMAGES}values-apron.png`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        onError={hideIfMissing}
      />

      <div className="landing-section-inner values-inner">
        <ScrollReveal className="values-head" delay={0}>
          <h2 id="values-title" className="values-title">
            {TEXT.title[lang]}
          </h2>
          <p className="values-intro">{TEXT.intro[lang]}</p>
        </ScrollReveal>

        <ul className="values-grid">
          {VALUES.map((value, index) => (
            <li key={value.id} className="values-item">
              <ScrollReveal delay={index * 100}>
                <div className="values-badge">
                  <img
                    src={`${HOME_IMAGES}${value.image}`}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    onError={hideIfMissing}
                  />
                </div>
                <h3 className="values-item-title">{value.title[lang]}</h3>
                <p className="values-item-text">
                  <strong>‘{value.term[lang]}’</strong>{' '}
                  {value.italicSound ? <em>[{value.sound[lang]}]</em> : `[${value.sound[lang]}]`}
                  {lang === 'ko' ? '' : ' '}
                  {value.note[lang]}
                </p>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ValuesWeLove;
