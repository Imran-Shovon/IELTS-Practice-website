import type { ChartTask } from "./types";

export const chartsB: ChartTask[] = [
  // ---------- LINE ----------
  {
    id: "co2-emissions-line",
    intro:
      "The line graph below shows average carbon dioxide (CO2) emissions per person in the United States, the United Kingdom, China and India between 1970 and 2020.",
    chart: {
      kind: "line",
      title: "CO2 emissions per person (tonnes)",
      unit: "tonnes",
      xLabels: ["1970", "1980", "1990", "2000", "2010", "2020"],
      series: [
        { name: "United States", values: [21, 20, 19, 20, 17, 14] },
        { name: "United Kingdom", values: [11, 10, 10, 9, 8, 5] },
        { name: "China", values: [1, 1.5, 2, 3, 6, 8] },
        { name: "India", values: [0.5, 0.5, 1, 1, 1.5, 2] },
      ],
    },
  },
  {
    id: "house-prices-line",
    intro:
      "The graph below shows the average price of a house in three cities, Sydney, Toronto and Berlin, between 2008 and 2020.",
    chart: {
      kind: "line",
      title: "Average house prices (thousand dollars)",
      unit: "thousand dollars",
      xLabels: ["2008", "2010", "2012", "2014", "2016", "2018", "2020"],
      series: [
        { name: "Sydney", values: [500, 520, 600, 750, 900, 850, 880] },
        { name: "Toronto", values: [350, 380, 420, 500, 620, 700, 780] },
        { name: "Berlin", values: [200, 200, 210, 240, 300, 380, 450] },
      ],
    },
  },

  // ---------- BAR ----------
  {
    id: "cinema-attendance-bar",
    intro:
      "The bar chart below shows the percentage of people in four age groups who went to the cinema at least once a month in one country in 2000 and 2020.",
    chart: {
      kind: "bar",
      title: "Monthly cinema attendance (% of age group)",
      unit: "%",
      categories: ["15–24", "25–39", "40–59", "60+"],
      series: [
        { name: "2000", values: [60, 45, 25, 10] },
        { name: "2020", values: [35, 40, 30, 20] },
      ],
    },
  },
  {
    id: "graduates-by-subject-bar",
    intro:
      "The chart below shows the number of male and female university graduates in five subjects in one country in 2023.",
    chart: {
      kind: "bar",
      title: "University graduates by subject (thousands)",
      unit: "thousand",
      categories: [
        "Engineering",
        "Medicine",
        "Business",
        "Education",
        "Computing",
      ],
      series: [
        { name: "Male", values: [40, 18, 30, 8, 35] },
        { name: "Female", values: [12, 26, 32, 28, 10] },
      ],
    },
  },
  {
    id: "sunshine-hours-bar",
    intro:
      "The bar chart below compares the average number of hours of sunshine in Lisbon and Dublin in six months of the year.",
    chart: {
      kind: "bar",
      title: "Average monthly sunshine (hours)",
      unit: "hours",
      categories: ["Jan", "Mar", "May", "Jul", "Sep", "Nov"],
      series: [
        { name: "Lisbon", values: [140, 200, 300, 360, 270, 150] },
        { name: "Dublin", values: [50, 110, 190, 170, 130, 60] },
      ],
    },
  },

  // ---------- PIE ----------
  {
    id: "museum-visitors-pie",
    intro:
      "The pie charts below show the age of visitors to a national museum in 2000 and 2020.",
    chart: {
      kind: "pie",
      title: "Museum visitors by age group (%)",
      charts: [
        {
          label: "2000",
          slices: [
            { name: "Under 18", value: 30 },
            { name: "18–34", value: 15 },
            { name: "35–54", value: 25 },
            { name: "55–74", value: 20 },
            { name: "75+", value: 10 },
          ],
        },
        {
          label: "2020",
          slices: [
            { name: "Under 18", value: 20 },
            { name: "18–34", value: 30 },
            { name: "35–54", value: 25 },
            { name: "55–74", value: 15 },
            { name: "75+", value: 10 },
          ],
        },
      ],
    },
  },
  {
    id: "university-income-pie",
    intro:
      "The pie charts below show the sources of income of a large university in 2000 and 2020.",
    chart: {
      kind: "pie",
      title: "University income by source (%)",
      charts: [
        {
          label: "2000",
          slices: [
            { name: "Government grants", value: 60 },
            { name: "Tuition fees", value: 20 },
            { name: "Research contracts", value: 12 },
            { name: "Donations", value: 5 },
            { name: "Other", value: 3 },
          ],
        },
        {
          label: "2020",
          slices: [
            { name: "Government grants", value: 30 },
            { name: "Tuition fees", value: 45 },
            { name: "Research contracts", value: 15 },
            { name: "Donations", value: 4 },
            { name: "Other", value: 6 },
          ],
        },
      ],
    },
  },

  // ---------- TABLE ----------
  {
    id: "fast-food-spending-table",
    intro:
      "The table below shows the average amount of money spent per person each week on three types of fast food in five countries in 2022.",
    chart: {
      kind: "table",
      title: "Weekly fast-food spending per person (dollars)",
      columns: ["Country", "Burgers", "Pizza", "Fried chicken"],
      rows: [
        ["USA", 12, 8, 6],
        ["Brazil", 5, 4, 7],
        ["Germany", 6, 7, 2],
        ["Japan", 3, 2, 5],
        ["India", 1, 2, 1],
      ],
    },
  },
  {
    id: "book-sales-table",
    intro:
      "The table below shows the number of books sold in four different formats in one country in 2010, 2015, 2020 and 2025.",
    chart: {
      kind: "table",
      title: "Book sales by format (million copies)",
      columns: ["Format", "2010", "2015", "2020", "2025"],
      rows: [
        ["Hardback", 40, 35, 33, 32],
        ["Paperback", 120, 100, 95, 90],
        ["E-book", 20, 60, 50, 45],
        ["Audiobook", 2, 8, 25, 45],
      ],
    },
  },

  // ---------- PROCESS ----------
  {
    id: "chocolate-production-process",
    intro: "The diagram below shows how chocolate is produced.",
    chart: {
      kind: "process",
      title: "Chocolate production",
      steps: [
        "Cocoa pods harvested from trees",
        "Beans removed and fermented",
        "Beans dried in the sun",
        "Beans packed and shipped abroad",
        "Beans roasted at the factory",
        "Shells removed, nibs ground",
        "Liquid cocoa mixed with sugar, milk",
        "Poured into moulds and cooled",
        "Wrapped and sent to shops",
      ],
    },
  },
  {
    id: "salmon-life-cycle-process",
    intro: "The diagram below shows the life cycle of the salmon.",
    chart: {
      kind: "process",
      title: "Life cycle of the salmon",
      cycle: true,
      steps: [
        "Eggs laid in river gravel",
        "Alevins hatch and hide",
        "Fry feed in shallow streams",
        "Smolts migrate to the sea",
        "Adults grow in the ocean",
        "Adults swim back upriver",
        "Spawning in home stream",
      ],
    },
  },

  // ---------- MAP ----------
  {
    id: "island-tourism-map",
    intro:
      "The maps below show a small island before and after the development of tourism.",
    chart: {
      kind: "map",
      title: "Island before and after tourism",
      panels: [
        {
          label: "Before",
          grid: [
            ["Forest", "Forest", "Beach"],
            ["Fishing huts", "", "Beach"],
            ["Pier", "Farmland", "Farmland"],
          ],
        },
        {
          label: "After",
          grid: [
            ["Forest", "Hotel", "Beach"],
            ["Tourist cabins", "Restaurant", "Beach"],
            ["Ferry dock", "Airstrip", "Farmland"],
          ],
        },
      ],
    },
  },
];
