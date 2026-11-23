import { useEffect, useRef, useState } from 'react';
import { CATEGORY } from '../data.js';
import { MAP_ID, hasGoogleKey, loadGoogleMaps, onGoogleAuthFailure } from '../lib/googleMaps.js';

const TEAL = '#0B6E6E';

// 마커 모양을 HTML로 만든다 (기존 디자인의 번호 핀 · 이름 라벨 · 카테고리 핀과 같은 모양)
function markerElement(place, index, { mode, labels, colorByCategory }) {
  const color = colorByCategory || mode === 'pins' ? CATEGORY[place.cat]?.color || TEAL : TEAL;
  const el = document.createElement('div');

  if (mode === 'pins') {
    el.className = 'gmk gmk--place';
    el.style.borderColor = color;
    const dot = document.createElement('span');
    dot.className = 'gmk__dot';
    dot.style.background = color;
    dot.textContent = CATEGORY[place.cat]?.short || '';
    el.append(dot, document.createTextNode(place.name));
    return el;
  }

  const num = document.createElement('span');
  num.className = 'gmk__num';
  num.style.background = color;
  num.textContent = String(index + 1);
  if (labels) {
    el.className = 'gmk gmk--label';
    el.append(num, document.createTextNode(place.name));
  } else {
    el.className = 'gmk gmk--pin';
    el.append(num);
  }
  return el;
}

/**
 * 구글 지도 컴포넌트
 * - mode="route": 번호 핀 + 방문 순서 점선 (루트 상세, 내 여행, 홈)
 * - mode="pins": 카테고리 핀, 누르면 onSelect(id) (지도 화면)
 * - 키가 없거나 불러오기에 실패하면 fallback(기존 그림 지도)을 보여준다
 */
export default function GoogleMap({
  places, mode = 'route', labels = false, colorByCategory = false,
  selectedId, onSelect, height, className = '', fallback = null, children,
}) {
  const boxRef = useRef(null);
  const mapRef = useRef(null);
  const drawn = useRef({ markers: new Map(), line: null, fitKey: '' });
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const [status, setStatus] = useState(hasGoogleKey ? 'loading' : 'off');

  // 1) 스크립트를 불러오고 지도를 만든다
  useEffect(() => {
    if (!hasGoogleKey) return undefined;
    let alive = true;
    const off = onGoogleAuthFailure(() => alive && setStatus('failed'));
    loadGoogleMaps()
      .then(async (maps) => {
        const { Map } = await maps.importLibrary('maps');
        await maps.importLibrary('marker');
        if (!alive || !boxRef.current) return;
        mapRef.current = new Map(boxRef.current, {
          center: { lat: 36.4, lng: 127.9 }, zoom: 7, mapId: MAP_ID,
          disableDefaultUI: true, zoomControl: true, clickableIcons: false,
          gestureHandling: 'cooperative',
        });
        setStatus('ready');
      })
      .catch(() => alive && setStatus('failed'));
    return () => { alive = false; off(); };
  }, []);

  // 2) 장소가 바뀌면 마커와 점선을 다시 그린다
  useEffect(() => {
    if (status !== 'ready') return;
    const g = window.google.maps;
    const map = mapRef.current;
    const st = drawn.current;
    st.markers.forEach((m) => { m.map = null; });
    st.markers.clear();
    if (st.line) { st.line.setMap(null); st.line = null; }

    const pts = places.filter((p) => typeof p.lat === 'number' && typeof p.lng === 'number');
    pts.forEach((p, i) => {
      const marker = new g.marker.AdvancedMarkerElement({
        map, position: { lat: p.lat, lng: p.lng }, title: p.name,
        content: markerElement(p, i, { mode, labels, colorByCategory }),
        gmpClickable: mode === 'pins',
      });
      if (mode === 'pins') marker.addListener('click', () => onSelectRef.current?.(p.id));
      st.markers.set(p.id, marker);
    });

    if (mode === 'route' && pts.length > 1) {
      st.line = new g.Polyline({
        map, path: pts.map((p) => ({ lat: p.lat, lng: p.lng })), strokeOpacity: 0,
        icons: [{ icon: { path: 'M 0,-1 0,1', strokeOpacity: 1, strokeColor: TEAL, strokeWeight: 3, scale: 3 }, offset: '0', repeat: '14px' }],
      });
    }

    // 장소 구성이 바뀌었을 때만 화면을 맞춘다 (순서만 바뀌면 그대로)
    const fitKey = pts.map((p) => p.id).sort().join('|');
    if (fitKey !== st.fitKey && pts.length) {
      st.fitKey = fitKey;
      if (pts.length === 1) {
        map.setCenter({ lat: pts[0].lat, lng: pts[0].lng });
        map.setZoom(15);
      } else {
        const bounds = new g.LatLngBounds();
        pts.forEach((p) => bounds.extend({ lat: p.lat, lng: p.lng }));
        map.fitBounds(bounds, 64);
      }
    }
  }, [status, places, mode, labels, colorByCategory]);

  // 3) 선택한 장소 강조 + 지도 가운데로
  useEffect(() => {
    if (status !== 'ready') return;
    drawn.current.markers.forEach((m, id) => {
      const on = id === selectedId;
      m.content.classList.toggle('is-on', on);
      m.zIndex = on ? 10 : 1;
      if (on) mapRef.current.panTo(m.position);
    });
  }, [status, selectedId, places]);

  if (status === 'off' || status === 'failed') return fallback;

  return (
    <div className={'gmap ' + className} style={{ height }}>
      <div ref={boxRef} className="gmap__canvas" />
      {status === 'loading' && <div className="gmap__loading">지도를 불러오는 중…</div>}
      {children}
    </div>
  );
}
