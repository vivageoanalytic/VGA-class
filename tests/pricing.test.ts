import { describe, expect, it } from "vitest";
import {
  getSingleSessionPrice,
  getRoutinePrice,
  getPracticePrice,
  getNonITSPrice,
  roundTo5000HalfUp,
} from "../src/utils/pricing";
import type { CourseId, Duration, StudyMode } from "../src/content/pricing";

const columns: [StudyMode, Duration][] = [
  ["offline", 90],
  ["offline", 120],
  ["online", 90],
  ["online", 120],
];

// Harga acuan per mahasiswa dalam rupiah, mengikuti urutan kolom di atas.
// Baris ke-n untuk n peserta. null berarti sesi tidak tersedia.
const sessions = [
  {
    course: "kalkulus-1",
    name: "Satuan",
    rows: [
      [75000, 100000, 65000, 85000],
      [60000, 80000, 50000, 70000],
      [55000, 75000, 50000, 65000],
      [50000, 65000, 40000, 55000],
      [40000, 55000, 35000, 45000],
      [40000, 50000, 35000, 45000],
      [null, null, 25000, 35000],
    ],
  },
  {
    course: "kalkulus-1",
    name: "Rutin",
    rows: [
      [540000, 720000, 470000, 610000],
      [430000, 575000, 360000, 505000],
      [395000, 540000, 360000, 470000],
      [360000, 470000, 290000, 395000],
      [290000, 395000, 250000, 325000],
      [null, null, 250000, 325000],
      [null, null, 180000, 250000],
    ],
  },
  {
    course: "kalkulus-2",
    name: "Satuan",
    rows: [
      [90000, 120000, 75000, 100000],
      [70000, 95000, 60000, 80000],
      [70000, 90000, 55000, 75000],
      [60000, 80000, 50000, 65000],
      [50000, 65000, 40000, 55000],
      [45000, 60000, 40000, 50000],
      [null, null, 30000, 40000],
    ],
  },
  {
    course: "kalkulus-2",
    name: "Rutin",
    rows: [
      [650000, 865000, 540000, 720000],
      [505000, 685000, 430000, 575000],
      [505000, 650000, 395000, 540000],
      [430000, 575000, 360000, 470000],
      [360000, 470000, 290000, 395000],
      [null, null, 290000, 360000],
      [null, null, 215000, 290000],
    ],
  },
] as const;

// Harga paket latihan untuk Kalkulus 1 dan 2, berurutan.
const practice = [
  [400000, 480000],
  [320000, 385000],
  [300000, 360000],
  [260000, 310000],
  [220000, 265000],
] as const;

describe("Tabel harga acuan (122 sel termasuk sesi yang tidak tersedia)", () => {
  for (const { course, name, rows } of sessions) {
    const engine = name === "Satuan" ? getSingleSessionPrice : getRoutinePrice;
    it(`${course} ${name} memiliki tujuh baris acuan`, () =>
      expect(rows).toHaveLength(7));
    rows.forEach((cells, index) => {
      columns.forEach(([mode, duration], column) => {
        it(`${course}, ${name}, ${index + 1} orang, ${mode}, ${duration} menit`, () => {
          expect(engine(course, mode, duration, index + 1)).toBe(cells[column]);
        });
      });
    });
  }
  it("Latihan memiliki lima baris acuan", () =>
    expect(practice).toHaveLength(5));
  practice.forEach((cells, index) => {
    (["kalkulus-1", "kalkulus-2"] as CourseId[]).forEach((course, column) => {
      it(`Latihan ${course}, ${index + 1} orang`, () =>
        expect(getPracticePrice(course, index + 1)).toBe(cells[column]));
    });
  });
});

describe("Pembulatan dan kombinasi invalid", () => {
  it("Non-ITS Rp75.000 menjadi Rp85.000", () =>
    expect(getNonITSPrice(75_000)).toBe(85_000));
  it("Titik tengah selalu half-up termasuk rasio pecahan", () => {
    expect(roundTo5000HalfUp(82_500)).toBe(85_000);
    expect(roundTo5000HalfUp(164_999, 2)).toBe(80_000);
    expect(roundTo5000HalfUp(165_000, 2)).toBe(85_000);
  });
  it("Menolak parameter jumlah dan durasi yang tidak didukung", () => {
    for (const count of [0, -1, 1.5, 8, NaN, Infinity]) {
      expect(
        getSingleSessionPrice("kalkulus-1", "online", 120, count),
      ).toBeNull();
      expect(getRoutinePrice("kalkulus-2", "offline", 90, count)).toBeNull();
      expect(getPracticePrice("kalkulus-1", count)).toBeNull();
    }
    expect(getPracticePrice("kalkulus-1", 6)).toBeNull();
    expect(
      getSingleSessionPrice("kalkulus-1", "offline", 60 as Duration, 1),
    ).toBeNull();
  });
  it("Tidak menerima rasio harga invalid", () => {
    expect(() => roundTo5000HalfUp(-1)).toThrow();
    expect(() => roundTo5000HalfUp(100, 0)).toThrow();
  });
});
