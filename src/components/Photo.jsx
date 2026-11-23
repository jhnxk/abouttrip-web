// public/ 폴더의 이미지 경로를 배포 주소(/abouttrip-web/)에 맞게 바꿔준다
export const asset = (path) => (/^(https?:)?\/\//.test(path) ? path : import.meta.env.BASE_URL + path.replace(/^\//, ''));

// 사진 자리. src 가 있으면 실제 사진을, 없으면 색 블록을 보여준다.
export default function Photo({ tone, label, height, width, src, alt = '', className = '', children }) {
  // thumb(정사각 썸네일)은 너비를 따로 주지 않으면 높이와 같게 맞춘다
  const w = width ?? (className.includes('thumb') && height <= 80 ? height : undefined);
  return (
    <div className={'photo ' + className} style={{ background: tone, height, width: w, overflow: 'hidden' }}>
      {src && <img className="photo__img" src={asset(src)} alt={alt} loading="lazy" />}
      {label && <span className="photo__label">{label}</span>}
      {children}
    </div>
  );
}

export function Avatar({ initial, tone, size = 40 }) {
  return (
    <span className="avatar" style={{ background: tone, width: size, height: size, flexBasis: size, fontSize: size * 0.4 }}>
      {initial}
    </span>
  );
}
