import { AFFILIATE } from 'astrowind:config';

/**
 * Builds Booking.com affiliate links. `aid` and `label` come from
 * `affiliate.booking` in src/config.yaml and are added to every link.
 */

export type BookingLink =
  /** Search results for a city, region or country. */
  | { type: 'sihtkoht'; koht: string; url?: string }
  /** One property: paste its address from the browser. */
  | { type: 'hotell'; url: string }
  /** Flights: the front page, or a flight search pasted from the browser. */
  | { type: 'lennud'; url?: string };

const FLIGHTS_URL = 'https://www.booking.com/flights/index.et.html';

// Someone else's affiliate ID or session data that pasted addresses often carry.
const TRACKING_PARAMS = ['aid', 'label', 'sid', 'srpvid', 'srepoch', 'ucfs', 'adplat', 'gclid', 'fbclid'];

const parseBookingUrl = (value: string): URL => {
  let url: URL | undefined;
  try {
    url = new URL(value);
  } catch {
    // Reported below.
  }
  if (url?.protocol !== 'https:' || !/(^|\.)booking\.com$/.test(url.hostname)) {
    throw new Error(`BookingBox: "url" must be a full https://…booking.com address, got "${value}".`);
  }
  return url;
};

export const getBookingUrl = (link: BookingLink): string => {
  let url: URL;

  if (link.url) {
    url = parseBookingUrl(link.url);
  } else if (link.type === 'sihtkoht' && link.koht) {
    url = new URL('https://www.booking.com/searchresults.et.html');
    url.searchParams.set('ss', link.koht);
  } else if (link.type === 'lennud') {
    url = new URL(FLIGHTS_URL);
  } else {
    throw new Error(`BookingBox: type "${link.type}" needs ${link.type === 'hotell' ? '"url"' : '"koht" or "url"'}.`);
  }

  TRACKING_PARAMS.forEach((param) => url.searchParams.delete(param));

  const { aid, label } = AFFILIATE.booking;
  // The placeholder in config.yaml is not a number, so it never reaches a link.
  if (/^\d+$/.test(String(aid ?? ''))) url.searchParams.set('aid', String(aid));
  if (label) url.searchParams.set('label', label);

  return url.toString();
};
