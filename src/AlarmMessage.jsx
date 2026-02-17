function AlarmMessage({ ringing }) {
  return ringing ? (
    <div className="alarm-message">Alarm Ringing!</div>
  ) : null;
}

export default AlarmMessage;
