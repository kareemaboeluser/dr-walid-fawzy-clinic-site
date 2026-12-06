import React from 'react';
import poster from './assets/poster.png';
import logo from './assets/logo.jpg';

const services: { name: string; detail?: string }[] = [
  { name: 'جراحات اليد والطرف العلوي' },
  { name: 'مناظير المفاصل' },
  { name: 'إصابات الرياضيين' },
  { name: 'المفاصل الصناعية' },
  {
    name: 'علاج أمراض الكتف',
    detail: 'الخلع المتكرر، ضيق أعلى مفصل الكتف، الكتف المتجمد، قطع وتر الكفة المدورة',
  },
  { name: 'آلام اليد واختناق الأعصاب والأوتار' },
  {
    name: 'إصابات غضاريف الركبة والرباط الصليبي',
    detail: 'علاج إصابات الغضاريف الهلالية والرباط الصليبي بالمنظار',
  },
  {
    name: 'حقن المفاصل وعلاج خشونة المفاصل جراحيًا',
    detail: 'جراحات تغيير سطح مفصل الركبة والفخذ، وحقن المفاصل بالبلازما والهيالويرون',
  },
  { name: 'تثبيت الكسور وعلاج الكسور غير الملتئمة' },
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

const TEL = 'tel:01008288323';
const WA = 'https://wsend.co/201008288323';
const FB = 'https://www.facebook.com/profile.php?id=100068581434448';

export function App() {
  return (
    <div className="page">
      <header className="bar">
        <div className="wrap bar-in">
          <p className="bar-name">
            عيادة د. وليد فوزي عبدالله <span className="bar-sep">/</span>{' '}
            <span className="bar-spec">جراحة العظام</span>
          </p>
          <a className="bar-tel" href={TEL}>
            0100 828 8323
          </a>
        </div>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="sq" aria-hidden="true" />
            فيكتوريا، الإسكندرية — شارع الجلاء
          </p>
          <p className="fee-lab">الكشف</p>
          <h1 className="fee">
            <span className="fee-num">٢٥٠</span>
            <span className="fee-unit">جنيهًا</span>
          </h1>
          <p className="hours">كل يوم من ٧ إلى ٩ مساءً، ما عدا الجمعة</p>
          <hr className="rule" />
          <p className="addr">
            ٩ شارع الجلاء، أمام نقطة شرطة الحرية، أعلى مخبوزات قصر عابدين، الدور الثاني.
          </p>
          <div className="cta">
            <a className="btn" href={TEL}>
              اتصل بالعيادة
            </a>
            <a className="link" href={WA}>
              أو راسل على واتساب
            </a>
          </div>
        </div>
        <figure className="poster">
          <img src={poster} alt="صورة الدكتور وليد فوزي عبدالله من موقع العيادة" />
        </figure>
      </section>

      <section className="services wrap">
        <div className="sec-head">
          <h2>الخدمات</h2>
          <p className="sec-note">تسع خدمات، كما وردت في موقع العيادة القديم</p>
        </div>
        <ol className="list">
          {services.map((s) => (
            <li key={s.name}>
              <div className="row">
                <p className="s-name">{s.name}</p>
                {s.detail && <p className="s-detail">{s.detail}</p>}
              </div>
              <span className="leader" aria-hidden="true" />
              <a className="s-book" href={TEL}>
                احجز
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="when wrap">
        <div className="sec-head">
          <h2>المواعيد</h2>
          <p className="sec-note">الجمعة الراحة الأسبوعية</p>
        </div>
        <ul className="week">
          {days.map((x) => (
            <li key={x.d} className={x.open ? 'day' : 'day closed'}>
              <span className="d-name">{x.d}</span>
              <span className="d-time">{x.open ? '٧ – ٩ م' : 'مغلق'}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="find wrap">
        <div className="find-col">
          <h2>العنوان</h2>
          <p className="addr-lg">
            عمارة مخبوزات قصر عابدين، الدور الثاني
            <br />
            ٩ شارع الجلاء — فيكتوريا، الإسكندرية
          </p>
          <ul className="marks">
            <li>أمام نقطة شرطة الحرية</li>
            <li>أعلى مخبوزات قصر عابدين</li>
            <li>الدور الثاني</li>
          </ul>
        </div>
        <div className="find-col">
          <h2>التواصل</h2>
          <ul className="contacts">
            <li>
              <span className="c-lab">تليفون</span>
              <a className="c-val" href={TEL} dir="ltr">
                0100 828 8323
              </a>
            </li>
            <li>
              <span className="c-lab">واتساب</span>
              <a className="c-val" href={WA}>
                راسل العيادة
              </a>
            </li>
            <li>
              <span className="c-lab">فيسبوك</span>
              <a className="c-val" href={FB}>
                صفحة العيادة
              </a>
            </li>
          </ul>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <div className="foot-brand">
            <img src={logo} alt="شعار العيادة" width={44} height={44} />
            <div>
              <p className="f-name">عيادة د. وليد فوزي عبدالله</p>
              <p className="f-sub">جراحة العظام — فيكتوريا، الإسكندرية</p>
            </div>
          </div>
          <p className="f-note">
            صفحة عرض غير رسمية لتصميم مقترح، وليست الموقع الرسمي للعيادة. المعلومات والأسعار
            والمواعيد منقولة من موقع العيادة القديم (٢٠٢١).
          </p>
        </div>
      </footer>
    </div>
  );
}
