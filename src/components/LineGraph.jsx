import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function LineGraph({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="year" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="PlayerA" stroke="#8884d8" name="Player A" />
        <Line type="monotone" dataKey="PlayerB" stroke="#82ca9d" name="Player B" />
      </LineChart>
    </ResponsiveContainer>
  );
}


