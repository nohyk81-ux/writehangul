export function getLocalizedAlternates(locale: string, pathname: string = '') {
  const cleanPath = pathname === '' || pathname.startsWith('/') ? pathname : `/${pathname}`;
  return {
    canonical: `/${locale}${cleanPath}`,
    languages: {
      'en': `/en${cleanPath}`,
      'ja': `/jp${cleanPath}`,
      'zh-Hans': `/cn${cleanPath}`,
      'es': `/es${cleanPath}`,
      'id': `/id${cleanPath}`,
      'vi': `/vn${cleanPath}`,
      'x-default': `/en${cleanPath}`,
    },
  };
}
