export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ChatState {
  messages: Message[];
  isTyping: boolean;
  isReportReady: boolean;
  reportHtml: string | null;
  conversationContext: string; // Accumulate the conversation for the report
}

export interface ChatProgress {
  currentQuestion: number;
  totalQuestions: number;
  percentComplete: number;
}

export interface CollectedData {
  "contacto.nombre"?: string;
  "empresa.nombre"?: string;
  "empresa.actividad"?: string;
  "empresa.cargo"?: string;
  "empresa.tamano"?: string;
  "stack.herramientas"?: string[];
  "growth.canales"?: string[];
  "procesos.clave"?: string[];
  "prioridad.unica"?: string;
  "metricas.volumen"?: string;
  "contacto.email"?: string;
}

export interface AgentResponse {
  message_to_user: string;
  is_complete: boolean;
  is_illicit?: boolean;
  notes?: string;
  collected_data?: CollectedData;
}

// Add global definition for Web Speech API
declare global {
  interface Window {
    webkitSpeechRecognition: new () => SpeechRecognition;
    SpeechRecognition: new () => SpeechRecognition;
  }
}

export interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}

export interface SpeechRecognitionEvent {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

export interface SpeechRecognitionResultList {
  length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

export interface SpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

export interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

export interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}