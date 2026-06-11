const BASE = "http://4.224.186.213/evaluation-service";

let _token = null;
let _tokenAt = null;
const TTL = 10 * 60 * 1000;

export async function getToken() {
  if (_token && _tokenAt && Date.now() - _tokenAt < TTL) return _token;

  const res = await fetch(`${BASE}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email:        process.env.REACT_APP_EMAIL,
      name:         process.env.REACT_APP_NAME,
      rollNo:       process.env.REACT_APP_ROLL_NO,
      accessCode:   process.env.REACT_APP_ACCESS_CODE,
      clientID:     process.env.REACT_APP_CLIENT_ID,
      clientSecret: process.env.REACT_APP_CLIENT_SECRET,
    }),
  });

  if (!res.ok) throw new Error(`Auth failed: ${await res.text()}`);

  const data = await res.json();
  _token = data.token || data.accessToken || data.access_token;
  _tokenAt = Date.now();
  return _token;
}

export async function fetchNotifications({ page = 1, limit = 20, notification_type = "" } = {}) {
  const token = await getToken();

  const params = new URLSearchParams({ page, limit });
  if (notification_type) params.set("notification_type", notification_type);

  const res = await fetch(`${BASE}/notifications?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error(`Fetch failed: ${await res.text()}`);

  const data = await res.json();
  return Array.isArray(data.notifications) ? data.notifications : data;
}
