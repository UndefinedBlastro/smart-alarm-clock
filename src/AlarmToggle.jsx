function AlarmToggle({ alarmEnabled, toggleAlarm }) {
  return (
    <button onClick={toggleAlarm}>
      {alarmEnabled ? "Disable Alarm" : "Enable Alarm"}
    </button>
  );
}

export default AlarmToggle;
