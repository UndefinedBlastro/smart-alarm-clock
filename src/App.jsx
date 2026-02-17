import { useState, useEffect } from "react";
import Clock from "./Clock";
import AlarmToggle from "./AlarmToggle";
import AlarmMessage from "./AlarmMessage";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());
  const [alarmEnabled, setAlarmEnabled] = useState(false);

  // Hardcoded alarm time (24-hour format HH:mm:ss)
  const alarmTime = "14:30:00";

  // Update current time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Convert "HH:mm:ss" string to seconds since midnight
  const timeStrToSeconds = (timeStr) => {
    const [h, m, s] = timeStr.split(":").map(Number);
    return h * 3600 + m * 60 + s;
  };

  const currentSeconds =
    time.getHours() * 3600 + time.getMinutes() * 60 + time.getSeconds();
  const alarmSeconds = timeStrToSeconds(alarmTime);

  // Alarm rings if alarm is enabled and current time is equal or past alarm time
  const isAlarmRinging = alarmEnabled && currentSeconds >= alarmSeconds;

  return (
    <div className="app-container">
      <h1>Smart Alarm Clock</h1>

      {/* Clock Component */}
      <Clock time={time} />

      {/* Toggle Alarm Button */}
      <AlarmToggle
        alarmEnabled={alarmEnabled}
        toggleAlarm={() => setAlarmEnabled(!alarmEnabled)}
      />

      {/* Alarm Message */}
      <AlarmMessage ringing={isAlarmRinging} />
    </div>
  );
}

export default App;
