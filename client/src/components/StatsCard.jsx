function StatsCard({ label, value }) {
  return (
    <div className="bg-white p-4 rounded shadow min-w-36">
      <div className="text-sm text-gray-500">{label}</div>

      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}

export default StatsCard;
