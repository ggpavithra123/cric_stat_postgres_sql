import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function BarChartViz({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsBarChart data={data}>
        <XAxis dataKey="player" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="wickets" fill="#82ca9d" />
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}


