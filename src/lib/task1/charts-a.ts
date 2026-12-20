import type { ChartTask } from "./types";

export const chartsA: ChartTask[] = [
  // ───────────── LINE (3) ─────────────
  {
    id: "water-consumption-line",
    intro:
      "The line graph below shows the average daily water consumption per person in three cities between 1990 and 2020.",
    chart: {
      kind: "line",
      title: "Daily water consumption per person (litres)",
      unit: "litres",
      xLabels: ["1990", "1995", "2000", "2005", "2010", "2015", "2020"],
      series: [
        { name: "Riverton", values: [320, 340, 360, 330, 290, 250, 220] },
        { name: "Lakeside", values: [180, 185, 180, 190, 185, 190, 185] },
        { name: "Port Hayes", values: [90, 110, 140, 170, 200, 230, 260] },
      ],
    },
  },
  {
    id: "car-ownership-line",
    intro:
      "The graph below shows the number of private cars per 1,000 people in four countries from 1980 to 2020.",
    chart: {
      kind: "line",
      title: "Cars per 1,000 people",
      unit: "cars",
      xLabels: ["1980", "1990", "2000", "2010", "2020"],
      series: [
        { name: "Country A", values: [450, 520, 580, 600, 600] },
        { name: "Country B", values: [300, 380, 470, 520, 480] },
        { name: "Country C", values: [60, 100, 180, 320, 450] },
        { name: "Country D", values: [20, 30, 40, 60, 90] },
      ],
    },
  },
  {
    id: "tourist-arrivals-line",
    intro:
      "The line graph below shows the number of international tourists arriving in three countries between 2010 and 2022.",
    chart: {
      kind: "line",
      title: "International tourist arrivals (millions)",
      unit: "million",
      xLabels: ["2010", "2012", "2014", "2016", "2018", "2020", "2022"],
      series: [
        { name: "Greece", values: [15, 16, 22, 25, 30, 7, 28] },
        { name: "Thailand", values: [16, 22, 25, 33, 38, 7, 11] },
        { name: "Portugal", values: [7, 8, 10, 13, 17, 4, 15] },
      ],
    },
  },

  // ───────────── BAR (3) ─────────────
  {
    id: "employment-sector-bar",
    intro:
      "The bar chart below shows the percentage of the workforce employed in five sectors in one country in 1995 and 2020.",
    chart: {
      kind: "bar",
      title: "Employment by sector (% of workforce)",
      unit: "%",
      categories: [
        "Agriculture",
        "Manufacturing",
        "Construction",
        "Retail",
        "Health & education",
      ],
      series: [
        { name: "1995", values: [24, 28, 9, 14, 12] },
        { name: "2020", values: [6, 15, 10, 16, 27] },
      ],
    },
  },
  {
    id: "household-spending-bar",
    intro:
      "The chart below shows the average weekly spending of households in three income groups on five categories in one country in 2023.",
    chart: {
      kind: "bar",
      title: "Average weekly household spending (US$)",
      unit: "$",
      categories: ["Housing", "Food", "Transport", "Leisure", "Education"],
      series: [
        { name: "Low income", values: [180, 90, 40, 20, 10] },
        { name: "Middle income", values: [260, 120, 90, 60, 40] },
        { name: "High income", values: [400, 150, 160, 180, 120] },
      ],
    },
  },
  {
    id: "student-enrolment-bar",
    intro:
      "The bar chart below shows the number of international students enrolled in six faculties at a university in 2010 and 2020.",
    chart: {
      kind: "bar",
      title: "International student enrolment (students)",
      unit: "students",
      categories: [
        "Business",
        "Engineering",
        "Medicine",
        "Law",
        "Arts",
        "Computing",
      ],
      series: [
        { name: "2010", values: [1200, 900, 400, 350, 600, 500] },
        { name: "2020", values: [1800, 1000, 450, 300, 400, 1700] },
      ],
    },
  },

  // ───────────── PIE (2) ─────────────
  {
    id: "household-waste-pie",
    intro:
      "The pie charts below show how household waste was disposed of in one city in 2005 and 2025.",
    chart: {
      kind: "pie",
      title: "Household waste disposal methods (%)",
      charts: [
        {
          label: "2005",
          slices: [
            { name: "Landfill", value: 65 },
            { name: "Recycling", value: 15 },
            { name: "Incineration", value: 10 },
            { name: "Composting", value: 5 },
            { name: "Other", value: 5 },
          ],
        },
        {
          label: "2025",
          slices: [
            { name: "Landfill", value: 20 },
            { name: "Recycling", value: 40 },
            { name: "Incineration", value: 20 },
            { name: "Composting", value: 15 },
            { name: "Other", value: 5 },
          ],
        },
      ],
    },
  },
  {
    id: "population-age-pie",
    intro:
      "The pie charts below show the population of one country by age group in 1970 and 2020.",
    chart: {
      kind: "pie",
      title: "Population by age group (%)",
      charts: [
        {
          label: "1970",
          slices: [
            { name: "0–14", value: 35 },
            { name: "15–24", value: 18 },
            { name: "25–44", value: 25 },
            { name: "45–64", value: 15 },
            { name: "65+", value: 7 },
          ],
        },
        {
          label: "2020",
          slices: [
            { name: "0–14", value: 16 },
            { name: "15–24", value: 11 },
            { name: "25–44", value: 26 },
            { name: "45–64", value: 27 },
            { name: "65+", value: 20 },
          ],
        },
      ],
    },
  },

  // ───────────── TABLE (2) ─────────────
  {
    id: "recycling-rates-table",
    intro:
      "The table below shows the percentage of household waste that was recycled in five countries in 2000, 2010 and 2020.",
    chart: {
      kind: "table",
      title: "Household waste recycled (%)",
      columns: ["Country", "2000", "2010", "2020"],
      rows: [
        ["Germany", 45, 62, 67],
        ["South Korea", 30, 55, 60],
        ["United Kingdom", 12, 40, 44],
        ["Italy", 15, 30, 51],
        ["Turkey", 2, 5, 12],
      ],
    },
  },
  {
    id: "rent-salary-table",
    intro:
      "The table below shows the average monthly rent for a one-bedroom flat and the average monthly salary in four cities in 2010 and 2020.",
    chart: {
      kind: "table",
      title: "Average monthly rent and salary (US$)",
      columns: ["City", "Rent 2010", "Rent 2020", "Salary 2010", "Salary 2020"],
      rows: [
        ["Northport", 900, 1800, 3000, 3600],
        ["Eastvale", 700, 900, 2600, 3400],
        ["Southbay", 1200, 1300, 4000, 4200],
        ["Westford", 500, 1000, 2000, 2100],
      ],
    },
  },

  // ───────────── PROCESS (1) ─────────────
  {
    id: "black-tea-process",
    intro: "The diagram below shows the stages in the production of black tea.",
    chart: {
      kind: "process",
      title: "Production of black tea",
      steps: [
        "Young leaves picked by hand",
        "Leaves weighed and transported",
        "Withered on racks (12–18 hours)",
        "Rolled to break leaf cells",
        "Oxidised in humid rooms",
        "Dried with hot air",
        "Sorted and graded by size",
        "Packed and shipped",
      ],
    },
  },

  // ───────────── MAP (1) ─────────────
  {
    id: "town-centre-map",
    intro:
      "The maps below show the centre of a small riverside town in 2000 and how it looks today.",
    chart: {
      kind: "map",
      title: "Riverside town centre, 2000 and today",
      panels: [
        {
          label: "2000",
          grid: [
            ["Farmland", "Farmland", "Woodland"],
            ["Car park", "Market square", "Factory"],
            ["Houses", "River", ""],
          ],
        },
        {
          label: "Today",
          grid: [
            ["Housing estate", "Farmland", "Woodland"],
            ["Bus station", "Pedestrian plaza", "Shopping centre"],
            ["Houses", "River + footbridge", "Park"],
          ],
        },
      ],
    },
  },
];
