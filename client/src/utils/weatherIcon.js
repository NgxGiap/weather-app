export default function weatherIcon(code, isDay = 1) {
  if (!code) return '🌡';
  const c = Number(code);
  if (c === 1000) return isDay ? '☀️' : '🌙';
  if (c === 1003) return isDay ? '⛅' : '🌤';
  if ([1006,1009].includes(c)) return '☁️';
  if ([1030,1135,1147].includes(c)) return '🌫';
  if ([1063,1150,1153,1180,1183,1240].includes(c)) return '🌦';
  if ([1186,1189,1192,1195,1243,1246].includes(c)) return '🌧';
  if ([1066,1210,1213,1216,1219,1222,1225,1255,1258].includes(c)) return '🌨';
  if ([1087,1273,1276,1279,1282].includes(c)) return '⛈';
  if ([1114,1117].includes(c)) return '❄️';
  return '🌡';
}