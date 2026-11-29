import cloudinaryLoader from '../src/lib/cloudinaryLoader';

describe('cloudinaryLoader', () => {
  it('inserts f_auto,q_auto,w_NNN,c_limit on a plain Cloudinary URL', () => {
    const src = 'https://res.cloudinary.com/dbqdpitah/image/upload/v1780392444/iten4_d7kmng.jpg';
    const result = cloudinaryLoader({ src, width: 640 });
    expect(result).toContain('f_auto');
    expect(result).toContain('q_auto');
    expect(result).toContain('w_640');
    expect(result).toContain('c_limit');
    expect(result).toContain('v1780392444/iten4_d7kmng.jpg');
    expect(result).not.toContain('f_auto,f_auto');
    expect(result).not.toContain('q_auto,q_auto');
  });

  it('does not duplicate f_auto or q_auto when already present', () => {
    const src = 'https://res.cloudinary.com/dbqdpitah/image/upload/q_auto/f_auto/v1775563443/carribean_uxnozd.jpg';
    const result = cloudinaryLoader({ src, width: 400 });
    const fCount = (result.match(/f_auto/g) || []).length;
    const qCount = (result.match(/q_auto/g) || []).length;
    expect(fCount).toBe(1);
    expect(qCount).toBe(1);
    expect(result).toContain('w_400');
  });

  it('handles filenames with hyphens and underscores', () => {
    const src = 'https://res.cloudinary.com/dbqdpitah/image/upload/v1771310598/pexels-renato-conti-1385524-2677843_rcoj7q.jpg';
    const result = cloudinaryLoader({ src, width: 800 });
    expect(result).toContain('w_800');
    expect(result).toContain('pexels-renato-conti-1385524-2677843_rcoj7q.jpg');
  });

  it('handles PNG files', () => {
    const src = 'https://res.cloudinary.com/dbqdpitah/image/upload/v1772005636/custom3_djob7r.png';
    const result = cloudinaryLoader({ src, width: 1024 });
    expect(result).toContain('f_auto');
    expect(result).toContain('custom3_djob7r.png');
  });

  it('returns local paths unchanged', () => {
    const src = '/logo.png';
    expect(cloudinaryLoader({ src, width: 160 })).toBe('/logo.png');
  });

  it('returns Unsplash URLs unchanged', () => {
    const src = 'https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80';
    expect(cloudinaryLoader({ src, width: 800 })).toBe(src);
  });

  it('returns Sanity CDN URLs unchanged', () => {
    const src = 'https://cdn.sanity.io/images/abc/production/xyz.jpg';
    expect(cloudinaryLoader({ src, width: 400 })).toBe(src);
  });

  it('returns empty string unchanged', () => {
    expect(cloudinaryLoader({ src: '', width: 400 })).toBe('');
  });

  it('uses custom quality value when provided', () => {
    const src = 'https://res.cloudinary.com/dbqdpitah/image/upload/v1770892041/Vehicle_khehig.jpg';
    const result = cloudinaryLoader({ src, width: 800, quality: 80 });
    expect(result).toContain('q_80');
  });

  it('handles second Cloudinary account (di5ga8z9i)', () => {
    const src = 'https://res.cloudinary.com/di5ga8z9i/image/upload/v1765813225/IMG-20251214-WA0030_nc0mt7.jpg';
    const result = cloudinaryLoader({ src, width: 400 });
    expect(result).toContain('f_auto');
    expect(result).toContain('w_400');
    expect(result).toContain('IMG-20251214-WA0030_nc0mt7.jpg');
  });
});
