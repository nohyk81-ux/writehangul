import { Link } from '@/i18n/routing';
import { useTranslations, useLocale } from 'next-intl';
import { BookOpen, ShieldCheck, Mail, Sparkles, ExternalLink } from 'lucide-react';

export default function Footer() {
  const t = useTranslations('Footer');
  const locale = useLocale();

  const getLoc = (obj: Record<string, string>) => obj[locale] || obj['en'] || Object.values(obj)[0] || '';

  return (
    <footer className="w-full bg-white border-t border-muk/10 pt-12 pb-8 mt-16 print:hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1: Brand & Mission */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 bg-white border-2 border-seal text-seal font-serif font-bold flex items-center justify-center rounded-sm transform -rotate-3 text-lg shadow-sm">
                한
              </div>
              <span className="text-xl font-bold font-serif text-muk">Write Hangul</span>
            </Link>
            <p className="text-muk/70 text-xs leading-relaxed">
              {getLoc({
                en: 'A free global educational platform dedicated to mastering Korean handwriting, stroke order mechanics, and cultural linguistic principles through research-backed printable worksheets.',
                ko: '과학적인 제자 원리와 인지 뇌과학 연구에 기반한 무료 한글 손글씨 연습지 및 한국어 교육 가이드를 제공하는 글로벌 교육 플랫폼입니다.',
                jp: 'ハングルの科学的な創製原理と認知科学の研究に基づき、高品質な手書き練習シートと韓国語学習ガイドを提供する無料の教育プラットフォームです。',
                cn: '基于科学造字原理与认知学习理论，提供免费高品质韩语手写练习字帖与专业语言文化指南的全球教育平台。',
                es: 'Plataforma educativa global gratuita dedicada a dominar la caligrafía coreana y principios lingüísticos mediante hojas de práctica imprimibles.',
                id: 'Platform edukasi global gratis untuk melatih tulisan tangan Hangul dan prinsip bahasa Korea melalui lembar kerja siap cetak.',
                vn: 'Nền tảng giáo dục miễn phí giúp người học làm chủ chữ viết và văn hóa tiếng Hàn qua các bảng luyện viết chuẩn mực.'
              })}
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-muk/50 font-medium">
              <ShieldCheck size={14} className="text-emerald-600" />
              <span>
                {getLoc({
                  en: 'Aligned with National Institute of Korean Language',
                  ko: '대한민국 국립국어원 표준 외래어 표기 및 어문 규정 준수',
                  jp: '大韓民国国立国語院の標準言語規則に準拠',
                  cn: '遵循大韩民国国立国语院规范',
                  es: 'Conforme a las normas del Instituto Nacional de la Lengua Coreana',
                  id: 'Sesuai dengan standar Badan Bahasa Nasional Korea',
                  vn: 'Tuân thủ quy chuẩn của Viện Ngôn ngữ Quốc gia Hàn Quốc'
                })}
              </span>
            </div>
          </div>

          {/* Column 2: Learning Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-muk uppercase tracking-wider">
              {getLoc({
                en: 'Interactive Learning',
                ko: '학습 및 연습 도구',
                jp: '学習ツール',
                cn: '在线练习工具',
                es: 'Herramientas de Aprendizaje',
                id: 'Alat Latihan',
                vn: 'Công cụ học tập'
              })}
            </h4>
            <ul className="space-y-2 text-xs text-muk/70">
              <li>
                <Link href="/alphabet" className="hover:text-seal transition-colors">
                  {getLoc({ en: 'Hangul Alphabet Practice (ㄱ~ㅎ)', ko: '한글 자모음 쓰기 연습 (ㄱ~ㅎ)', jp: 'ハングル字母練習', cn: '韩文字母基础练习', es: 'Práctica del Alfabeto', id: 'Latihan Alfabet Hangul', vn: 'Luyện bảng chữ cái' })}
                </Link>
              </li>
              <li>
                <Link href="/my-name" className="hover:text-seal transition-colors">
                  {getLoc({ en: 'Write My Name in Korean', ko: '외국어 이름 한글 변환기', jp: '名前の韓国語変換', cn: '外语姓名韩文音译', es: 'Mi Nombre en Coreano', id: 'Tulis Nama Saya', vn: 'Viết tên tôi bằng tiếng Hàn' })}
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-seal transition-colors">
                  {getLoc({ en: 'History of Hangul (1446)', ko: '훈민정음 창제 역사 (1446)', jp: 'ハングルの歴史と世宗大王', cn: '训民正音创制历史', es: 'Historia del Hangul', id: 'Sejarah Aksara Hangul', vn: 'Lịch sử chữ Hangul' })}
                </Link>
              </li>
              <li>
                <Link href="/#category" className="hover:text-seal transition-colors">
                  {getLoc({ en: 'K-Culture & Life Themes', ko: '테마별 어휘 및 표현', jp: 'K-カルチャー＆生活テーマ', cn: '文化与日常生活主题', es: 'Temas de Cultura Coreana', id: 'Tema Budaya Korea', vn: 'Chủ đề đời sống văn hóa' })}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Featured Guides */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-muk uppercase tracking-wider">
              {getLoc({
                en: 'Educational Guides',
                ko: '추천 교육 가이드',
                jp: '教育ガイド＆コラム',
                cn: '精选学术与教学专栏',
                es: 'Guías Educativas',
                id: 'Panduan Edukatif',
                vn: 'Cẩm nang hướng dẫn'
              })}
            </h4>
            <ul className="space-y-2 text-xs text-muk/70">
              <li>
                <Link href="/guide/scientific-principles-of-hangul" className="hover:text-seal transition-colors line-clamp-1">
                  {getLoc({ en: 'Scientific Principles of Hangul', ko: '한글의 과학적 창제 원리', jp: 'ハングルの科学的創製原理', cn: '韩文科学创制原理', es: 'Principios Científicos', id: 'Prinsip Ilmiah Hangul', vn: 'Nguyên lý khoa học' })}
                </Link>
              </li>
              <li>
                <Link href="/guide/hangul-stroke-order-guide" className="hover:text-seal transition-colors line-clamp-1">
                  {getLoc({ en: 'Hangul Stroke Order Rules', ko: '한글 정석 획순 및 필순 규칙', jp: 'ハングルの正しい筆順', cn: '韩文正确书写笔顺', es: 'Reglas de Orden de Trazos', id: 'Aturan Urutan Guratan', vn: 'Quy tắc nét bút chuẩn' })}
                </Link>
              </li>
              <li>
                <Link href="/guide/korean-name-transliteration-rules" className="hover:text-seal transition-colors line-clamp-1">
                  {getLoc({ en: 'Korean Name Transliteration Rules', ko: '외국인 이름 한글 표기법 규칙', jp: '外国語名のハングル表記規則', cn: '外国姓名韩文音译原则', es: 'Reglas de Transcripción', id: 'Aturan Transliterasi Nama', vn: 'Quy tắc phiên âm tên' })}
                </Link>
              </li>
              <li>
                <Link href="/guide/benefits-of-handwriting-korean" className="hover:text-seal transition-colors line-clamp-1">
                  {getLoc({ en: 'Handwriting & Cognitive Neuroscience', ko: '손글씨 필기와 인지 뇌과학 연구', jp: '手書きと認知科学研究', cn: '手写笔迹与认知脑科学', es: 'Neurociencia de la Escritura', id: 'Ilmu Kognitif Tulisan Tangan', vn: 'Khoa học nhận thức chữ viết' })}
                </Link>
              </li>
              <li>
                <Link href="/guide" className="text-blue-700 font-bold hover:underline inline-flex items-center gap-1 mt-1">
                  <span>{getLoc({ en: 'View All 12 Guides', ko: '12개 전체 가이드 보기', jp: '全ガイド一覧', cn: '浏览全部专栏', es: 'Ver todas las guías', id: 'Lihat Semua Panduan', vn: 'Xem tất cả bài viết' })}</span>
                  <ExternalLink size={10} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Institutional & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-muk uppercase tracking-wider">
              {getLoc({
                en: 'About & Transparency',
                ko: '기관 소개 및 정책',
                jp: '運営情報と規約',
                cn: '机构介绍与政策条款',
                es: 'Información y Políticas',
                id: 'Tentang & Kebijakan',
                vn: 'Giới thiệu & Điều khoản'
              })}
            </h4>
            <ul className="space-y-2 text-xs text-muk/70">
              <li>
                <Link href="/about" className="hover:text-seal transition-colors">
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-seal transition-colors">
                  {t('privacy')}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-seal transition-colors">
                  {t('terms')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-seal transition-colors">
                  {t('contact')}
                </Link>
              </li>
            </ul>
            <div className="pt-2 text-[11px] text-muk/50">
              <span className="block font-medium">Write Hangul Education Initiative</span>
              <span className="block">Seoul, Republic of Korea</span>
              <span className="block text-seal mt-1">contact@writehangul.com</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-muk/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muk/50 text-center sm:text-left">
          <div>
            &copy; {new Date().getFullYear()} Write Hangul. {t('rights')}
          </div>
          <div>
            {getLoc({
              en: 'Free non-commercial educational resource for global learners.',
              ko: '전 세계 한국어 학습자를 위한 비영리 교육 지원 리소스입니다.',
              jp: '世界中の韓国語学習者のための非営利教育リソースです。',
              cn: '为全球韩语学习者提供的公益非商业教育资源。',
              es: 'Recurso educativo gratuito y no comercial para estudiantes de todo el mundo.',
              id: 'Sumber edukasi gratis dan non-komersial untuk pembelajar global.',
              vn: 'Tài nguyên giáo dục phi thương mại miễn phí dành cho người học toàn cầu.'
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
