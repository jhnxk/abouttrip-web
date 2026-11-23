// 구글 지도 JavaScript API를 한 번만 불러오는 도우미.
// API 키는 코드에 직접 쓰지 않고 .env.local 의 VITE_GOOGLE_MAPS_API_KEY 에서 읽어요.
// 키가 없거나 잘못됐으면 각 화면이 기존 그림 지도로 대신 보여줍니다.

const KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

// 고급 마커(AdvancedMarkerElement)를 쓰려면 Map ID가 필요해요.
// 'DEMO_MAP_ID'는 구글이 테스트용으로 제공하는 값이고, 정식 서비스에서는 Cloud Console에서 만든 Map ID를 넣으면 돼요.
export const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID';
export const hasGoogleKey = Boolean(KEY);

let loading = null;
let authFailed = false;
const failListeners = new Set();

// 키가 잘못됐거나 도메인 제한에 걸리면 구글이 이 전역 함수를 호출해요.
if (typeof window !== 'undefined') {
  window.gm_authFailure = () => {
    authFailed = true;
    failListeners.forEach((fn) => fn());
  };
}

export function onGoogleAuthFailure(fn) {
  if (authFailed) fn();
  failListeners.add(fn);
  return () => failListeners.delete(fn);
}

export function loadGoogleMaps() {
  if (!KEY) return Promise.reject(new Error('no-key'));
  if (authFailed) return Promise.reject(new Error('auth-failed'));
  if (loading) return loading;

  loading = new Promise((resolve, reject) => {
    if (window.google?.maps?.importLibrary) {
      resolve(window.google.maps);
      return;
    }
    window.__abouttripMapsReady = () => resolve(window.google.maps);
    const s = document.createElement('script');
    const params = new URLSearchParams({
      key: KEY, v: 'weekly', language: 'ko', region: 'KR',
      libraries: 'marker', loading: 'async', callback: '__abouttripMapsReady',
    });
    s.src = `https://maps.googleapis.com/maps/api/js?${params}`;
    s.async = true;
    s.onerror = () => { loading = null; reject(new Error('load-failed')); };
    document.head.appendChild(s);
  });
  return loading;
}
