import { Card, Title, LineChart } from "@tremor/react";

const chartdata = [
  {
    year: "Janvier",
    "Évolution des bénéfices": 2.04,
  },
  {
    year: "Février",
    "Évolution des bénéfices": 1.96,
  },
  {
    year: "Mars",
    "Évolution des bénéfices": 1.96,
  },
  {
    year: "Avril",
    "Évolution des bénéfices": 1.93,
  },
  {
    year: "Mai",
    "Évolution des bénéfices": 1.88,
  },
  //...
];

const dataFormatter = (number: number) => `${Intl.NumberFormat("us").format(number).toString()}%`;

export const Linechart = ({ benefitsSummaryData }) => (
  <Card className="shadow-shadowDK">
    <Title className="text-xl text-greenDK">Synthèse des bénéfices</Title>
    <LineChart
      className="mt-6"
      data={chartdata}
      // data={benefitsSummaryData}
      index="year"
      categories={["Évolution des bénéfices"]}
      colors={["emerald", "gray"]}
      valueFormatter={dataFormatter}
      yAxisWidth={40}
    />
  </Card>
);
