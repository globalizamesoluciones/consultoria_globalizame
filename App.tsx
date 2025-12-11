
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChatInterface } from './components/ChatInterface';
import { VoiceCallInterface } from './components/VoiceCallInterface';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ReportView } from './components/ReportView';
import { GenerationLoader } from './components/GenerationLoader';
import { useChat } from './hooks/useChat';
import { CollectedData } from './types';
import { stopSpeaking } from './utils/ttsUtils';

// SolutechIA Branding Colors: #3A2C76 (Dark Purple) - Mapped to Tailwind Indigo/Purple

const App: React.FC = () => {
  const [mode, setMode] = useState<'text' | 'voice'>('text');

  const {
    messages,
    isTyping,
    isGenerating,
    reportHtml,
    hasStarted,
    questionCount,
    startChat,
    sendMessage,
    resetChat,
    updateFromVoice
  } = useChat();

  const handleStart = async (selectedMode: 'text' | 'voice') => {
    setMode(selectedMode);
    if (selectedMode === 'text') {
      await startChat();
    }
    // Voice mode starts automatically when component mounts via useLiveSession
  };

  const handleReset = () => {
    stopSpeaking();
    resetChat();
    setMode('text');
  };

  const handleLiveComplete = (data: CollectedData, isIllicit: boolean) => {
    if (isIllicit) {
      alert("La sesión se ha cerrado por motivos de seguridad o contenido no permitido.");
      handleReset();
      return;
    }

    // Live mode doesn't provide full context transcript easily like text chat
    // So we reconstruct a summary context for the report generator
    const syntheticContext = `
      RESUMEN DE ENTREVISTA DE VOZ:
      Cliente: ${data["contacto.nombre"] || "No especificado"}
      Empresa: ${data["empresa.nombre"] || "No especificada"} (${data["empresa.actividad"] || "N/A"})
      Problema Principal: ${data["prioridad.unica"] || "N/A"}
      Procesos: ${data["procesos.clave"]?.join(", ") || "N/A"}
      Herramientas: ${data["stack.herramientas"]?.join(", ") || "N/A"}
    `;

    updateFromVoice(data, syntheticContext);
  };

  return (
    <AnimatePresence mode='wait'>
      {!hasStarted && mode !== 'voice' ? ( // Crude check: if mode is voice but not started, we assume we want to show voice UI? No, 'hasStarted' in useChat tracks Text chat start.
        // Actually, for Voice flow, we just need to switch views.
        // Let's rely on local state 'hasStartedFlow' wrapper or just leverage the fact that startChat sets hasStarted.
        // But for voice we don't call startChat.
        // Solution: wrapper state or modify useChat to track general start.
        // For now, let's treat Welcome as default.
        <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <WelcomeScreen onStart={handleStart} />
        </motion.div>
      ) : isGenerating ? (
        <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <GenerationLoader />
        </motion.div>
      ) : reportHtml ? (
        <motion.div key="report" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <ReportView htmlContent={reportHtml} onReset={handleReset} />
        </motion.div>
      ) : mode === 'text' ? (
        <motion.div key="chat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full">
          <ChatInterface
            messages={messages}
            isTyping={isTyping}
            onSendMessage={sendMessage}
            currentQuestion={questionCount}
            totalQuestions={10}
            onBack={handleReset}
          />
        </motion.div>
      ) : (
        <motion.div key="voice" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full">
          <VoiceCallInterface
            onSendMessage={() => { }} // Unused in Live Mode
            currentQuestion={questionCount} // Live mode doesn't track strict question count yet, passed 0 or managed internally?
            // Actually questionCount comes from useChat. In voice mode it's 0. 
            // We can accept that or improve tracking in useLiveSession. For now 0 is fine.
            totalQuestions={10}
            onEndCall={handleReset}
            onLiveComplete={handleLiveComplete}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default App;
