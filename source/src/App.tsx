import { useEffect } from 'react';
import portrait from './photos/portrait.jpg';
import logo from './photos/logo.png';
import xray from './photos/xray.jpg';
import hands from './photos/hands.jpg';
import joint from './photos/joint.jpg';

const WA = 'https://wa.me/201008288323';
const TEL = 'tel:+201008288323';

const services = [
  {
    title: 'علاج أمراض الكتف',
    detail: 'خلع متكرر · ضيق أعلى مفصل الكتف · الكتف المتجمد · قطع وتر الكفة المدورة.',
  },
  {
    title: 'آلام اليد واختناق الأعصاب والأوتار',
    detail: 'من نطاق جراحات اليد والطرف العلوي.',
  },
  {
    title: 'إصابات غضاريف الركبة والرباط الصليبي',
    detail: 'علاج إصابات الغضاريف الهلالية والرباط الصليبي بالمنظار.',
  },
  {
    title: 'حقن المفاصل وعلاج خشونة المفاصل جراحيًا',
    detail: 'جراحات تغيير سطح مفصل الركبة والفخذ، وحقن المفاصل بالبلازما والهيالويرون.',
  },
  {
    title: 'تثبيت الكسور وعلاج الكسور غير الملتئمة',
    detail: 'من نطاق جراحة العظام والكسور.',
  },
];

const days = [
  { d: 'السبت', open: true },
  { d: 'الأحد', open: true },
  { d: 'الاثنين', open: true },
  { d: 'الثلاثاء', open: true },
  { d: 'الأربعاء', open: true },
  { d: 'الخميس', open: true },
  { d: 'الجمعة', open: false },
];

const ticks = Array.from({ length: 60 }, (_, i) => i);

export function App() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.goni, .rv'));
    if (!els.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    els.forEach((el) => el.classList.add('rv--armed'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="wf-page">
      <header className="bar">
        <div className="bar__in">
          <a className="brand" href="#top">
            <span className="brand__mono" aria-hidden="true">
              و
            </span>
            <span className="brand__txt">
              <b>عيادة د. وليد فوزي</b>
              <i>جراحة العظام — الإسكندرية</i>
            </span>
          </a>
          <div className="bar__act">
            <a className="tel" href={TEL} dir="ltr">
              0100 828 8323
            </a>
            <a className="btn btn--amber" href={WA} target="_blank" rel="noreferrer">
              احجز على واتساب
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__glow" aria-hidden="true" />
          <div className="wrap">
            <p className="eyebrow">
              <span>ORTHO CLINIC</span>
              <span className="eyebrow__dot" aria-hidden="true" />
              <span>ALEXANDRIA · VICTORIA</span>
            </p>

            <h1 className="hero__h1">د. وليد فوزي عبدالله</h1>

            <p className="hero__role">
              جراحة العظام — جراحات اليد والطرف العلوي، مناظير المفاصل، إصابات الرياضيين،
              المفاصل الصناعية.
            </p>

            <div className="hero__panel">
              <div className="goni" aria-hidden="true">
                <div className="goni__stage">
                  <div className="goni__ring goni__ring--a">
                    {ticks.map((i) => (
                      <span className="goni__tick" style={{ ['--i' as string]: i }} key={`a${i}`} />
                    ))}
                  </div>
                  <div className="goni__ring goni__ring--b">
                    {ticks.filter((i) => i % 5 === 0).map((i) => (
                      <span className="goni__tick goni__tick--b" style={{ ['--i' as string]: i }} key={`b${i}`} />
                    ))}
                  </div>
                  <div className="goni__arc" />
                  <div className="goni__arm">
                    <span className="goni__needle" />
                  </div>
                </div>
                <div className="goni__face">
                  <span className="goni__face-k">مواعيد العيادة</span>
                  <span className="goni__face-v">
                    ٧ <em>—</em> ٩
                  </span>
                  <span className="goni__face-s">مساءً · يوميًا</span>
                </div>
                <span className="goni__cap">RANGE OF MOTION</span>
              </div>

              <div className="hero__copy">
                <p className="lede">
                  عيادة في فيكتوريا بالإسكندرية، تعمل يوميًا من السابعة إلى التاسعة مساءً،
                  والجمعة راحة أسبوعية. الحجز مسبق عبر واتساب أو التليفون.
                </p>
                <div className="hero__cta">
                  <a className="btn btn--amber" href={WA} target="_blank" rel="noreferrer">
                    احجز على واتساب
                  </a>
                  <a className="btn btn--ghost" href={TEL}>
                    اتصل بالعيادة
                  </a>
                </div>
                <dl className="facts">
                  <div>
                    <dt>العنوان</dt>
                    <dd>٩ شارع الجلاء، فيكتوريا — أمام نقطة شرطة الحرية، أعلى مخبوزات قصر عابدين، الدور الثاني.</dd>
                  </div>
                  <div>
                    <dt>التليفون</dt>
                    <dd dir="ltr">0100 828 8323</dd>
                  </div>
                </dl>
              </div>

              <figure className="portrait">
                <img src={portrait} alt="د. وليد فوزي عبدالله" />
                <figcaption>
                  <b>د. وليد فوزي عبدالله</b>
                  <span>جراح عظام — صورة من الموقع الرسمي للعيادة</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="svc" id="services">
          <div className="wrap">
            <div className="head rv">
              <p className="eyebrow eyebrow--dark">
                <span>SERVICES</span>
                <span className="eyebrow__dot" aria-hidden="true" />
                <span>خمس مجموعات</span>
              </p>
              <h2>الخدمات كما هي معلنة على موقع العيادة</h2>
              <p className="head__sub">
                كل بند أدناه مأخوذ من قائمة العيادة نفسها، والتفاصيل المكتوبة تحته من وصفها للخدمة.
              </p>
            </div>

            <ul className="ledger">
              {services.map((s) => (
                <li className="ledger__row rv" key={s.title}>
                  <div className="ledger__main">
                    <h3>{s.title}</h3>
                    <p>{s.detail}</p>
                  </div>
                  <div className="ledger__price">
                    <b>٢٥٠</b>
                    <span>ج.م.</span>
                  </div>
                  <a className="ledger__go" href={WA} target="_blank" rel="noreferrer">
                    احجز
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>

            <p className="note rv">
              الأسعار كما هي معلنة على الموقع الرسمي للعيادة، وقد تتغير. التأكيد النهائي عند الحجز.
            </p>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <div className="band__head rv">
              <h2>الكسور والمفاصل واليد</h2>
              <p>
                ثلاث صور من الموقع الرسمي للعيادة: أشعة لكسر مثبت بشرائح ومسامير، وحقن مفصل،
                ويد تعاني آلام المفاصل والأوتار.
              </p>
            </div>
            <div className="band__grid">
              <figure className="shot rv">
                <img src={xray} alt="أشعة لكسر مثبت بشرائح ومسامير — من موقع العيادة" />
                <figcaption>تثبيت الكسور — أشعة من موقع العيادة</figcaption>
              </figure>
              <figure className="shot rv">
                <img src={joint} alt="حقن مفصل — صورة توضيحية من موقع العيادة" />
                <figcaption>حقن المفاصل — صورة توضيحية من موقع العيادة</figcaption>
              </figure>
              <figure className="shot rv">
                <img src={hands} alt="يد تعاني آلام المفاصل — صورة توضيحية من موقع العيادة" />
                <figcaption>آلام اليد والأوتار — صورة توضيحية من موقع العيادة</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="hours">
          <div className="wrap hours__in">
            <div className="hours__big rv">
              <span className="hours__k">مواعيد العمل</span>
              <span className="hours__v">
                ٧<em>—</em>٩
              </span>
              <span className="hours__s">مساءً، من السبت إلى الخميس</span>
            </div>
            <div className="hours__side rv">
              <ul className="week">
                {days.map((x) => (
                  <li className={x.open ? 'week__d' : 'week__d week__d--off'} key={x.d}>
                    <span>{x.d}</span>
                    <b>{x.open ? '٧ — ٩ م' : 'راحة'}</b>
                  </li>
                ))}
              </ul>
              <p className="hours__note">
                الجمعة راحة أسبوعية. الحجز مسبق، والمواعيد قد تتغير في الأعياد — أكّد بالتليفون قبل
                ما تروح.
              </p>
            </div>
          </div>
        </section>

        <section className="place" id="place">
          <div className="wrap place__in">
            <div className="place__txt rv">
              <p className="eyebrow eyebrow--dark">
                <span>LOCATION</span>
                <span className="eyebrow__dot" aria-hidden="true" />
                <span>فيكتوريا</span>
              </p>
              <h2>إزاي توصل للعيادة</h2>
              <dl className="place__dl">
                <div>
                  <dt>العنوان</dt>
                  <dd>
                    الإسكندرية — فيكتوريا، ٩ شارع الجلاء، أمام نقطة شرطة الحرية، أعلى مخبوزات قصر
                    عابدين، الدور الثاني.
                  </dd>
                </div>
                <div>
                  <dt>التليفون</dt>
                  <dd>
                    <a href={TEL} dir="ltr">
                      0100 828 8323
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>المواعيد</dt>
                  <dd>يوميًا ٧ — ٩ مساءً · الجمعة راحة</dd>
                </div>
              </dl>
              <img className="place__logo" src={logo} alt="شعار عيادة د. وليد فوزي" />
              <div className="place__cta">
                <a className="btn btn--ink" href={WA} target="_blank" rel="noreferrer">
                  احجز على واتساب
                </a>
                <a className="btn btn--line" href={TEL}>
                  اتصل
                </a>
              </div>
            </div>

            <div className="plan rv" aria-hidden="true">
              <div className="plan__grid" />
              <span className="plan__blk" style={{ inset: '6% 6% 62% 66%' }} />
              <span className="plan__blk" style={{ inset: '44% 8% 16% 70%' }} />
              <span className="plan__blk" style={{ inset: '52% 70% 12% 6%' }} />
              <span className="plan__blk" style={{ inset: '8% 74% 70% 8%' }} />
              <span className="plan__road plan__road--v" />
              <span className="plan__road plan__road--h" />
              <span className="plan__label plan__label--1">شارع الجلاء</span>
              <span className="plan__label plan__label--2">فيكتوريا</span>
              <span className="plan__pin">
                <i />
              </span>
              <span className="plan__tag">العيادة · الدور الثاني</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <p>عرض تصميم غير رسمي — الصور والشعار من الموقع الرسمي للعيادة.</p>
      </footer>
    </div>
  );
}
