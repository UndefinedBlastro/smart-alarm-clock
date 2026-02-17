function Clock({ time }) {
  return (
    <div className="clock">
      <div>Date: {time.toLocaleDateString()}</div>
      <div>Time: {time.toLocaleTimeString()}</div>
    </div>
  );
}

export default Clock;
