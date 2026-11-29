export interface CloudinaryLoaderParams {
  src: string;
  width: number;
  quality?: number;
}

const CLOUDINARY_BASE_RE = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.*)$/i;

export default function cloudinaryLoader({ src, width, quality }: CloudinaryLoaderParams): string {
  if (!src || !src.startsWith('https://res.cloudinary.com/')) {
    return src;
  }

  const match = src.match(CLOUDINARY_BASE_RE);
  if (!match) {
    return src;
  }

  const [, base, rest] = match;

  const segments = rest.split('/').filter(Boolean);
  const allParams = segments.flatMap((s) => s.split(','));

  const hasF = allParams.some((p) => p.startsWith('f_'));
  const hasQ = allParams.some((p) => p.startsWith('q_'));
  const hasW = allParams.some((p) => p.startsWith('w_'));

  const newParams: string[] = [];
  if (!hasF) newParams.push('f_auto');
  const q = quality !== undefined ? quality : 'auto';
  if (!hasQ) newParams.push(`q_${q}`);
  if (!hasW) {
    newParams.push(`w_${width}`, 'c_limit');
  }

  if (newParams.length === 0) {
    return src;
  }

  const newSegment = newParams.join(',');
  return `${base}${newSegment}/${segments.join('/')}`;
}
