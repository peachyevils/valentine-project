import React, { useState, useEffect, useRef } from 'react';
import './CartaSanValentin.css';

export default function CartaSanValentin() {
  const [opened, setOpened] = useState(false);
  const [hearts, setHearts] = useState([]);
  const audioRef = useRef(null);
  
  useEffect(() => {
    if (opened) {
      const newHearts = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 3 + Math.random() * 2,
        drift: (Math.random() - 0.5) * 100
      }));
      setHearts(newHearts);

      // Aumentar volumen gradualmente cuando se abre
      if (audioRef.current) {
        const targetVolume = 0.5; // Volumen objetivo (50%)
        const duration = 3000; // 3 segundos para subir el volumen
        const steps = 50;
        const increment = targetVolume / steps;
        const interval = duration / steps;

        let currentStep = 0;
        const volumeInterval = setInterval(() => {
          if (currentStep < steps && audioRef.current) {
            audioRef.current.volume = Math.min(increment * currentStep, targetVolume);
            currentStep++;
          } else {
            clearInterval(volumeInterval);
          }
        }, interval);

        return () => clearInterval(volumeInterval);
      }
    }
  }, [opened]);

  const handleEnvelopeClick = () => {
    if (!opened) {
      // Iniciar música al hacer click
      if (audioRef.current) {
        audioRef.current.play().catch(err => {
          console.log("Error al reproducir audio:", err);
        });
      }
      setOpened(true);
    }
  };

  return (
    <div className="valentine-container">
      {/* Audio de fondo */}
      <audio 
        ref={audioRef} 
        loop
        preload="auto"
      >
        <source src="/aud.mp3" type="audio/mpeg" />
      </audio>

      {/* GIF izquierdo */}
      <div className="gif-left">
        <img src="/dancing.gif" alt="decoración" />
      </div>

      {/* GIF derecho */}
      <div className="gif-right">
        <img src="/dancing.gif" alt="decoración" />
      </div>

      <div 
        className={`envelope ${opened ? 'opened' : ''}`}
        onClick={handleEnvelopeClick}
      >
        <div className="envelope-back"></div>
        <div className="envelope-flap"></div>
        
        <div className="letter">
          <h1 className="letter-header">
            Para Ti, Mi gatita Aikito
          </h1>
          
          <div className="letter-content">
            <p>
              Hola mi gatita potoncita, feliz día de san valentin, hoy sería nuestro primer 14 juntos aunque tal vez no como pareja
              espero que podamos sanar ambos, tiempo al tiempo y que podamos ser felices juntos, te amo mucho y espero que podamos compartir muchos momentos juntos, gracias por ser tan especial para mí.
            </p>
            
            <p>
              No existen palabras suficientes para expresar todo lo que significas para mí. 
              Eres mi compañera, mi confidente, mi mejor amiga y el amor de mi vida. Cada día a tu lado es un regalo que atesoro con todo mi corazón.
            </p>
            
            <p>
              Gracias por ser tú, por elegirme cada día, por hacer que nuestros días puedan ser de los más felices que he tenido.
              Espero que este año podamos hacer de este año algo muy distinto al resto y compartir muchos días juntos.
              Aún recuerdo la primera vez que te vi, cómo tu sonrisa iluminó mi mundo y cómo supe en ese instante que quería pasar el resto de mi vida contigo. Desde entonces, cada momento a tu lado ha sido una aventura maravillosa llena de amor, risas y crecimiento mutuo.
            </p>
            
            <p>
              Te amo hoy, mañana y siempre. Feliz Día de San Valentín.
            </p>
          </div>
          
          <div className="letter-signature">
            Con todo mi amor ♥
          </div>
        </div>
        
        {!opened && (
          <div className="click-hint">
            ✨ Haz clic para abrir ✨
          </div>
        )}
      </div>

      {hearts.map(heart => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            '--drift': `${heart.drift}px`
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}
