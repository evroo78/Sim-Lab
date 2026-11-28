/* Резервний знімок параметрів Лаб 3 (якщо немає зв'язку з таблицею). Оновлюється експортом із таблиці. */
window.CONFIG_FALLBACK={
 "students": [
  {
   "id": "test",
   "year": "усі",
   "group": "–",
   "name": "Тест Тестович",
   "active": 1,
   "variant": 1
  },
  {
   "id": "s001",
   "year": "2026/27",
   "group": "Група 1",
   "name": "Студент 1",
   "active": 1,
   "variant": 1
  },
  {
   "id": "s002",
   "year": "2026/27",
   "group": "Група 1",
   "name": "Студент 2",
   "active": 1,
   "variant": 2
  },
  {
   "id": "s003",
   "year": "2026/27",
   "group": "Група 1",
   "name": "Студент 3",
   "active": 1,
   "variant": 3
  },
  {
   "id": "s004",
   "year": "2026/27",
   "group": "Група 1",
   "name": "Студент 4",
   "active": 1,
   "variant": 4
  }
 ],
 "settings": {
  "year_start_month": 9,
  "show_test_always": 0
 },
 "variants": [
  {
   "variant": 1,
   "lab_3": "C01"
  },
  {
   "variant": 2,
   "lab_3": "C02"
  },
  {
   "variant": 3,
   "lab_3": "C03"
  },
  {
   "variant": 4,
   "lab_3": "C04"
  },
  {
   "variant": 5,
   "lab_3": "C05"
  },
  {
   "variant": 6,
   "lab_3": "C06"
  },
  {
   "variant": 7,
   "lab_3": "C07"
  },
  {
   "variant": 8,
   "lab_3": "C08"
  },
  {
   "variant": 9,
   "lab_3": "C09"
  },
  {
   "variant": 10,
   "lab_3": "C10"
  },
  {
   "variant": 11,
   "lab_3": "C11"
  },
  {
   "variant": 12,
   "lab_3": "C12"
  },
  {
   "variant": 13,
   "lab_3": "C13"
  },
  {
   "variant": 14,
   "lab_3": "C14"
  },
  {
   "variant": 15,
   "lab_3": "C15"
  },
  {
   "variant": 16,
   "lab_3": "C16"
  },
  {
   "variant": 17,
   "lab_3": "C17"
  },
  {
   "variant": 18,
   "lab_3": "C18"
  },
  {
   "variant": 19,
   "lab_3": "C19"
  },
  {
   "variant": 20,
   "lab_3": "C20"
  },
  {
   "variant": 21,
   "lab_3": "C21"
  },
  {
   "variant": 22,
   "lab_3": "C22"
  },
  {
   "variant": 23,
   "lab_3": "C23"
  },
  {
   "variant": 24,
   "lab_3": "C24"
  },
  {
   "variant": 25,
   "lab_3": "C25"
  },
  {
   "variant": 26,
   "lab_3": "C26"
  },
  {
   "variant": 27,
   "lab_3": "C27"
  },
  {
   "variant": 28,
   "lab_3": "C28"
  },
  {
   "variant": 29,
   "lab_3": "C29"
  },
  {
   "variant": 30,
   "lab_3": "C30"
  }
 ],
 "lab": {
  "params": {
   "irradiance_wm2": 1000,
   "lamp_h0_cm": 30,
   "overheat_c": 30,
   "lamp_h_min_cm": 10,
   "lamp_h_max_cm": 45,
   "lamp_h_start_cm": 40,
   "lamp_rec_min_cm": 20,
   "lamp_rec_max_cm": 30,
   "lamp_warmup_s": 25,
   "lamp_ripple_pct": 0.1,
   "stage_temp_c": 25,
   "heat_max_c": 46,
   "heat_tau_s": 150,
   "cool_tau_s": 15,
   "tc_isc_pct_k": 0.05,
   "ammeter_ohm": 0.1,
   "bank_contact_ohm": 0.02,
   "meter_noise_pct": 0.05,
   "meter_noise_floor_ua": 0.2,
   "meter_noise_floor_mv": 0.1,
   "caliper_sd_mm": 0.03,
   "min_points": 10,
   "hint_step_mv": 50
  },
  "cells": [
   {
    "id": "C01",
    "label": "Фотоелемент №1",
    "lx_mm": 9.7,
    "ly_mm": 10.1,
    "jsc_ma_cm2": 0.171,
    "j0_a_cm2": 1.06e-07,
    "n": 3.03,
    "rs_ohm_cm2": 1100.0,
    "rsh_ohm_cm2": 6110.0
   },
   {
    "id": "C02",
    "label": "Фотоелемент №2",
    "lx_mm": 10.4,
    "ly_mm": 14.6,
    "jsc_ma_cm2": 0.102,
    "j0_a_cm2": 4.33e-08,
    "n": 2.99,
    "rs_ohm_cm2": 1010.0,
    "rsh_ohm_cm2": 5790.0
   },
   {
    "id": "C03",
    "label": "Фотоелемент №3",
    "lx_mm": 22.9,
    "ly_mm": 21.5,
    "jsc_ma_cm2": 20.9,
    "j0_a_cm2": 5.37e-05,
    "n": 3.8,
    "rs_ohm_cm2": 7.08,
    "rsh_ohm_cm2": 210000.0
   },
   {
    "id": "C04",
    "label": "Фотоелемент №4",
    "lx_mm": 6.6,
    "ly_mm": 10.3,
    "jsc_ma_cm2": 9.71,
    "j0_a_cm2": 5.95e-09,
    "n": 1.33,
    "rs_ohm_cm2": 0.333,
    "rsh_ohm_cm2": 517.0
   },
   {
    "id": "C05",
    "label": "Фотоелемент №5",
    "lx_mm": 10.3,
    "ly_mm": 10.5,
    "jsc_ma_cm2": 0.181,
    "j0_a_cm2": 1.33e-07,
    "n": 2.97,
    "rs_ohm_cm2": 1380.0,
    "rsh_ohm_cm2": 7030.0
   },
   {
    "id": "C06",
    "label": "Фотоелемент №6",
    "lx_mm": 10.5,
    "ly_mm": 15.7,
    "jsc_ma_cm2": 0.1,
    "j0_a_cm2": 2.38e-08,
    "n": 2.93,
    "rs_ohm_cm2": 1050.0,
    "rsh_ohm_cm2": 5720.0
   },
   {
    "id": "C07",
    "label": "Фотоелемент №7",
    "lx_mm": 22.8,
    "ly_mm": 21.9,
    "jsc_ma_cm2": 20.5,
    "j0_a_cm2": 3.84e-05,
    "n": 3.74,
    "rs_ohm_cm2": 6.77,
    "rsh_ohm_cm2": 205000.0
   },
   {
    "id": "C08",
    "label": "Фотоелемент №8",
    "lx_mm": 7.3,
    "ly_mm": 10.2,
    "jsc_ma_cm2": 10.2,
    "j0_a_cm2": 8.74e-09,
    "n": 1.43,
    "rs_ohm_cm2": 0.315,
    "rsh_ohm_cm2": 468.0
   },
   {
    "id": "C09",
    "label": "Фотоелемент №9",
    "lx_mm": 10.4,
    "ly_mm": 10.6,
    "jsc_ma_cm2": 0.186,
    "j0_a_cm2": 1.04e-07,
    "n": 3.05,
    "rs_ohm_cm2": 1160.0,
    "rsh_ohm_cm2": 7860.0
   },
   {
    "id": "C10",
    "label": "Фотоелемент №10",
    "lx_mm": 10.1,
    "ly_mm": 14.6,
    "jsc_ma_cm2": 0.0995,
    "j0_a_cm2": 3.92e-08,
    "n": 3.12,
    "rs_ohm_cm2": 806.0,
    "rsh_ohm_cm2": 6360.0
   },
   {
    "id": "C11",
    "label": "Фотоелемент №11",
    "lx_mm": 22.3,
    "ly_mm": 21.5,
    "jsc_ma_cm2": 19.8,
    "j0_a_cm2": 5.01e-05,
    "n": 3.9,
    "rs_ohm_cm2": 5.7,
    "rsh_ohm_cm2": 207000.0
   },
   {
    "id": "C12",
    "label": "Фотоелемент №12",
    "lx_mm": 6.6,
    "ly_mm": 10.3,
    "jsc_ma_cm2": 9.31,
    "j0_a_cm2": 8.89e-09,
    "n": 1.43,
    "rs_ohm_cm2": 0.3,
    "rsh_ohm_cm2": 599.0
   },
   {
    "id": "C13",
    "label": "Фотоелемент №13",
    "lx_mm": 9.8,
    "ly_mm": 9.5,
    "jsc_ma_cm2": 0.178,
    "j0_a_cm2": 7.15e-08,
    "n": 2.93,
    "rs_ohm_cm2": 1230.0,
    "rsh_ohm_cm2": 7390.0
   },
   {
    "id": "C14",
    "label": "Фотоелемент №14",
    "lx_mm": 9.6,
    "ly_mm": 14.2,
    "jsc_ma_cm2": 0.113,
    "j0_a_cm2": 2.7e-08,
    "n": 3.11,
    "rs_ohm_cm2": 1030.0,
    "rsh_ohm_cm2": 5620.0
   },
   {
    "id": "C15",
    "label": "Фотоелемент №15",
    "lx_mm": 22.4,
    "ly_mm": 22.5,
    "jsc_ma_cm2": 21.0,
    "j0_a_cm2": 4.44e-05,
    "n": 3.81,
    "rs_ohm_cm2": 6.84,
    "rsh_ohm_cm2": 226000.0
   },
   {
    "id": "C16",
    "label": "Фотоелемент №16",
    "lx_mm": 7.0,
    "ly_mm": 9.9,
    "jsc_ma_cm2": 9.91,
    "j0_a_cm2": 5.69e-09,
    "n": 1.36,
    "rs_ohm_cm2": 0.343,
    "rsh_ohm_cm2": 524.0
   },
   {
    "id": "C17",
    "label": "Фотоелемент №17",
    "lx_mm": 10.1,
    "ly_mm": 9.4,
    "jsc_ma_cm2": 0.173,
    "j0_a_cm2": 1.05e-07,
    "n": 2.88,
    "rs_ohm_cm2": 1310.0,
    "rsh_ohm_cm2": 7430.0
   },
   {
    "id": "C18",
    "label": "Фотоелемент №18",
    "lx_mm": 9.5,
    "ly_mm": 15.2,
    "jsc_ma_cm2": 0.106,
    "j0_a_cm2": 3.47e-08,
    "n": 2.96,
    "rs_ohm_cm2": 977.0,
    "rsh_ohm_cm2": 6250.0
   },
   {
    "id": "C19",
    "label": "Фотоелемент №19",
    "lx_mm": 21.2,
    "ly_mm": 21.2,
    "jsc_ma_cm2": 21.1,
    "j0_a_cm2": 5.73e-05,
    "n": 3.71,
    "rs_ohm_cm2": 6.51,
    "rsh_ohm_cm2": 206000.0
   },
   {
    "id": "C20",
    "label": "Фотоелемент №20",
    "lx_mm": 6.8,
    "ly_mm": 9.8,
    "jsc_ma_cm2": 9.28,
    "j0_a_cm2": 6.24e-09,
    "n": 1.39,
    "rs_ohm_cm2": 0.282,
    "rsh_ohm_cm2": 502.0
   },
   {
    "id": "C21",
    "label": "Фотоелемент №21",
    "lx_mm": 10.3,
    "ly_mm": 9.4,
    "jsc_ma_cm2": 0.177,
    "j0_a_cm2": 1.17e-07,
    "n": 2.95,
    "rs_ohm_cm2": 1160.0,
    "rsh_ohm_cm2": 7800.0
   },
   {
    "id": "C22",
    "label": "Фотоелемент №22",
    "lx_mm": 9.7,
    "ly_mm": 14.4,
    "jsc_ma_cm2": 0.106,
    "j0_a_cm2": 3.52e-08,
    "n": 2.9,
    "rs_ohm_cm2": 871.0,
    "rsh_ohm_cm2": 5540.0
   },
   {
    "id": "C23",
    "label": "Фотоелемент №23",
    "lx_mm": 23.4,
    "ly_mm": 22.2,
    "jsc_ma_cm2": 21.7,
    "j0_a_cm2": 3.31e-05,
    "n": 3.74,
    "rs_ohm_cm2": 6.9,
    "rsh_ohm_cm2": 223000.0
   },
   {
    "id": "C24",
    "label": "Фотоелемент №24",
    "lx_mm": 7.0,
    "ly_mm": 9.7,
    "jsc_ma_cm2": 8.99,
    "j0_a_cm2": 6.97e-09,
    "n": 1.35,
    "rs_ohm_cm2": 0.328,
    "rsh_ohm_cm2": 574.0
   },
   {
    "id": "C25",
    "label": "Фотоелемент №25",
    "lx_mm": 9.6,
    "ly_mm": 9.7,
    "jsc_ma_cm2": 0.184,
    "j0_a_cm2": 1.09e-07,
    "n": 3.07,
    "rs_ohm_cm2": 1210.0,
    "rsh_ohm_cm2": 6360.0
   },
   {
    "id": "C26",
    "label": "Фотоелемент №26",
    "lx_mm": 9.8,
    "ly_mm": 15.5,
    "jsc_ma_cm2": 0.103,
    "j0_a_cm2": 2.76e-08,
    "n": 2.98,
    "rs_ohm_cm2": 898.0,
    "rsh_ohm_cm2": 5670.0
   },
   {
    "id": "C27",
    "label": "Фотоелемент №27",
    "lx_mm": 23.6,
    "ly_mm": 21.5,
    "jsc_ma_cm2": 18.9,
    "j0_a_cm2": 5.65e-05,
    "n": 3.91,
    "rs_ohm_cm2": 7.56,
    "rsh_ohm_cm2": 196000.0
   },
   {
    "id": "C28",
    "label": "Фотоелемент №28",
    "lx_mm": 7.4,
    "ly_mm": 10.5,
    "jsc_ma_cm2": 9.14,
    "j0_a_cm2": 8.1e-09,
    "n": 1.42,
    "rs_ohm_cm2": 0.315,
    "rsh_ohm_cm2": 524.0
   },
   {
    "id": "C29",
    "label": "Фотоелемент №29",
    "lx_mm": 9.7,
    "ly_mm": 9.8,
    "jsc_ma_cm2": 0.167,
    "j0_a_cm2": 7.34e-08,
    "n": 3.02,
    "rs_ohm_cm2": 1190.0,
    "rsh_ohm_cm2": 7820.0
   },
   {
    "id": "C30",
    "label": "Фотоелемент №30",
    "lx_mm": 9.5,
    "ly_mm": 15.7,
    "jsc_ma_cm2": 0.11,
    "j0_a_cm2": 4.12e-08,
    "n": 3.1,
    "rs_ohm_cm2": 1030.0,
    "rsh_ohm_cm2": 5960.0
   }
  ]
 }
};
