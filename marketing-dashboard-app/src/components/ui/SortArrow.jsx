const SortArrow = ({ direction }) => {
  if (!direction) return null;
  return <span style={{ marginLeft: 5 }}>{direction === "ascending" ? "▲" : "▼"}</span>;
};

export default SortArrow;
