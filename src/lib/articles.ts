/**
 * Articles at /writing/<slug>/. The code samples are shortened from the public repositories,
 * so keep them in step with the code. In text, `backticks` make code and [text](url) makes a link.
 */
export type Block = string | { list: string[] } | { code: string };

export type Article = {
  slug: string;
  /** the <title>; the site name is added after it */
  title: string;
  description: string;
  h1: string[];
  intro: string;
  sections: { heading: string; blocks: Block[] }[];
  tags: string[];
  /** slug of the project page this article is about (see caseStudies.ts) */
  project: string;
  repo: string;
  published: string;
  updated: string;
};

export const articles: Article[] = [
  {
    slug: 'nasa-imerg-daily-rainfall-python',
    title: 'NASA IMERG Daily Rainfall in Python',
    description:
      'Turn half-hourly NASA GPM IMERG files into daily, 3-day and 7-day rainfall with earthaccess, xarray and pandas, plus the mistakes to avoid.',
    h1: ['NASA IMERG files to', 'daily rainfall in Python.'],
    intro:
      'NASA’s IMERG product measures rain every 30 minutes on a grid of about 10 km, almost everywhere on Earth, for free. Most projects need something simpler: one row per place per day. This is how we got there for FloodSight, going from 17,663 half-hourly files to a table of 36,064 rows, and what went wrong on the way.',
    sections: [
      {
        heading: 'Download, clip, delete',
        blocks: [
          'You need a free NASA Earthdata account. The `earthaccess` library handles the login and the search. The half-hourly product is called `GPM_3IMERGHH`.',
          {
            code: `import earthaccess

earthaccess.login()
granules = earthaccess.search_data(
    short_name="GPM_3IMERGHH",
    version="07",
    temporal=("2022-07-01", "2022-09-30"),
    bounding_box=(66.5, 23.5, 71.5, 28.5),  # west, south, east, north
)`,
          },
          'Each file covers the whole planet, even when you search with a bounding box. Three months is about 4,400 files. Download one, cut out your area, save the small piece and delete the original before you fetch the next, or your disk fills up.',
          {
            code: `import rioxarray  # adds the .rio tools
import xarray as xr

with xr.open_dataset(raw_path, group="Grid", engine="h5netcdf") as ds:
    rain = ds["precipitation"].copy()
    rain.attrs.pop("grid_mapping", None)
    rain.encoding.pop("grid_mapping", None)

    rain = rain.rio.set_spatial_dims(x_dim="lon", y_dim="lat")
    rain = rain.rio.write_crs("EPSG:4326")
    clipped = rain.rio.clip(area.geometry, area.crs, drop=True)`,
          },
          'Two details are easy to miss. The data sits in a group called `Grid`, so opening the file without `group="Grid"` looks empty. And the leftover `grid_mapping` attribute clashes when you save the clipped file, which is why both `pop` lines are there.',
        ],
      },
      {
        heading: 'The array is longitude first',
        blocks: [
          'IMERG stores rain as time, longitude, latitude. Most people expect latitude first. If you index it the wrong way round you usually get no error, just rain from another place.',
          {
            code: `rain = ds["precipitation"].values[0]  # shape: (lon, lat)
value = rain[lon_index, lat_index]    # not [lat_index, lon_index]`,
          },
          'Using names instead of positions avoids the problem: `ds["precipitation"].sel(lat=24.95, lon=67.05, method="nearest")`.',
        ],
      },
      {
        heading: 'From mm per hour to mm',
        blocks: [
          'The values are rates in millimetres per hour, but each one covers half an hour. To get the rain that fell in a day, add up the 48 values and multiply by 0.5. Skip that step and every total is double what it should be.',
          {
            code: `peak_mmhr = values.max()          # heaviest half hour, still a rate
daily_total_mm = values.sum() * 0.5  # mm/h × 0.5 h = mm`,
          },
        ],
      },
      {
        heading: 'Your day may not be NASA’s day',
        blocks: [
          'The times in the file names are UTC. Pakistan is five hours ahead, so a day grouped by file name runs from 5 am to 5 am in Karachi. That is fine if everything you join to it uses the same day. If you compare it with local records, such as a rain gauge or a news report, shift the times first.',
        ],
      },
      {
        heading: '3-day and 7-day totals',
        blocks: [
          'Wet ground floods faster, so rain from the days before matters. A rolling sum per grid cell captures that.',
          {
            code: `df = df.sort_values(["lat", "lon", "date"])
by_cell = df.groupby(["year", "lat", "lon"])["daily_total_mm"]

df["rolling_3day_mm"] = by_cell.transform(lambda s: s.rolling(3, min_periods=1).sum())
df["rolling_7day_mm"] = by_cell.transform(lambda s: s.rolling(7, min_periods=1).sum())`,
          },
          'Group by year if your data covers one season a year. Otherwise the first days of July add rain from the previous September.',
          'There is a gap in our own table here. It starts on 1 July, so the first six days have a “7-day” total with fewer than seven days in it. Downloading one extra week before the season starts would fix it.',
        ],
      },
      {
        heading: 'A default value that looked like data',
        blocks: [
          'We also stored the hour when each day’s rain peaked. The most common answer by far was 5 am.',
          'The cause was dry days. When every value is zero, the “maximum” is simply the first one, and the first file of a UTC day is 5 am in Pakistan. That had happened in 22,094 of the 36,064 rows. We marked dry days as −1 instead. After the fix the peaks were spread over the whole day and did not separate heavy-rain days from the rest, so we dropped the feature.',
          'It is worth plotting every feature before training on it. A model would have taken that number without complaint.',
        ],
      },
      {
        heading: 'What IMERG can’t tell you',
        blocks: [
          {
            list: [
              'A cell is about 10 km wide, so it cannot say which street or neighbourhood got the rain',
              'It tends to underestimate short, intense bursts, so do not compare its peaks directly with a rain gauge',
              'It measures rain, not flooding. Drains, rivers and slope decide the rest',
            ],
          },
        ],
      },
    ],
    tags: ['Python', 'NASA IMERG', 'xarray', 'rioxarray', 'earthaccess', 'pandas'],
    project: 'floodsight',
    repo: 'https://github.com/Muneeb759/FloodSight',
    published: '2026-12-23',
    updated: '2026-12-23',
  },
  {
    slug: 'python-etl-sql-server-apscheduler',
    title: 'Python ETL to SQL Server with APScheduler',
    description:
      'Load API data into SQL Server on a schedule with APScheduler and SQLAlchemy: rate limits, fast bulk inserts, and duplicates that slip past a unique index.',
    h1: ['Python to SQL Server,', 'every five minutes.'],
    intro:
      'You do not always need Airflow. For one machine and a handful of API calls, a Python script with APScheduler is enough. This is the setup behind my crypto analytics project, including one duplicate check that does less than it seems to.',
    sections: [
      {
        heading: 'One failure should not stop the rest',
        blocks: [
          'The pipeline reads four sources: coin prices, market totals, trending coins and a sentiment index. They do not depend on each other, so each one runs inside its own `try`. If one API is down, the other three still load.',
          {
            code: `def run_step(name, fn):
    try:
        fn()
    except Exception:
        log.exception(f"step {name} failed")


def run_etl():
    run_step("markets", load_markets)
    run_step("global", load_global_metrics)
    run_step("trending", load_trending)
    run_step("fear_greed", load_fear_greed)`,
          },
        ],
      },
      {
        heading: 'Two scheduler settings that matter',
        blocks: [
          {
            code: `from apscheduler.schedulers.blocking import BlockingScheduler

run_etl()  # once at the start, so you do not wait for the first interval

scheduler = BlockingScheduler(timezone="UTC")
scheduler.add_job(
    run_etl, "interval", minutes=5,
    id="crypto_etl", max_instances=1, coalesce=True,
)
scheduler.start()`,
          },
          '`max_instances=1` stops a second run from starting while a slow one is still going. `coalesce=True` helps after a pause, for example when a laptop sleeps: several missed runs become one instead of all firing together. In APScheduler 3 a run that is more than one second late is skipped by default, so raise `misfire_grace_time` if a late run is better than none.',
        ],
      },
      {
        heading: 'When the API says “too many requests”',
        blocks: [
          'Free APIs answer with status 429 when you call too often. Trying again straight away makes it worse, so each wait is longer than the last: 2 seconds, then 4, then 8.',
          {
            code: `def get_json(url, params=None, retries=4, backoff=2.0):
    last_error = None
    for attempt in range(1, retries + 1):
        try:
            r = requests.get(url, params=params, timeout=15)
            r.raise_for_status()  # a 429 raises here too
            return r.json()
        except requests.RequestException as e:
            last_error = e
            if attempt < retries:
                time.sleep(backoff ** attempt)
    raise RuntimeError(f"{url} failed after {retries} tries: {last_error}")`,
          },
          'Always set `timeout`. Without it, `requests` can wait forever, and with `max_instances=1` one stuck call blocks every run after it. If the API sends a `Retry-After` header, use that number instead of your own.',
        ],
      },
      {
        heading: 'Fast inserts with SQLAlchemy',
        blocks: [
          'By default, pyodbc sends rows to SQL Server one at a time. `fast_executemany=True` sends them in batches. It is one argument, and it makes the most difference when you load many rows.',
          {
            code: `engine = create_engine(url, fast_executemany=True, pool_pre_ping=True)

with engine.begin() as conn:       # commits at the end, rolls back on error
    conn.execute(INSERT_MARKETS, rows)  # rows is a list of dicts`,
          },
          '`engine.begin()` puts the whole batch in one transaction, so a failed load never leaves half a snapshot behind. `pool_pre_ping` checks a connection before using it, which helps when the database restarted between two runs.',
        ],
      },
      {
        heading: 'A unique index that misses duplicates',
        blocks: [
          'SQL Server can skip duplicate rows for you. With `IGNORE_DUP_KEY = ON`, a repeated key gives a warning instead of an error, and the other rows still go in.',
          {
            code: `CREATE UNIQUE INDEX uq_crypto_coin_extracted
    ON crypto_market (coin_id, extracted_at)
    WITH (IGNORE_DUP_KEY = ON);`,
          },
          'This protects you when the same batch is sent twice. It does not protect you when the job runs twice. `extracted_at` is the time of the run, down to a fraction of a second, so two runs ten seconds apart have different keys and both are saved.',
          'If you want one row per coin per five minutes, round the time down to the slot before you save it:',
          {
            code: `now = datetime.now(timezone.utc).replace(tzinfo=None)
slot = now.replace(minute=now.minute - now.minute % 5, second=0, microsecond=0)`,
          },
          'Now a second run in the same slot has the same key, and the index does what its name promises. Keep the real run time in another column if you need it.',
        ],
      },
      {
        heading: 'Reading the latest row per coin',
        blocks: [
          'The table keeps every snapshot, so the dashboard needs the newest one for each coin. `ROW_NUMBER` does it in one query:',
          {
            code: `WITH latest AS (
    SELECT *, ROW_NUMBER() OVER (
        PARTITION BY coin_id ORDER BY extracted_at DESC) AS rn
    FROM crypto_market
)
SELECT TOP (10) name, current_price, price_change_24h
FROM latest
WHERE rn = 1
ORDER BY market_cap DESC;`,
          },
        ],
      },
      {
        heading: 'When to use something bigger',
        blocks: [
          'APScheduler lives inside one Python process. If the process dies, the schedule dies with it, so run it as a service or in a container that restarts. Move to a tool like Airflow when you need several machines, steps that depend on each other, or a history of runs that other people can look at.',
        ],
      },
    ],
    tags: ['Python', 'APScheduler', 'SQL Server', 'SQLAlchemy', 'T-SQL', 'ETL'],
    project: 'real-time-crypto-analytics',
    repo: 'https://github.com/Muneeb759/Real-Time-Crypto-Analytics',
    published: '2026-12-23',
    updated: '2026-12-23',
  },
  {
    slug: 'number-plate-recognition-yolo-easyocr-tesseract',
    title: 'Number Plate OCR: YOLO, EasyOCR, Tesseract',
    description:
      'Read number plates from traffic video in Python with YOLOv8, ByteTrack, EasyOCR and Tesseract: cropping, clean-up, choosing a reading, and the limits.',
    h1: ['Reading number plates', 'from traffic video.'],
    intro:
      'Reading a sharp photo of a number plate is easy. In traffic video the plate is small, tilted and blurred, and OCR on the raw frame returns mostly noise. Most of the work is in the steps around the OCR. These are the ones I used in my traffic monitor, and the parts I would do differently.',
    sections: [
      {
        heading: 'Track the vehicle first',
        blocks: [
          'A plate reading is only useful if you know which vehicle it belongs to. YOLOv8 finds the vehicles, and ByteTrack gives each one an ID that stays the same from frame to frame. Both come with Ultralytics.',
          {
            code: `from ultralytics import YOLO

model = YOLO("yolov8n.pt")
result = model.track(
    frame,
    classes=[2, 3, 5, 7],      # car, motorcycle, bus, truck in COCO
    conf=0.40,
    tracker="bytetrack.yaml",
    persist=True,              # keep IDs between calls
    verbose=False,
)[0]`,
          },
          'Do not forget `persist=True`. Without it every call starts a new tracker and the IDs mean nothing. Also check that `result.boxes.id` is not `None`, because the first frames may have no tracks yet.',
        ],
      },
      {
        heading: 'Look for the plate inside the vehicle',
        blocks: [
          'In a full frame a plate can be a few dozen pixels wide, which is hard for any detector. So the code cuts out the vehicle, enlarges the cut-out towards 400 pixels on its shorter side (at most five times), and looks for the plate there.',
          {
            code: `h, w = crop.shape[:2]
if min(h, w) < 400:
    scale = min(max(400 / h, 400 / w, 1.5), 5.0)
    crop = cv2.resize(crop, None, fx=scale, fy=scale,
                      interpolation=cv2.INTER_CUBIC)`,
          },
          'If nothing turns up, it tries again on the lower 55% of the vehicle, enlarged a little more, because that is where the bumper is. Enlarging does not add detail. It brings the plate closer to the size the detector was trained on.',
        ],
      },
      {
        heading: 'Clean the plate in more than one way',
        blocks: [
          'No single filter works for every plate. One that rescues a dark plate can ruin a bright one. The code makes several versions of each plate and lets OCR try them all:',
          {
            list: [
              'the plate resized to 80 pixels high, otherwise untouched',
              'grey with local contrast boosted (CLAHE)',
              'pure black and white (Otsu’s threshold)',
              'sharpened, for soft or slightly blurred frames',
            ],
          },
          {
            code: `gray = cv2.cvtColor(plate, cv2.COLOR_BGR2GRAY)
clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8)).apply(gray)
_, otsu = cv2.threshold(cv2.GaussianBlur(gray, (3, 3), 0), 0, 255,
                        cv2.THRESH_BINARY + cv2.THRESH_OTSU)`,
          },
        ],
      },
      {
        heading: 'Two OCR engines, one answer',
        blocks: [
          'EasyOCR and Tesseract make different mistakes, so both read every version. For Tesseract, two settings help a lot: `--psm 7` says the image is a single line of text, and a whitelist limits it to the characters a plate can have.',
          {
            code: `config = (
    "--oem 3 --psm 7 "
    "-c tessedit_char_whitelist=ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-"
)
text = pytesseract.image_to_string(otsu, config=config)`,
          },
          'Choosing the winner is the weak part. EasyOCR gives a confidence with each reading, but `image_to_string` does not. My code gives a Tesseract reading a fixed score: 0.75 if it is 4 to 8 characters with a digit in it, and 0.50 if not. The two scores do not mean the same thing, so a wrong Tesseract reading can beat a correct one from EasyOCR. `pytesseract.image_to_data` returns a confidence for each word and is the better choice.',
        ],
      },
      {
        heading: 'Use the plate format to fix letters',
        blocks: [
          'OCR mixes up O and 0, I and 1, S and 5, B and 8. If you know the format, position tells you which one is right. For plates like ABC-123, the first three characters must be letters and the last three must be digits:',
          {
            code: `TO_DIGIT = {"O": "0", "I": "1", "S": "5", "G": "6", "B": "8"}
TO_LETTER = {"0": "O", "1": "I", "2": "Z", "5": "S", "8": "B"}

def fix_plate(text):
    if len(text) != 6 or text.isdigit():
        return text  # another format: leave it alone
    letters = "".join(TO_LETTER.get(c, c) for c in text[:3])
    digits = "".join(TO_DIGIT.get(c, c) for c in text[3:])
    return f"{letters}-{digits}"`,
          },
          'Plate formats differ between countries, and even between provinces, so write this rule for the plates you expect. A wrong rule turns correct readings into wrong ones.',
        ],
      },
      {
        heading: 'Use more than one frame',
        blocks: [
          'A vehicle is on screen for many frames, and in some of them the plate is clear. The code tries up to 15 times per vehicle and keeps the best result, then stops early once it is confident.',
          'There is a catch in my code. The confidence it compares is how sure the detector is that it found a plate, not how sure the OCR is about the text. A sharp box with a bad reading can win. Counting votes is simpler and safer: keep every reading for a vehicle and take the one that appears most often.',
        ],
      },
      {
        heading: 'Limits',
        blocks: [
          {
            list: [
              'I have no accuracy figure to give you. The repository does not include a labelled test set, and without one any percentage would be a guess',
              'Running several filters and OCR engines on every vehicle is slow without a GPU',
              'If the plate is only a few pixels high in the video, no filter brings it back. A better camera angle does more than better code',
              'Number plates are personal data in many places. Only process video you have the right to use',
            ],
          },
        ],
      },
    ],
    tags: ['Python', 'YOLOv8', 'ByteTrack', 'EasyOCR', 'Tesseract', 'OpenCV'],
    project: 'smart-city-traffic-monitor',
    repo: 'https://github.com/Muneeb759/E-Ticket-System-using-YOLO',
    published: '2026-12-23',
    updated: '2026-12-23',
  },
];
