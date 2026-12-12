import { useEffect, useState } from 'react';
import { Download, Loader2, Mic, Volume2 } from 'lucide-react';

interface VoicePreset {
  id: string;
  label: string;
  mode: 'single' | 'dual';
  style: string;
  script: string;
}

const VOICE_PRESETS: VoicePreset[] = [
  {
    id: 'full-roman-urdu',
    label: 'Full Announcement (Roman Urdu)',
    mode: 'single',
    style: 'Warm, energetic Pakistani commercial announcer speaking clear Urdu and English',
    script:
      'Aaiye HOT COOL BBQ AND REFRESHMENTS & FISH par, jahan milta hai zabardast BBQ, fresh fish aur mazedar refreshments! Hamare paas hain Tikka aur Boti mein Chicken Tikka, Kalmi Tikka aur Malai Boti; Seekh Kabab mein Reshmi Seekh Kabab, Chicken Seekh Kabab aur Beef Seekh Kabab; aur Chicken Pieces mein Chicken Leg Piece, Chest Piece, Wings, Domchi, Potta aur Kaleji. Iske ilawa Fish Special mein Grill Fish, Fried Fish aur Fish Pakora, Snacks aur Fried Items mein Samosa, Chicken Samosa, Pakora, Naan Pakora, Fries, Chicken Pakora, Fried Chicken pieces aur Anda Pakora, aur Tea aur Drinks mein Chai, Doodh Patti, Green Tea aur Cold Drinks maujood hain. 2 kilometer ki range mein fast home delivery bhi dastiyab hai! Aap ki aamad ka shukriya! Hamara address hai Shop 13, 14, 15, Babu Plaza, Dhok Awan, near Imtiaz Mall, DHA Phase 2, Islamabad, aur rabta number hai 0302-584-6170.',
  },
  {
    id: 'full-urdu-script',
    label: 'Urdu Script (اُردو)',
    mode: 'single',
    style: 'Authentic, warm Pakistani radio broadcaster speaking fluent Urdu with clear pronunciation',
    script:
      'آئیے ہاٹ کول بی بی کیو اینڈ ریفریشمنٹس اینڈ فش پر، جہاں ملتا ہے زبردست باربی کیو، تازہ فش اور مزیدار ریفریشمنٹس! ہمارے پاس تکہ اور بوٹی میں چکن تکہ، قلمی تکہ اور ملائی بوٹی، سیخ کباب میں ریشمی سیخ کباب، چکن سیخ کباب اور بیف سیخ کباب، اور چکن پیسز میں چکن لیگ پیس، چیسٹ پیس، ونگز، دمچی، پوٹا اور کلیجی موجود ہیں۔ اس کے علاوہ فش اسپیشل میں گرل فش، فرائیڈ فش اور فش پکوڑا، اسنیکس میں سموسہ، چکن سموسہ، پکوڑا، نان پکوڑا، فرائز، چکن پکوڑا، فرائیڈ چکن اور انڈا پکوڑا، اور چائے اور ڈرنکس میں چائے، دودھ پتی، گرین ٹی اور کولڈ ڈرنکس دستیاب ہیں۔ دو کلومیٹر کی رینج میں ہوم ڈلیوری بھی موجود ہے! آپ کی آمد کا شکریہ۔ ہمارا پتہ ہے شاپ تیرہ، چودہ، پندرہ، بابو پلازہ، ڈھوک اعوان، نزدیک امتیاز مال، ڈی ایچ اے فیز ٹو اسلام آباد، اور رابطہ نمبر ہے زیرو تین سو دو، پانچ آٹھ چار، چھ ایک سات زیرو۔',
  },
  {
    id: 'short-whatsapp',
    label: 'Short WhatsApp Promo',
    mode: 'single',
    style: 'Upbeat, crisp 15-second Pakistani food promo voiceover',
    script:
      'Garma-garam Charcoal BBQ, Fresh Grill aur Fried Fish, Crispy Pakoray aur Kadak Doodh Patti Chai! Aaj hi aaiye Hot Cool BBQ & Refreshments, Shop 13, 14, 15, Babu Plaza, Dhok Awan, near Imtiaz Mall, DHA Phase 2, Islamabad. 2 kilometer ki range mein home delivery ke liye abhi call karein: 0302-584-6170!',
  },
  {
    id: 'dual-radio',
    label: 'Dual-Host Radio Ad',
    mode: 'dual',
    style: 'Lively Pakistani radio commercial dialogue between two friendly hosts',
    script:
      'Host 1: Yaar shaam ko kuch zabardast charcoal BBQ, fresh fish aur garma-garam doodh patti chai khane ka dil kar raha hai!\nHost 2: Toh chalo na Hot Cool BBQ & Refreshments & Fish par! Wahan Chicken Tikka, Malai Boti, Reshmi Seekh Kabab, Grill Fish, Samosay aur Doodh Patti sab fresh milta hai.\nHost 1: Aur agar ghar par mangwana ho toh? DHA Phase 2 mein 2 kilometer ki range mein home delivery bhi hai!\nHost 2: Bilkul! Address note karein: Shop 13, 14, 15, Babu Plaza, Dhok Awan, near Imtiaz Mall, DHA Phase 2, Islamabad — ya call karein 0302-584-6170!',
  },
];

const VOICE_OPTIONS = [
  { id: 'Puck', label: 'Puck · Warm & Energetic' },
  { id: 'Charon', label: 'Charon · Deep Broadcast' },
  { id: 'Kore', label: 'Kore · Clear & Welcoming' },
  { id: 'Fenrir', label: 'Fenrir · Bold & Rich' },
  { id: 'Zephyr', label: 'Zephyr · Smooth & Upbeat' },
];

const STYLE_OPTIONS = [
  'Warm, energetic Pakistani commercial announcer speaking clear Urdu and English',
  'Authentic, friendly shopkeeper welcoming guests warmly',
  'Crisp, upbeat food delivery radio commercial',
  'Calm, inviting evening tea and BBQ announcement',
];

function base64ToWavBlob(base64: string, mimeType: string): Blob {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType || 'audio/wav' });
}

export function VoicePromoSection() {
  const [selectedPresetId, setSelectedPresetId] = useState(VOICE_PRESETS[0].id);
  const [script, setScript] = useState(VOICE_PRESETS[0].script);
  const [mode, setMode] = useState<'single' | 'dual'>(VOICE_PRESETS[0].mode);
  const [voiceName, setVoiceName] = useState('Puck');
  const [secondaryVoiceName, setSecondaryVoiceName] = useState('Kore');
  const [style, setStyle] = useState(VOICE_PRESETS[0].style);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [generatedMeta, setGeneratedMeta] = useState<string>('');

  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const handleSelectPreset = (preset: VoicePreset) => {
    setSelectedPresetId(preset.id);
    setScript(preset.script);
    setMode(preset.mode);
    setStyle(preset.style);
    setErrorMsg('');
  };

  const handleGenerateVoice = async () => {
    setErrorMsg('');
    if (!script.trim()) {
      setErrorMsg('Please enter an announcement script before generating voice.');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('/api/voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: script,
          mode,
          voiceName,
          secondaryVoiceName,
          style,
        }),
      });

      const data = (await response.json()) as {
        audioBase64?: string;
        mimeType?: string;
        error?: string;
      };

      if (!response.ok || !data.audioBase64) {
        throw new Error(data.error || 'Could not generate voice audio.');
      }

      const blob = base64ToWavBlob(data.audioBase64, data.mimeType || 'audio/wav');
      const nextUrl = URL.createObjectURL(blob);

      setAudioUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return nextUrl;
      });
      setGeneratedMeta(
        mode === 'dual'
          ? `Dual-Host (${voiceName} + ${secondaryVoiceName}) · WAV 24kHz`
          : `${voiceName} Announcer · WAV 24kHz`
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to generate voice audio.';
      setErrorMsg(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section id="voice-promo" className="py-16 sm:py-20 border-t border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-red-700">
              Audio Announcement &amp; Promo Studio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 text-balance">
              Voice Announcement for Hot Cool BBQ
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Generate a ready-to-play voiceover for your shop speaker, WhatsApp broadcast, or
              social media reel in Urdu, Roman Urdu, or dual-host radio style.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setMode('single')}
              className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'single'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Single Announcer
            </button>
            <button
              type="button"
              onClick={() => setMode('dual')}
              className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'dual'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Dual-Host Radio Ad
            </button>
          </div>
        </div>

        {/* Script Presets */}
        <div className="flex flex-wrap items-center gap-2">
          {VOICE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedPresetId === preset.id
                  ? 'bg-zinc-900 border-zinc-900 text-white'
                  : 'bg-zinc-50 border-zinc-200 text-zinc-700 hover:border-zinc-400 hover:text-zinc-900'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Script & Controls */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="voice-script-input"
                  className="text-xs font-medium text-zinc-700"
                >
                  Announcement Script (Editable)
                </label>
                <span className="font-mono tabular-nums text-xs text-zinc-400">
                  {script.length} / 2500
                </span>
              </div>
              <textarea
                id="voice-script-input"
                rows={7}
                value={script}
                onChange={(e) => setScript(e.target.value)}
                className="w-full p-4 text-sm leading-relaxed bg-zinc-50 border border-zinc-300 rounded-xl text-zinc-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-red-700"
                placeholder="Write or paste your announcement script..."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="primary-voice"
                  className="block text-xs font-medium text-zinc-700 mb-1.5"
                >
                  {mode === 'dual' ? 'Host 1 Voice' : 'Announcer Voice'}
                </label>
                <select
                  id="primary-voice"
                  value={voiceName}
                  onChange={(e) => setVoiceName(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-zinc-300 rounded-lg text-zinc-900 focus:outline-none focus:ring-2 focus:ring-red-700"
                >
                  {VOICE_OPTIONS.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>

              {mode === 'dual' ? (
                <div>
                  <label
                    htmlFor="secondary-voice"
                    className="block text-xs font-medium text-zinc-700 mb-1.5"
                  >
                    Host 2 Voice
                  </label>
                  <select
                    id="secondary-voice"
                    value={secondaryVoiceName}
                    onChange={(e) => setSecondaryVoiceName(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-zinc-300 rounded-lg text-zinc-900 focus:outline-none focus:ring-2 focus:ring-red-700"
                  >
                    {VOICE_OPTIONS.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="voice-style"
                    className="block text-xs font-medium text-zinc-700 mb-1.5"
                  >
                    Delivery Tone
                  </label>
                  <select
                    id="voice-style"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-zinc-300 rounded-lg text-zinc-900 focus:outline-none focus:ring-2 focus:ring-red-700"
                  >
                    {STYLE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {errorMsg && (
              <p className="text-sm text-red-700 font-medium" role="alert">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleGenerateVoice}
                disabled={isGenerating}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-red-700 hover:bg-red-800 disabled:bg-red-400 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-wait"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Generating Voiceover...</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" aria-hidden="true" />
                    <span>Generate Voice Audio</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Audio Playback & Export Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-zinc-900 text-zinc-100 border border-zinc-800 p-6 space-y-6">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div>
                  <p className="text-xs text-zinc-400">Audio Output</p>
                  <h3 className="font-display text-lg font-bold text-white mt-0.5">
                    Studio Playback &amp; Download
                  </h3>
                </div>
                <Volume2 className="w-5 h-5 text-red-500 shrink-0" aria-hidden="true" />
              </div>

              {audioUrl ? (
                <div className="space-y-5">
                  <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800 space-y-3">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span>Ready to play</span>
                      <span className="font-mono tabular-nums">{generatedMeta}</span>
                    </div>
                    <audio
                      key={audioUrl}
                      controls
                      autoPlay
                      src={audioUrl}
                      className="w-full"
                    />
                  </div>

                  <a
                    href={audioUrl}
                    download={`hot-cool-bbq-${selectedPresetId}.wav`}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-white hover:bg-zinc-100 text-zinc-900 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download WAV Audio</span>
                  </a>
                </div>
              ) : (
                <div className="py-8 space-y-3 text-sm text-zinc-400">
                  <p className="text-zinc-200 font-medium">
                    No voiceover generated yet
                  </p>
                  <p className="leading-relaxed">
                    Choose a Roman Urdu, Urdu Script, or Dual-Host Radio Ad preset on the left and
                    click <strong className="text-white">Generate Voice Audio</strong> to listen and
                    download your high-quality WAV announcement.
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-zinc-800 text-xs text-zinc-400 space-y-1">
                <p>Tip: For purest Pakistani Urdu accent, try the Urdu Script (اُردو) tab.</p>
                <p>Supports WhatsApp voice sharing and plaza audio playback.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
