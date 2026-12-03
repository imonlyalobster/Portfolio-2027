#!/usr/bin/env python3
"""Daily Strava sync for the portfolio.

Reads the athlete's activities of the current year from the Strava API and
writes the aggregated numbers to assets/data/strava.json, which the
Projects page renders (KPIs, monthly km chart, time-by-sport chart).

Environment (GitHub Actions secrets):
  STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, STRAVA_REFRESH_TOKEN

Personal bests ("prs") are kept from the existing file: edit them by hand.
The file is rewritten only when the numbers change.

Local test without network:  python3 scripts/strava_sync.py --from-file activities.json
(a JSON list of Strava API activity objects).
"""
import datetime
import json
import os
import sys
import urllib.parse
import urllib.error
import urllib.request

OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'data', 'strava.json')
API = 'https://www.strava.com/api/v3'
GROUP = {
    'Run': 'run', 'VirtualRun': 'run', 'TrailRun': 'trail', 'Swim': 'swim',
    'Ride': 'bike', 'VirtualRide': 'bike', 'GravelRide': 'bike', 'MountainBikeRide': 'bike', 'EBikeRide': 'bike',
}
RUNNING = ('run', 'trail')


def http_json(url, data=None, token=None):
    req = urllib.request.Request(url, data=urllib.parse.urlencode(data).encode() if data else None)
    if token:
        req.add_header('Authorization', 'Bearer ' + token)
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        # Show Strava's reason (never the secrets) to make failures easy to diagnose.
        body = e.read().decode('utf-8', 'replace')[:500]
        sys.exit(f'Strava API error {e.code} on {url.split("?")[0]}: {body}')


def access_token():
    res = http_json('https://www.strava.com/oauth/token', {
        'client_id': os.environ['STRAVA_CLIENT_ID'].strip(),
        'client_secret': os.environ['STRAVA_CLIENT_SECRET'].strip(),
        'grant_type': 'refresh_token',
        'refresh_token': os.environ['STRAVA_REFRESH_TOKEN'].strip(),
    })
    return res['access_token']


def fetch_activities(token, year):
    after = int(datetime.datetime(year, 1, 1).timestamp())
    out, page = [], 1
    while True:
        batch = http_json(f'{API}/athlete/activities?after={after}&per_page=200&page={page}', token=token)
        if not batch:
            return out
        out.extend(batch)
        page += 1


def summarize(activities, year):
    monthly = [0.0] * 12
    hours = {k: 0.0 for k in ('run', 'trail', 'swim', 'bike', 'other')}
    km = runs = elev = 0.0
    for a in activities:
        start = a.get('start_date_local', '')
        if not start.startswith(str(year)):
            continue
        group = GROUP.get(a.get('sport_type') or a.get('type'), 'other')
        hours[group] += (a.get('moving_time') or 0) / 3600
        if group in RUNNING:
            d = (a.get('distance') or 0) / 1000
            km += d
            runs += 1
            elev += a.get('total_elevation_gain') or 0
            monthly[int(start[5:7]) - 1] += d
    return {
        'year': year,
        'ytd': {'km': round(km, 1), 'runs': int(runs), 'hours': round(sum(hours.values()), 1), 'elev': round(elev)},
        'monthly_km': [round(m, 1) for m in monthly],
        'hours_by_sport': {k: round(v, 1) for k, v in hours.items()},
    }


def main():
    year = datetime.date.today().year
    if len(sys.argv) == 3 and sys.argv[1] == '--from-file':
        activities = json.load(open(sys.argv[2]))
    else:
        activities = fetch_activities(access_token(), year)
    stats = summarize(activities, year)
    try:
        current = json.load(open(OUT))
    except (OSError, ValueError):
        current = {}
    unchanged = all(current.get(k) == v for k, v in stats.items())
    if unchanged:
        print('No change.')
        return
    current.update(stats)
    current['updated'] = datetime.date.today().isoformat()
    with open(OUT, 'w') as f:
        json.dump(current, f, indent=2, ensure_ascii=False)
        f.write('\n')
    print('Updated', OUT, json.dumps(stats['ytd']))


if __name__ == '__main__':
    main()
