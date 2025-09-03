import React, { useEffect } from "react";

import Chart from "react-google-charts";

const LineChart = ({ hisData }) => {
  const [data, setData] = React.useState([["Date", "Price"]]);
  useEffect(() => {
    let datacopy = [["Date", "Price"]];
    if (hisData) {
      hisData.prices.map((item) => {
        datacopy.push([
          `${new Date(item[0]).toLocaleDateString().slice(0, -5)}`,
          item[1],
        ]);
      });
      setData(datacopy);
    }
  }, [hisData]);
  return <Chart chartType="LineChart" data={data} height="100%" legendToggle />;
};

export default LineChart;
