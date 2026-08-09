import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Download, Volume2, VolumeX, Repeat, AlertCircle, Radio } from 'lucide-react';
import { SpeechResponse } from '../types';

interface VoicePlayerProps {
  isLoading: boolean;
  audioData: SpeechResponse | null;
  playbackSpeed: number;
  errorMessage?: string | null;
}

export const VoicePlayer: React.FC<VoicePlayerProps> = ({
  isLoading,
  audioData,
  playbackSpeed,
  errorMessage,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed, audioData]);

  useEffect(() => {
    if (audioData?.audioUrl && audioRef.current) {
      audioRef.current.src = audioData.audioUrl;
      audioRef.current.playbackRate = playbackSpeed;
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.warn('Auto play blocked or error:', err);
          setIsPlaying(false);
        });
    }
  }, [audioData]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => console.error('Error playing audio:', err));
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
      setIsMuted(val === 0);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.volume = volume || 1;
      setIsMuted(false);
    } else {
      audioRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        loop={isLooping}
        preload="auto"
      />

      {/* Error Banner */}
      {errorMessage && (
        <div className="bg-rose-950/80 border border-rose-500/50 rounded-xl p-4 text-rose-200 text-xs flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-extrabold uppercase text-[11px] tracking-wider">ত্রুটি ধরা পড়েছে:</div>
            <p className="text-xs text-rose-300 mt-0.5">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Audio Player Controls & Download Audio */}
      {audioData?.audioUrl && (
        <div className="bg-[#0e1424] rounded-2xl border border-cyan-500/30 p-5 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between text-[11px] font-extrabold text-cyan-400 border-b border-white/10 pb-2 font-mono">
            <span className="flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
              <span>SYNTHESIS READY</span>
            </span>
            <span>Gemini TTS Audio WAV (24kHz)</span>
          </div>

          {/* Progress Bar & Seek */}
          <div className="space-y-1.5">
            <input
              type="range"
              min="0"
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-xs text-white/50 font-mono font-bold">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Control Buttons & DOWNLOAD AUDIO Button */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 hover:opacity-90 text-black flex items-center justify-center font-bold shadow-lg transition-transform active:scale-95"
                title={isPlaying ? 'পজ করুন' : 'প্লে করুন'}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 fill-black text-black" />
                ) : (
                  <Play className="w-5 h-5 fill-black text-black ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsLooping(!isLooping)}
                className={`p-2.5 rounded-xl border text-xs uppercase font-bold tracking-wider transition-colors ${
                  isLooping
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
                title="লুপ (Loop) চালু করুন"
              >
                <Repeat className="w-4 h-4" />
              </button>
            </div>

            {/* Volume Slider */}
            <div className="flex items-center gap-2 bg-black/40 px-3 py-2 rounded-xl border border-white/10">
              <button type="button" onClick={toggleMute} className="text-white/60 hover:text-white">
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-rose-400" />
                ) : (
                  <Volume2 className="w-4 h-4 text-cyan-400" />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-20 h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* DOWNLOAD AUDIO BUTTON */}
            <a
              href={audioData.audioUrl}
              download="Gemini_Voice_AI.wav"
              className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-400 hover:opacity-95 text-black font-extrabold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-lg transition-all active:scale-95 text-xs"
            >
              <Download className="w-4 h-4 text-black" />
              <span>ডাউনলোড (.WAV)</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
