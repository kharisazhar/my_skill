import Constants from 'expo-constants';

/*
 * =============================================================================
 *  API_URL — WHERE THE APP FINDS THE BACKEND
 * =============================================================================
 *
 *  The "My Skill" backend (Express) runs on your computer at port 5000.
 *
 *  IMPORTANT — READ THIS IF CONTENT DOESN'T LOAD ON YOUR PHONE:
 *
 *  `http://localhost:5000` only works on:
 *    - the web build (npx expo start --web), and
 *    - an iOS Simulator / Android emulator running ON THIS SAME computer.
 *
 *  On a REAL PHONE (Expo Go), "localhost" means the PHONE itself, not your
 *  computer — so the app can't reach the backend. You MUST use your computer's
 *  LAN IP address instead, for example:
 *
 *        http://192.168.1.10:5000
 *
 *  How to find your computer's LAN IP:
 *    - macOS:   System Settings > Wi-Fi > Details  (or run: ipconfig getifaddr en0)
 *    - Windows: run `ipconfig` and look for "IPv4 Address"
 *    - Linux:   run `hostname -I`
 *
 *  Then either:
 *    (A) edit DEFAULT_API_URL below and replace it with your LAN IP, OR
 *    (B) set "extra.apiUrl" in app.json to your LAN IP (that value wins).
 *
 *  Make sure your phone and computer are on the SAME Wi-Fi network, and that
 *  the backend is started with host 0.0.0.0 (or that your firewall allows
 *  incoming connections on port 5000).
 * =============================================================================
 */

// Change this to your computer's LAN IP for physical devices, e.g. 'http://192.168.1.10:5000'
const DEFAULT_API_URL = 'http://localhost:5000';

// An override set in app.json (expo.extra.apiUrl) takes priority when present.
const extra =
  (Constants.expoConfig && Constants.expoConfig.extra) ||
  (Constants.manifest && Constants.manifest.extra) ||
  {};

export const API_URL = extra.apiUrl || DEFAULT_API_URL;

export default API_URL;
