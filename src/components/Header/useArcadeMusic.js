import { useEffect, useRef, useState } from "react";

// Estas frecuencias forman la melodía y el bajo del bucle arcade.
const melody = [
  523.25, 0, 659.25, 783.99, 0, 659.25, 523.25, 0,
  587.33, 0, 698.46, 880, 0, 698.46, 587.33, 0,
  493.88, 587.33, 659.25, 0, 783.99, 659.25, 587.33, 0,
  523.25, 0, 440, 523.25, 587.33, 0, 523.25, 0
];
const bass = [
  130.81, 0, 0, 0, 174.61, 0, 0, 0,
  196, 0, 0, 0, 146.83, 0, 0, 0
];
const beatDuration = 0.18;

// Da a cada nota un inicio y un final suaves para evitar cortes bruscos.
const playTone = (context, output, frequency, startTime, duration, waveform, volume) => {
  if (!frequency) return;

  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.exponentialRampToValueAtTime(volume, startTime + 0.01);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(envelope);
  envelope.connect(output);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration);
};


const useArcadeMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [audioError, setAudioError] = useState("");
  const contextRef = useRef(null);
  const outputRef = useRef(null);
  const schedulerRef = useRef(null);

  // Detiene la programación de notas y baja el volumen gradualmente.
  const stopMusic = () => {
    window.clearInterval(schedulerRef.current);
    schedulerRef.current = null;

    const context = contextRef.current;
    const output = outputRef.current;
    if (context && output && context.state !== "closed") {
      output.gain.setTargetAtTime(0, context.currentTime, 0.025);
    }

    setIsPlaying(false);
  };

  const startMusic = async () => {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      setAudioError("Este navegador no admite audio Web Audio.");
      return;
    }

    let context = contextRef.current;
    if (!context || context.state === "closed") {
      context = new AudioContextConstructor();
      const output = context.createGain();
      output.gain.value = 0;
      output.connect(context.destination);
      contextRef.current = context;
      outputRef.current = output;
    }

    await context.resume();
    const output = outputRef.current;
    output.gain.cancelScheduledValues(context.currentTime);
    output.gain.setTargetAtTime(0.18, context.currentTime, 0.04);

    let step = 0;
    let nextNoteTime = context.currentTime + 0.05;
    // Programar notas por adelantado mantiene el ritmo aunque el navegador se retrase.
    const scheduleAhead = () => {
      while (nextNoteTime < context.currentTime + 0.12) {
        playTone(context, output, melody[step], nextNoteTime, 0.14, "square", 0.45);
        playTone(context, output, bass[step % bass.length], nextNoteTime, 0.16, "triangle", 0.2);
        nextNoteTime += beatDuration;
        step = (step + 1) % melody.length;
      }
    };

    scheduleAhead();
    schedulerRef.current = window.setInterval(scheduleAhead, 25);
    setIsPlaying(true);
  };

  const toggleMusic = async () => {
    if (isPlaying) {
      stopMusic();
      return;
    }

    if (isStarting) return;
    setIsStarting(true);
    setAudioError("");

    try {
      await startMusic();
    } catch (error) {
      setAudioError("No se pudo iniciar la música.");
      console.error("No se pudo iniciar la música arcade.", error);
    } finally {
      setIsStarting(false);
    }
  };

  // Libera el temporizador y el contexto de audio cuando se desmonta el header.
  useEffect(() => () => {
    window.clearInterval(schedulerRef.current);
    const context = contextRef.current;
    if (context && context.state !== "closed") {
      context.close().catch(error => {
        console.error("No se pudo cerrar el audio arcade.", error);
      });
    }
  }, []);

  return { isPlaying, isStarting, audioError, toggleMusic };
};

export default useArcadeMusic;
