import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Target, Eye, Settings, ShieldCheck, BookOpen } from 'lucide-react';
import { getLocalizedAlternates } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'About' });
  return {
    title: `${t('title')} - Write Hangul`,
    description: t('missionText'),
    alternates: getLocalizedAlternates(locale, '/about'),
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

  const getLoc = (obj: Record<string, string>) => obj[locale] || obj['en'] || Object.values(obj)[0] || '';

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
            <span>{getLoc({
              en: 'Academic Rigor & Official Linguistic Standards',
              jp: '言語学的正確性と公的語文規範への準拠',
              cn: '学术严谨性与官方语言规范标准',
              es: 'Rigor Académico y Normas Lingüísticas Oficiales',
              id: 'Ketepatan Akademis & Standar Linguistik Resmi',
              vn: 'Tính chuẩn xác học thuật & Quy chuẩn ngôn ngữ chính thức'
            })}</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-muk">
            {getLoc({
              en: 'Committed to Linguistic Precision and Historical Authenticity',
              jp: '言語学的な正確さと歴史的根拠に基づく教育設計',
              cn: '致力于语言精准性与历史文献真实性',
              es: 'Comprometidos con la precisión lingüística y la autenticidad histórica',
              id: 'Berkomitmen pada Ketepatan Linguistik dan Keaslian Sejarah',
              vn: 'Cam kết độ chính xác ngôn ngữ và tính xác thực lịch sử'
            })}
          </h2>
          <p className="text-muk/80 text-base leading-relaxed">
            {getLoc({
              en: 'All educational explanations, phonetic transliterations, and stroke order guidelines published on Write Hangul are modeled after the official orthographic principles established by the National Institute of Korean Language (국립국어원) and the historical principles of the 1446 Hunminjeongeum Haerye (UNESCO Memory of the World).',
              jp: 'Write Hangulに掲載されているすべての解説、外国語名のハングル表記例、筆順ガイドラインは、大韓民国国立国語院（국립국어원）の標準語文規範および1446年『訓民正音解例本』（ユネスコ世界記録遺産）の原理に基づいて作成されています。',
              cn: 'Write Hangul 发布的所有韩语教学解析、外语姓名音译示例及笔顺规范，均参照大韩民国国立国语院（국립국어원）现行正字法标准以及1446年《训民正音解例本》（联合国教科文组织世界记忆遗产）的造字原理编写。',
              es: 'Todas las explicaciones educativas, transliteraciones fonéticas y guías de trazos en Write Hangul siguen los principios ortográficos oficiales del Instituto Nacional de la Lengua Coreana (국립국어원) y el Hunminjeongeum Haerye de 1446.',
              id: 'Semua penjelasan edukatif, transliterasi fonetik, dan panduan urutan guratan di Write Hangul disusun berdasarkan prinsip ejaan resmi Institut Nasional Bahasa Korea (국립국어원) serta naskah sejarah Hunminjeongeum Haerye 1446.',
              vn: 'Mọi bài giải thích ngữ âm, quy tắc chuyển tự tên riêng và hướng dẫn thứ tự nét trên Write Hangul đều tham chiếu theo chuẩn chính tả của Viện Ngôn ngữ Quốc gia Hàn Quốc (국립국어원) và nguyên lý của Hunminjeongeum Haerye năm 1446.'
            })}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm text-muk/80">
            <div className="bg-white/80 p-4 rounded-xl border border-blue-100">
              <span className="font-bold text-blue-900 block mb-1">{getLoc({
                en: '📐 Universal Crosshair Grid (Wongoji)',
                jp: '📐 4分割十字マス目（原稿用紙ベース）',
                cn: '📐 四象限十字字格（原稿纸基准）',
                es: '📐 Cuadrícula de precisión (Wongoji)',
                id: '📐 Kisi Presisi 4 Kuadran (Wongoji)',
                vn: '📐 Lưới căn chỉnh 4 phần (Wongoji)'
              })}</span>
              <span>{getLoc({
                en: 'Our practice templates employ a calibrated 4-quadrant geometric grid that supports spatial proportion, baseline balance, and consistent handwriting habits.',
                jp: '縦横のバランスと中心線を意識できる4分割十字ガイドを採用し、初声・中声・終声の空間配置を自然に身につけられるよう設計しています。',
                cn: '练习字帖采用校准的四象限几何十字网格，帮助学习者掌握韩文字块的空间比例、重心平衡与书写节奏。',
                es: 'Nuestras plantillas utilizan una cuadrícula geométrica calibrada de 4 cuadrantes para equilibrar cada bloque silábico.',
                id: 'Templat latihan kami menggunakan kisi geometris 4 kuadran yang terkalibrasi untuk melatih proporsi ruang dan keseimbangan huruf.',
                vn: 'Mẫu luyện viết sử dụng lưới hình học 4 phần giúp người học căn chỉnh tỷ lệ không gian và sự cân đối của từng âm tiết.'
              })}</span>
            </div>
            <div className="bg-white/80 p-4 rounded-xl border border-blue-100">
              <span className="font-bold text-blue-900 block mb-1">{getLoc({
                en: '🏛️ Non-Commercial Public Good',
                jp: '🏛️ 非営利・教育現場での自由利用',
                cn: '🏛️ 免费公益教育资源',
                es: '🏛️ Recurso educativo gratuito',
                id: '🏛️ Sumber Edukasi Publik Gratis',
                vn: '🏛️ Tài nguyên giáo dục miễn phí'
              })}</span>
              <span>{getLoc({
                en: 'We believe foundational literacy tools should remain free and accessible. Worksheets may be freely printed for classroom instruction and independent personal study.',
                jp: '基礎的な文字学習ツールは誰でも無料で利用できるべきだと考えています。個人学習や学校・教室での非営利授業用に自由に印刷してご活用いただけます。',
                cn: '我们致力于让基础语言学习工具免费向全球学习者开放，所有字帖均可用于个人自学与学校课堂的非商业教学。',
                es: 'Creemos que las herramientas básicas de alfabetización deben ser gratuitas. Las hojas se pueden imprimir libremente para estudio personal y aulas escolares.',
                id: 'Kami percaya alat literasi dasar harus gratis dan mudah diakses. Lembar kerja dapat dicetak bebas untuk belajar mandiri maupun pengajaran kelas non-komersial.',
                vn: 'Các tài liệu luyện viết trên Write Hangul hoàn toàn miễn phí và có thể in tự do cho mục đích tự học hoặc giảng dạy phi thương mại tại lớp học.'
              })}</span>
            </div>
          </div>
        </section>

        {/* Operational Team & Base */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-muk/10 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-seal uppercase tracking-wider">
            <BookOpen size={16} />
            <span>{getLoc({
              en: 'Editorial Board & Operations',
              jp: '運営・編集方針',
              cn: '编辑团队与运营信息',
              es: 'Equipo Editorial y Operaciones',
              id: 'Tim Editorial & Operasional',
              vn: 'Ban biên tập & Vận hành'
            })}</span>
          </div>
          <h2 className="text-xl font-bold font-serif text-muk">Write Hangul Educational Initiative</h2>
          <p className="text-muk/80 text-base leading-relaxed">
            {getLoc({
              en: 'Write Hangul is operated in Seoul, Republic of Korea, dedicated to creating practical Hangul handwriting worksheets and accessible Korean language guides for global learners. For academic collaboration, classroom feedback, or content corrections, contact us at ',
              jp: 'Write Hangulは韓国・ソウルを拠点に、世界中の学習者へ向けて実用的なハングル筆記練習シートと韓国語学習ガイドを提供しています。教材に関するご提案や誤記のご指摘、連携のご相談は公式窓口 ',
              cn: 'Write Hangul 运营团队位于大韩民国首尔，专注于为全球韩语学习者提供实用的韩语手写字帖与规范语言指南。如有教学合作、内容勘误或建议，欢迎联系官方邮箱 ',
              es: 'Write Hangul se opera desde Seúl, República de Corea, con el objetivo de ofrecer hojas prácticas de caligrafía y guías accesibles para estudiantes de todo el mundo. Para consultas académicas o correcciones, contáctanos en ',
              id: 'Write Hangul dikelola dari Seoul, Republik Korea, untuk menyediakan lembar latihan menulis Hangul dan panduan bahasa Korea bagi pelajar global. Untuk masukan materi atau kerja sama edukasi, hubungi kami di ',
              vn: 'Write Hangul được vận hành tại Seoul, Hàn Quốc, nhằm cung cấp bảng luyện viết chữ Hangul thực tế và tài liệu học tiếng Hàn dễ tiếp cận cho người học toàn cầu. Mọi góp ý nội dung hoặc hợp tác giảng dạy xin gửi về '
            })}
            <a href="mailto:contact@writehangul.com" className="text-blue-700 font-bold hover:underline">contact@writehangul.com</a>.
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
