import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Target, Eye, Settings, ShieldCheck, BookOpen } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return {
    title: 'About Us - Write Hangul',
    description: 'Learn more about Write Hangul and our mission to spread the beauty of Korean handwriting.',
  };
}

export default async function AboutPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'About' });

  return (
    <main className="flex-1 max-w-4xl mx-auto w-full p-6 md:p-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-muk mb-4">{t('title')}</h1>
        <div className="w-20 h-1.5 bg-seal mx-auto rounded-full"></div>
      </div>
      
      <div className="flex flex-col gap-8">
        {/* Mission */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-muk/10 flex flex-col md:flex-row gap-6 items-start hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
            <Target size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-muk mb-3">{t('missionTitle')}</h2>
            <p className="text-lg text-muk/80 leading-relaxed">
              {t('missionText')}
            </p>
          </div>
        </section>

        {/* Vision */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-muk/10 flex flex-col md:flex-row gap-6 items-start hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
            <Eye size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-muk mb-3">{t('visionTitle')}</h2>
            <p className="text-lg text-muk/80 leading-relaxed">
              {t('visionText')}
            </p>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-muk/10 flex flex-col md:flex-row gap-6 items-start hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
            <Settings size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-muk mb-3">{t('howItWorksTitle')}</h2>
            <p className="text-lg text-muk/80 leading-relaxed">
              {t('howItWorksText')}
            </p>
          </div>
        </section>

        {/* Academic & Linguistic Standards (E-E-A-T) */}
        <section className="bg-gradient-to-br from-blue-50/60 to-indigo-50/60 p-8 rounded-2xl border border-blue-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 text-xs font-bold text-blue-800 uppercase tracking-wider">
            <ShieldCheck size={18} className="text-blue-700" />
            <span>Academic Rigor & Official Linguistic Standards</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-muk">
            Committed to Linguistic Precision and Historical Authenticity
          </h2>
          <p className="text-muk/80 text-base leading-relaxed">
            All educational explanations, phonetic transliterations, and stroke order guidelines published on Write Hangul are strictly modeled after the official orthographic principles established by the <strong>National Institute of Korean Language (국립국어원)</strong> and the seminal historical principles of the <strong>1446 Hunminjeongeum Haerye (유네스코 세계기록유산)</strong>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm text-muk/80">
            <div className="bg-white/80 p-4 rounded-xl border border-blue-100">
              <span className="font-bold text-blue-900 block mb-1">📐 Universal Crosshair Grid (Wongoji)</span>
              <span>Our practice templates employ a calibrated 4-quadrant geometric grid that enforces proper spatial proportion, baseline balance, and muscular stroke memory.</span>
            </div>
            <div className="bg-white/80 p-4 rounded-xl border border-blue-100">
              <span className="font-bold text-blue-900 block mb-1">🏛️ Non-Commercial Public Good</span>
              <span>We believe educational tools should remain free and universal. Worksheets may be freely reproduced and printed for classroom instruction and independent personal study.</span>
            </div>
          </div>
        </section>

        {/* Operational Team & Base */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-muk/10 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-seal uppercase tracking-wider">
            <BookOpen size={16} />
            <span>Editorial Board & Operations</span>
          </div>
          <h2 className="text-xl font-bold font-serif text-muk">Write Hangul Educational Initiative</h2>
          <p className="text-muk/80 text-base leading-relaxed">
            Write Hangul is maintained by an independent editorial group of native Korean language educators and digital typography designers based in <strong>Seoul, Republic of Korea</strong>. For academic collaboration, classroom partnerships, or curriculum suggestions, please reach out via our official contact channel at <a href="mailto:contact@writehangul.com" className="text-blue-700 font-bold hover:underline">contact@writehangul.com</a>.
          </p>
        </section>
      </div>

      <div className="mt-16 text-center">
        <p className="text-sm font-medium text-muk/50 bg-muk/5 inline-block px-5 py-2.5 rounded-full border border-muk/10">
          {t('lastUpdated')}
        </p>
      </div>
    </main>
  );
}
