"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [yesClicked, setYesClicked] = useState(false);
  const [memoriesUnlocked, setMemoriesUnlocked] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [funMessage, setFunMessage] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [letterOpen, setLetterOpen] = useState(false);
  const [audio, setAudio] = useState(null);
  const [showSurpriseQuestion, setShowSurpriseQuestion] = useState(false);
  const [loveLetterUnlocked, setLoveLetterUnlocked] = useState(false);

  const correctAnswer = "19/09/2024";

  const images = [
    "/image1.jpeg",
    "/image2.jpeg",
    "/image3.jpeg",
    "/image4.jpeg",
    "/image5.jpeg",
    "/image6.jpeg",
    "/image7.jpeg",
    "/image8.jpeg",
    "/image9.jpeg",
    "/image10.jpeg",
    "/image11.jpeg",
    "/image12.jpeg",
    "/image13.jpeg",
    "/image14.jpeg",
    "/image15.jpeg",
    "/image16.jpeg",
    "/image17.jpeg",
    "/image18.jpeg",
    "/image19.jpeg",
    "/image20.jpeg",
    "/image21.jpeg",
    "/image22.jpeg",
    "/image23.jpeg",
    "/image24.jpeg",
    "/image25.jpeg",
  ];

  const funnyTexts = [
    "Excuse me??? 😤 my heart didn’t accept that NO.",
    "Oyeee 😠 don’t play with my feelings like this.",
    "That NO hurt… but I’m still here 😤💔",
    "Say NO again and my heart will protest 😤💗",
    "You really clicked NO? 😠 explain yourself.",
    "That NO is illegal… my heart rejected it 😤❤️",
  ];

  const wrongDateMessages = [
    "How could you forget our day like that 😤💔… my heart remembers every second.",
    "Really? 😠 That date lives in my soul… try again, love 💕",
    "Oyeee 😤💞 that moment changed my whole world… don’t break my heart.",
    "I’m pretending to be angry 😠 but actually missing you already 🥺❤️",
    "That date is tattooed on my heart 😌💓 think again, jaan.",
  ];

  const moveNoButton = (e) => {
    const x = Math.random() * 160 - 80;
    const y = Math.random() * 80 - 40;
    e.target.style.transform = `translate(${x}px, ${y}px)`;
    setFunMessage(funnyTexts[Math.floor(Math.random() * funnyTexts.length)]);
  };

  /* Floating hearts */
  useEffect(() => {
    if (!yesClicked) return;
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        { id: Date.now(), left: Math.random() * 100 },
      ]);
    }, 300);
    return () => clearInterval(interval);
  }, [yesClicked]);

  useEffect(() => {
    if (!hearts.length) return;
    const t = setTimeout(() => setHearts((prev) => prev.slice(1)), 5000);
    return () => clearTimeout(t);
  }, [hearts]);

  const startLoveMusic = () => {
    if (!audio) {
      const bgMusic = new Audio("/love.mp3");
      bgMusic.loop = true;
      bgMusic.volume = 0.35; // soft romantic volume
      bgMusic.play();
      setAudio(bgMusic);
    }
  };

  const unlockMemories = () => {
    if (answer.trim() === correctAnswer) {
      setMemoriesUnlocked(true);
      setError("");
    } else {
      const randomMsg =
        wrongDateMessages[Math.floor(Math.random() * wrongDateMessages.length)];
      setError(randomMsg);
    }
  };

  return (
    <>
      {/* ===== SECTION 1 ===== */}
      <section className="hero">
        <div className="container">
          {!yesClicked ? (
            <>
              <h1>Will you be the love my heart chooses forever? 💖</h1>

              <div className="buttons">
                {/* <button className="yes" onClick={() => setYesClicked(true)}>
                  Yes, always you 💘
                </button> */}
                <button
                  className="yes"
                  onClick={() => {
                    setYesClicked(true);
                    startLoveMusic();
                  }}
                >
                  Yes, always you 💘
                </button>

                <button className="no" onMouseOver={moveNoButton}>
                  Nooo 😝
                </button>
              </div>

              {funMessage && <p className="funText">{funMessage}</p>}
            </>
          ) : (
            <p className="message">
              My heart recognized you before I ever spoke💕
              <br />
              Keep going… something beautiful awaits ↓
            </p>
          )}
        </div>
      </section>

      {/* ===== SECTION 2 ===== */}
      {yesClicked && (
        <section className="white">
          <div className="container">
            {!memoriesUnlocked ? (
              <>
                <h1>Before I unlock a memory that still feels like magic💞</h1>

                <p className="message">
                  Do you remember the moment when my eyes first found you? 😌✨
                </p>

                <input
                  type="text"
                  placeholder="A date my heart remembers… "
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                />

                {error && <p className="error">{error}</p>}

                <button className="yes" onClick={unlockMemories}>
                  Open our memories 💖
                </button>
              </>
            ) : (
              <p className="message">
                You remembered… and my heart felt safe again 💞 🥹❤️
                <br />
                Scroll slowly… feel everything ↓
              </p>
            )}
          </div>
        </section>
      )}

      {/* ===== SECTION 3 ===== */}
      {memoriesUnlocked && (
        <>
          <section className="memories">
            <h1>Moments where my heart fell in love with you 💕</h1>

            <div className="train-wrapper">
              <div className="train train-left">
                {images.concat(images).map((img, i) => (
                  <img key={`l-${i}`} src={img} alt="memory" />
                ))}
              </div>

              <div className="train train-right">
                {images.concat(images).map((img, i) => (
                  <img key={`r-${i}`} src={img} alt="memory" />
                ))}
              </div>
            </div>
          </section>

          {/* ===== SURPRISE BOX ===== */}
          {memoriesUnlocked && !loveLetterUnlocked && (
            <section className="white">
              <div className="container">
                {/* STEP 1: SURPRISE BOX */}
                {!showSurpriseQuestion ? (
                  <>
                    <h1>A little surprise for you 💝</h1>
                    <p className="message">
                      There’s one last thing my heart wants to ask you 😌
                    </p>

                    <button
                      className="yes"
                      onClick={() => setShowSurpriseQuestion(true)}
                    >
                      Open the surprise 💌
                    </button>
                  </>
                ) : (
                  <>
                    {/* STEP 2: QUESTION */}
                    <h1>A quiet question from my heart 🤍</h1>
                    <p className="message">Do you really love me?</p>

                    <div className="options">
                      {[
                        "Yes, from my heart 💕❤️",
                        "Yes, with all my heart 🤍",
                      ].map((opt, i) => (
                        <button
                          key={i}
                          className="option-btn"
                          onClick={() => setLoveLetterUnlocked(true)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </section>
          )}
        </>
      )}
      {/* ===== LOVE LETTER ===== */}
      {loveLetterUnlocked && (
        <section className="love-letter">
          <div className="letter-card">
            <h1>My Love 💖</h1>

            <p>
              From the moment you entered my life, <strong>Pooja</strong>, my
              ordinary days slowly learned how to feel magical.
            </p>

            <p>
              Your smile feels like home to my tired heart, your voice calms the
              chaos inside me, and somehow, your presence became my safest
              place.
            </p>

            <p>
              With you, even silence feels warm, even time feels gentle, and
              love feels less like effort and more like truth.
            </p>

            <p>
              I don’t promise perfection, <strong>Pooja</strong>, but I promise
              loyalty in every season, honesty in every moment, and a heart that
              will always — without hesitation — choose you.
            </p>

            <p className="signature">
              Forever yours,
              <br />
              ❤️
            </p>
          </div>
        </section>
      )}

      {/* ===== FLOATING HEARTS ===== */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart"
          style={{ left: `${heart.left}vw` }}
        >
          💖
        </div>
      ))}
    </>
  );
}
