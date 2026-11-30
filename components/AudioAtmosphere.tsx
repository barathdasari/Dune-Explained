"use client";

import { useEffect, useRef, useState } from "react";

type Cue = {
  id: string;
  name: string;
  family: "Atmosphere" | "Characters & factions" | "Film moments";
  description: string;
  notes: string;
  pulse: number;
  frequencies: number[];
  wave: OscillatorType;
  filter: number;
};

const cues: Cue[] = [
  { id: "arrakis", name: "Arrakis — the open desert", family: "Atmosphere", description: "A wide, wind-scoured drone for exploring the archive.", notes: "A slow, airy bed with a distant low horizon tone.", pulse: 0, frequencies: [55, 82.41], wave: "sine", filter: 520 },
  { id: "paul", name: "Paul — prescience", family: "Characters & factions", description: "Unsettled, suspended tones for visions and possible futures.", notes: "A high, slowly shifting harmonic above a restrained bass.", pulse: 0, frequencies: [55, 110, 164.81, 329.63], wave: "triangle", filter: 1250 },
  { id: "jessica", name: "Jessica — Bene Gesserit", family: "Characters & factions", description: "Controlled, watchful and quietly tense.", notes: "Close, narrow harmonics with a measured low pulse.", pulse: 3.8, frequencies: [65.41, 98, 196], wave: "sine", filter: 760 },
  { id: "atreides", name: "House Atreides", family: "Characters & factions", description: "A restrained, solemn cue for duty, loyalty and loss.", notes: "Warm intervals and a slow ceremonial throb.", pulse: 3.1, frequencies: [55, 82.41, 110], wave: "triangle", filter: 680 },
  { id: "fremen", name: "Fremen — desert resistance", family: "Characters & factions", description: "A dry, grounded pulse for sietch life and survival.", notes: "A soft frame-drum-like synthesized pulse under open air.", pulse: 1.65, frequencies: [49, 73.42, 146.83], wave: "sine", filter: 560 },
  { id: "harkonnen", name: "House Harkonnen", family: "Characters & factions", description: "A heavy, industrial atmosphere for Giedi Prime and domination.", notes: "Low dissonance, filtered noise and a slow mechanical beat.", pulse: 1.25, frequencies: [38.89, 58.27, 61.74], wave: "sawtooth", filter: 230 },
  { id: "imperium", name: "The Emperor — imperial court", family: "Characters & factions", description: "Formal, cold and monumental.", notes: "A slow low-register drone with a distant upper harmonic.", pulse: 4.6, frequencies: [46.25, 69.3, 138.59], wave: "triangle", filter: 470 },
  { id: "worm", name: "The Maker approaches", family: "Film moments", description: "A growing subterranean rumble for a sandworm encounter.", notes: "A deep swell and spaced, muted impact pulses.", pulse: 2.15, frequencies: [32.7, 49, 65.41], wave: "sine", filter: 190 },
  { id: "gom-jabbar", name: "The Gom Jabbar test", family: "Film moments", description: "A close, claustrophobic cue for the test of humanity.", notes: "Thin upper harmonics over a barely audible sustained tone.", pulse: 0, frequencies: [73.42, 146.83, 293.66], wave: "sine", filter: 980 },
  { id: "battle", name: "Battle for Arrakis", family: "Film moments", description: "A tense, percussive atmosphere for conflict and upheaval.", notes: "A stronger low pulse with a rough, filtered air layer.", pulse: 0.82, frequencies: [41.2, 61.74, 82.41], wave: "sawtooth", filter: 330 },
  { id: "water-life", name: "The Water of Life", family: "Film moments", description: "An uncanny, slowly rising soundscape for transformation.", notes: "Shifting harmonics and a soft, breath-like noise bed.", pulse: 0, frequencies: [51.91, 77.78, 155.56, 311.13], wave: "triangle", filter: 1080 },
];

export default function AudioAtmosphere() {
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState("arrakis");
  const [volume, setVolume] = useState(28);
  const [expanded, setExpanded] = useState(false);
  const [unsupported, setUnsupported] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);
  const timerRef = useRef<number | null>(null);

  const stop = (close = false) => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = null;
    const ctx = contextRef.current;
    const master = masterRef.current;
    const oldNodes = nodesRef.current;
    nodesRef.current = [];
    masterRef.current = null;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0.0001, now, 0.18);
      window.setTimeout(() => {
        oldNodes.forEach((node) => { try { (node as AudioScheduledSourceNode).stop?.(); } catch {} });
        if (close && contextRef.current) void contextRef.current.close();
        if (close) contextRef.current = null;
      }, 750);
    }
    setPlaying(false);
  };

  const start = async (cueId = selected) => {
    stop();
    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) { setUnsupported(true); return; }
    let ctx = contextRef.current;
    if (!ctx || ctx.state === "closed") {
      ctx = new AudioContextClass();
      contextRef.current = ctx;
    }
    await ctx.resume();
    const cue = cues.find((item) => item.id === cueId) ?? cues[0];
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.setTargetAtTime((volume / 100) * 0.32, ctx.currentTime + 0.05, 0.7);
    master.connect(ctx.destination);
    masterRef.current = master;
    const nodes: AudioNode[] = [master];

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cue.filter;
    filter.Q.value = 0.7;
    const airGain = ctx.createGain();
    airGain.gain.value = cue.id === "harkonnen" ? 0.035 : 0.018;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < channel.length; i++) channel[i] = (Math.random() * 2 - 1) * 0.22;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    noise.connect(filter);
    filter.connect(airGain);
    airGain.connect(master);
    noise.start();
    nodes.push(noise, filter, airGain);

    cue.frequencies.forEach((frequency, index) => {
      const oscillator = ctx!.createOscillator();
      const gain = ctx!.createGain();
      oscillator.type = cue.wave;
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index % 2 === 0 ? -4 : 4;
      gain.gain.value = index === 0 ? 0.22 : 0.075 / Math.max(1, index * 0.7);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start();
      nodes.push(oscillator, gain);
      const lfo = ctx!.createOscillator();
      const lfoGain = ctx!.createGain();
      lfo.frequency.value = 0.035 + index * 0.012;
      lfoGain.gain.value = frequency * 0.012;
      lfo.connect(lfoGain);
      lfoGain.connect(oscillator.frequency);
      lfo.start();
      nodes.push(lfo, lfoGain);
    });

    if (cue.pulse > 0) {
      const beat = () => {
        if (!contextRef.current || !masterRef.current) return;
        const now = contextRef.current.currentTime;
        const oscillator = contextRef.current.createOscillator();
        const gain = contextRef.current.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(cue.id === "harkonnen" ? 48 : cue.id === "worm" ? 38 : 62, now);
        oscillator.frequency.exponentialRampToValueAtTime(24, now + 0.38);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(cue.id === "battle" ? 0.24 : 0.12, now + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
        oscillator.connect(gain);
        gain.connect(masterRef.current);
        oscillator.start(now);
        oscillator.stop(now + 0.66);
      };
      beat();
      timerRef.current = window.setInterval(beat, cue.pulse * 1000);
    }
    nodesRef.current = nodes;
    setSelected(cueId);
    setPlaying(true);
  };

  useEffect(() => () => stop(true), []);

  useEffect(() => {
    if (playing && masterRef.current && contextRef.current) {
      masterRef.current.gain.setTargetAtTime((volume / 100) * 0.32, contextRef.current.currentTime, 0.12);
    }
  }, [volume, playing]);

  const currentCue = cues.find((cue) => cue.id === selected) ?? cues[0];
  const groups = ["Atmosphere", "Characters & factions", "Film moments"] as const;

  return (
    <aside className="audio-dock" aria-label="Original Dune-inspired soundscapes">
      <div className="audio-dock-top">
        <div className="audio-brand"><span className={playing ? "audio-pulse active" : "audio-pulse"} /> <span>ARCHIVE SOUND DESIGN</span></div>
        <button className="audio-expand" type="button" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>{expanded ? "Close" : "Sound library"} <span aria-hidden="true">{expanded ? "−" : "+"}</span></button>
      </div>
      <div className="audio-main">
        <div className="audio-now"><small>{currentCue.family}</small><strong>{currentCue.name}</strong><p>{currentCue.description}</p></div>
        <div className="audio-controls">
          <button type="button" className={playing ? "audio-play is-playing" : "audio-play"} onClick={() => playing ? stop() : void start()} aria-label={playing ? "Stop soundscape" : "Play soundscape"}>{playing ? "STOP" : "PLAY"}</button>
          <label className="audio-volume"><span>VOL</span><input aria-label="Volume" type="range" min="0" max="70" value={volume} onChange={(event) => setVolume(Number(event.target.value))} /></label>
        </div>
      </div>
      {expanded && <div className="audio-library">
        {groups.map((group) => <section key={group}><h3>{group}</h3><div className="audio-cue-grid">{cues.filter((cue) => cue.family === group).map((cue) => <button type="button" key={cue.id} className={selected === cue.id ? "audio-cue selected" : "audio-cue"} onClick={() => { setSelected(cue.id); if (playing) void start(cue.id); }}><strong>{cue.name}</strong><span>{cue.notes}</span><small>{selected === cue.id ? "SELECTED" : "SELECT CUE"}</small></button>)}</div></section>)}
        <section className="official-score">
          <h3>THE ORIGINAL FILM SCORES · HANS ZIMMER</h3>
          <p className="official-score-intro">Official soundtrack albums. Choose a track inside the player; playback and availability are handled by Spotify.</p>
          <div className="official-album">
            <div className="official-album-heading"><strong>Dune (2021)</strong><span>22 tracks · 1h 14m</span></div>
            <iframe title="Dune 2021 official soundtrack by Hans Zimmer on Spotify" src="https://open.spotify.com/embed/album/56k8ay5oE5apR61WIeE4wQ?utm_source=generator&theme=0" width="100%" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
            <p className="official-track-guide"><b>Try for:</b> Dream of Arrakis · Bene Gesserit · Gom Jabbar · Visions of Chani · Night on Arrakis · Sandstorm · Stillsuits</p>
            <a href="https://www.watertower-music.com/release/dune-original-motion-picture-soundtrack/" target="_blank" rel="noreferrer">Official WaterTower tracklist ↗</a>
          </div>
          <div className="official-album">
            <div className="official-album-heading"><strong>Dune: Part Two (2024)</strong><span>25 tracks · 1h 21m</span></div>
            <iframe title="Dune Part Two official soundtrack by Hans Zimmer on Spotify" src="https://open.spotify.com/embed/album/1PeYjDmxcRNvxLd5mGHuCC?utm_source=generator&theme=0" width="100%" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
            <p className="official-track-guide"><b>Try for:</b> The Sietch · Water of Life · Harvester Attack · Worm Ride · Harkonnen Arena · Southern Messiah · The Emperor · Worm Army · Lisan al Gaib</p>
            <a href="https://hans-zimmer.com/product/dune-part-two/" target="_blank" rel="noreferrer">Hans Zimmer’s official score credits & tracklist ↗</a>
          </div>
          <p className="audio-disclaimer">These are official Spotify album embeds, not audio files stored in this repository. Spotify account, region and playback rules may affect availability. Track suggestions are editorial scene associations, not claims that every track is a character-exclusive theme.</p>
        </section>
        <p className="audio-disclaimer">The archive’s original generated ambience remains available above as a separate listening mode.</p>
      </div>}
      {unsupported && <p className="audio-error">Audio playback is not supported in this browser.</p>}
    </aside>
  );
}
