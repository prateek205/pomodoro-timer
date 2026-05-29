import React, { useRef, useState } from "react";

const Pomodomo = () => {
  const [time, setTime] = useState(1500);
  const [mode, setMode] = useState("work");
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef(null);

  const formatTime = (second) => {
    const m = Math.floor(second / 60)
      .toString()
      .padStart(2, "0");
    const s = Math.floor(second % 60)
      .toString()
      .padStart(2, "0");

    return `${m} : ${s}`;
  };

  const formatted = formatTime(time);

  const [m, s] = formatted.split(" : ");

  console.log("time:", formatTime(time));

  const handleStartPause = () => {
    if (isActive) {
      clearInterval(intervalRef.current);
      setIsActive(false);
    } else {
      intervalRef.current = setInterval(() => {
        setTime((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      setIsActive(true);
    }
  };

  const handleWorkMode = (newMode) => {
    clearInterval(intervalRef.current);
    setIsActive(false);

    setMode(newMode);

    if (newMode === "work") {
      setTime(1500);
    } else if (newMode === "longBreak") {
      setTime(900);
    } else if (newMode === "shortBreak") {
      setTime(300);
    }
  };
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-5">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 shadow-2xl w-[450px]">
        {/* Logo */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white tracking-wider">
            Pomo<span className="text-cyan-400">Flow</span>
          </h1>
          <p className="text-gray-300 mt-2">Stay focused. Stay productive.</p>
        </div>

        {/* Timer Circle */}
        <div className="flex justify-center mb-10">
          <div className="relative w-64 h-64 rounded-full border-[12px] border-cyan-400 flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.5)]">
            <div className="text-center">
              <h2
                className={`text-7xl font-bold ${
                  time <= 300
                    ? "text-red-500"
                    : time <= 900
                      ? "text-yellow-400"
                      : "text-green-400"
                }`}
              >
                {m}:{s}
              </h2>

              <p className="text-gray-300 uppercase tracking-widest mt-2">
                Focus Time
              </p>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={handleStartPause}
            className={`px-10 py-3 rounded-full font-bold text-lg transition-all duration-300 ${
              isActive
                ? "bg-red-500 hover:bg-red-600"
                : "bg-cyan-500 hover:bg-cyan-600"
            } text-white shadow-lg`}
          >
            {isActive ? "Pause" : "Start"}
          </button>
        </div>

        {/* Modes */}
        <div className="grid grid-cols-3 gap-4">
          <button
            onClick={() => handleWorkMode("work")}
            className="bg-green-500/20 border border-green-400 text-green-300 py-3 rounded-xl hover:bg-green-500 hover:text-white transition"
          >
            💻 Work
          </button>

          <button
            onClick={() => handleWorkMode("shortBreak")}
            className="bg-orange-500/20 border border-orange-400 text-orange-300 py-3 rounded-xl hover:bg-orange-500 hover:text-white transition"
          >
            ☕ Short
          </button>

          <button
            onClick={() => handleWorkMode("longBreak")}
            className="bg-pink-500/20 border border-pink-400 text-pink-300 py-3 rounded-xl hover:bg-pink-500 hover:text-white transition"
          >
            🌴 Long
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-400 text-sm">
          One Pomodoro at a Time 🚀
        </div>
      </div>
    </section>
  );
};

export default Pomodomo;
