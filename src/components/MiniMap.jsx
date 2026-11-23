import { CATEGORY } from '../data.js';
import GoogleMap from './GoogleMap.jsx';

// 루트 지도. 구글 지도 키가 있으면 실제 구글 지도에 번호 핀과 동선을 그리고,
// 키가 없거나 불러오지 못하면 기존 그림 지도(DrawnMap)를 보여준다.
export default function MiniMap({ places, height = 260, labels = false, colorByCategory = false, children }) {
  return (
    <GoogleMap
      places={places} mode="route" labels={labels} colorByCategory={colorByCategory} height={height}
      fallback={<DrawnMap places={places} height={height} labels={labels} colorByCategory={colorByCategory}>{children}</DrawnMap>}
    >
      {children}
    </GoogleMap>
  );
}

// 그림 지도. places 의 x, y(0~100%) 위치에 번호 핀을 찍고 순서대로 점선을 잇는다.
export function DrawnMap({ places, height = 260, labels = false, colorByCategory = false, children }) {
  const points = places.map((p) => `${p.x},${p.y}`).join(' ');
  return (
    <div className="map" style={{ height }}>
      <div className="map__bg" aria-hidden="true">
        <div className="map__sea" />
        <div className="map__road" style={{ top: '38%', transform: 'rotate(-7deg)' }} />
        <div className="map__road map__road--thin" style={{ top: '18%', transform: 'rotate(4deg)' }} />
        <div className="map__road map__road--v" style={{ left: '30%', transform: 'rotate(12deg)' }} />
      </div>
      <svg className="map__route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polyline points={points} fill="none" stroke="#0B6E6E" strokeWidth="3" strokeDasharray="7 5"
          strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {places.map((p, i) => {
        const color = colorByCategory ? CATEGORY[p.cat]?.color || '#0B6E6E' : '#0B6E6E';
        return labels ? (
          <span key={p.id + i} className="map__label" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <span className="map__num" style={{ background: color }}>{i + 1}</span>{p.name}
          </span>
        ) : (
          <span key={p.id + i} className="map__pin" style={{ left: `${p.x}%`, top: `${p.y}%`, background: color }}>{i + 1}</span>
        );
      })}
      {children}
    </div>
  );
}
