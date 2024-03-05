import { FunctionComponent, useEffect } from "react";

import { LineChart, Line, LabelList, CartesianGrid, XAxis, YAxis } from "recharts";

const CustomizedLabel: FunctionComponent<any> = (props: any) => {
  const { x, y, stroke, value } = props;

  useEffect(() => {
    // // console.log("value: ", value);
  }, []);

  return (
    <text x={x} y={y} dy={-4} fill={stroke} fontSize={10} textAnchor="middle">
      {value}
    </text>
  );
};

const CustomizedAxisTick: FunctionComponent<any> = (props: any) => {
  const { x, y, payload } = props;

  return (
    <g transform={`translate(${x},${y})`}>
      <text x={0} y={0} dy={26} textAnchor="middle" fill="#BCBCBC">
        {payload.value}
      </text>
    </g>
  );
};

export function ProfitChart({ data }) {
  return (
    <div className="hidden rounded-[8px] p-7 shadow-[0_10px_20px_#0066511a] sm:block">
      <p className="pb-7 text-center text-2xl text-greenDK">Synthèse des bénéfices</p>
      <LineChart
        className=""
        width={1300}
        height={400}
        data={data}
        // margin={{
        //   top: 0,
        //   right: 15,
        //   left: 0,
        //   bottom: 10,
        // }}
      >
        <Line type="monotone" dataKey="uv" stroke="#00b28e">
          <LabelList content={<CustomizedLabel />} />
        </Line>
        <CartesianGrid stroke="#BCBCBC" strokeDasharray="5 5" />
        <XAxis dataKey="name" tick={<CustomizedAxisTick />} />
        {/* <XAxis dataKey="name" stroke="#BCBCBC" /> */}
        <YAxis stroke="#BCBCBC" />
      </LineChart>
    </div>
  );
}
