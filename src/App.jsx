
import React, { useEffect, useState } from "react";
import "./App.css";

const UNLOCK_DATE = new Date("2026-12-10T00:00:00+05:30");

function createSparkles() {
  return Array.from({ length: 65 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 12,
    duration: 5 + Math.random() * 9,
    size: 2 + Math.random() * 5,
  }));
}

export default function App() {
  const [unlocked, setUnlocked] = useState(
    Date.now() >= UNLOCK_DATE.getTime()
  );

  const [revealed, setRevealed] = useState(false);
  const [sparkles] = useState(createSparkles);

  // Check the unlock time every second
  useEffect(() => {
    const checkTime = () => {
      setUnlocked(Date.now() >= UNLOCK_DATE.getTime());
    };

    checkTime();

    const timer = setInterval(checkTime, 1000);

    return () => clearInterval(timer);
  }, []);

  const revealSurprise = () => {
    // if (!unlocked) return;
    setRevealed(true);
  };

  return (
    <main className={`page ${revealed ? "revealed" : ""}`}>

      {/* Floating sparkles */}
      <div className="sparkle-container">
        {sparkles.map((sparkle) => (
          <span
            key={sparkle.id}
            className="sparkle"
            style={{
              left: `${sparkle.left}%`,
              animationDelay: `${sparkle.delay}s`,
              animationDuration: `${sparkle.duration}s`,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
            }}
          />
        ))}
      </div>

      {/* Sparkle burst on reveal */}
      {revealed && (
        <div className="burst-container">
          {Array.from({ length: 35 }, (_, i) => (
            <span
              key={i}
              className="burst-sparkle"
              style={{
                "--angle": `${(360 / 35) * i}deg`,
                "--distance": `${100 + Math.random() * 180}px`,
                animationDelay: `${Math.random() * 0.3}s`,
              }}
            />
          ))}
        </div>
      )}

      <section className="content">

        {!revealed ? (
          <>
            <div className="star-icon">✧</div>

            <p className="subtitle">
              <h2>Of course, I made you a website!!!</h2>

              <h1>It's your birthday</h1>

              <h3>Read everything and scroll to the end</h3>
              <br/><br/>

              From our endless conversations and silly arguments to all the random things we end up doing together, I'm glad I get to share all of it with you.

<br/><br/>I hope this year brings you everything you've been working towards, lots of new experiences, exciting opportunities and countless reasons to be happy. You deserve all the good things life has to offer.

Keep being your crazy, wonderful self. 

<br/><br/>Here's to more adventures, more memories, more shopping, more food and, of course, more arguments over the most ridiculous things. 😂
<br/><br/>
Love you! Have the best birthday! ❤️
            </p>

            <div className="divider">
              <span>✦</span>
            </div>

            <button
              className={`upload-button ${!unlocked ? "locked" : ""}`}
              disabled={!unlocked}
              onClick={revealSurprise}
            >
              {unlocked
                ? "✧ Reveal your surprise ✧"
                : "🔒 Coming soon"}
            </button>

            <p className="hint">
              {unlocked
                ? "Your special moment is waiting."
                : "The surprise unlocks on 10 December at midnight."}
            </p>

            <div className="bottom-decoration">
              ✧ ♡ ✧
            </div>
          </>
        ) : (
          <div className="reveal-content">
            <div className="star-icon">✧</div>

            <p className="eyebrow">
              JUST FOR YOU
            </p>

            <h1 className="reveal-title">
              A little surprise
            </h1>

            <p className="subtitle">
              Here's something special. ♡
            </p>

            <br/>
              <h3>Play the video</h3>

            <div className="video-wrapper">
              <video
                src={`${import.meta.env.BASE_URL}birthday.mov`}
                controls
                playsInline
                preload="auto"
              >
                Your browser does not support video playback.
              </video>
            </div>
            <br/><br/>
          <button
          className="upload-button" onClick={()=>setRevealed(false)}>Back to message</button>
            <div className="bottom-decoration">
              ✧ ♡ ✧
            </div>
          </div>
        )}

      </section>
    </main>
  );
}
