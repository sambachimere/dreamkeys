import { Card, Title, LineChart } from "@tremor/react";

// const dataFormatter = (number: number) => `${Intl.NumberFormat("us").format(number).toString()}%`;
const dataFormatter = (number: number) => `${Intl.NumberFormat("us").format(number).toString()}`;

export const Linechart = ({ benefitsSummaryData }) => {
  const chartdata = benefitsSummaryData.map((item) => {
    const monthName = new Date(item.date).toLocaleString("fr-FR", {
      month: "long",
    });
    return {
      month: monthName.charAt(0).toUpperCase() + monthName.slice(1),
      "Bénéfices du mois": item.total_profit,
    };
  });

  return (
    <Card className="shadow-shadowDK">
      <Title className="text-xl font-semibold text-pinkDK">Synthèse des bénéfices</Title>
      {chartdata.length === 0 ? (
        <div className="mt-6 flex h-40 items-center justify-center border">
          <p className="text-lg text-grayDK">Aucuns bénéfices pour le moment</p>
        </div>
      ) : (
        <LineChart
          className="mt-6"
          data={chartdata}
          // data={benefitsSummaryData}
          index="month"
          categories={["Bénéfices du mois"]}
          colors={["emerald", "gray"]}
          valueFormatter={dataFormatter}
          yAxisWidth={40}
        />
      )}
    </Card>
  );
};
