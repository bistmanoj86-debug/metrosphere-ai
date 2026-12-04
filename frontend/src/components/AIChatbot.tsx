import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react'

import {
  AnimatePresence,
  motion,
} from 'framer-motion'

import { aiService } from '@/services/aiService'
import { MetroSphereLogo } from '@/components/MetroSphereLogo'

import {
  Activity,
  Bot,
  Brain,
  Loader2,
  Mic,
  MicOff,
  RadioTower,
  Send,
  ShieldCheck,
  User,
  X,
  Zap,
} from 'lucide-react'

interface AIChatbotProps {
  onClose: () => void
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  isLoading?: boolean
}

const STORAGE_KEY = 'metrosphere_ai_assistant_messages'
const REQUEST_TIMEOUT_MS = 12000

const welcomeMessage: Message = {
  id: 'welcome',
  role: 'assistant',
  content: `Hello! I am MetroSphere AI Assistant.

- Traffic analytics and predictions
- Emergency response coordination
- Pollution monitoring insights
- City infrastructure queries
- Real-time smart city analysis

How can I assist you today?`,
  timestamp: new Date().toISOString(),
}

const quickPrompts = [
  'Summarize today\'s city risk posture',
  'Find traffic anomalies near the core',
  'Recommend emergency response priorities',
]

function createMessage(
  role: 'user' | 'assistant',
  content: string,
  isLoading = false,
): Message {
  return {
    id: `${role}_${Date.now()}_${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`,
    role,
    content,
    timestamp: new Date().toISOString(),
    isLoading,
  }
}

function loadStoredMessages() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return [welcomeMessage]

    const parsed = JSON.parse(raw) as Message[]
    if (!Array.isArray(parsed) || parsed.length === 0) return [welcomeMessage]

    return parsed.filter((message) => message.role && typeof message.content === 'string')
  } catch {
    return [welcomeMessage]
  }
}

function getFallbackResponse(prompt: string) {
  const normalized = prompt.toLowerCase()

  if (normalized.includes('traffic')) {
    return 'Backend AI is currently offline, so I am using local command logic: prioritize arterial congestion, compare signal phase drift against live incidents, and dispatch a scan from Traffic Predictions before making route changes.'
  }

  if (normalized.includes('emergency') || normalized.includes('risk')) {
    return 'Backend AI is currently offline, so I am using local command logic: keep emergency response in watch mode, verify hospital and dispatch readiness, and escalate only correlated high-confidence incidents.'
  }

  if (normalized.includes('pollution') || normalized.includes('aqi')) {
    return 'Backend AI is currently offline, so I am using local command logic: inspect AQI heatmaps, isolate industrial-zone readings, and compare PM2.5, PM10, humidity, and wind direction before issuing alerts.'
  }

  return 'Backend AI is currently offline, but the assistant is stable. I can still help reason through MetroSphere operations using local smart-city guidance, dashboards, and command-center workflows.'
}

function normalizeAIResponse(response: unknown, prompt: string) {
  if (typeof response === 'string' && response.trim()) {
    return response.trim()
  }

  if (response && typeof response === 'object') {
    const payload = response as Record<string, unknown>
    const candidates = [payload.message, payload.response, payload.answer, payload.content]

    for (const candidate of candidates) {
      if (typeof candidate === 'string' && candidate.trim()) {
        return candidate.trim()
      }
    }
  }

  return getFallbackResponse(prompt)
}

function responseUsedFallback(response: unknown) {
  return Boolean(
    response &&
    typeof response === 'object' &&
    (response as Record<string, unknown>).fallback === true
  )
}

function isTimeoutError(error: unknown) {
  return error instanceof Error && error.name === 'AbortError'
}

export function AIChatbot({
  onClose,
}: AIChatbotProps) {
  const [messages, setMessages] = useState<Message[]>(() => loadStoredMessages())
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [networkState, setNetworkState] = useState<'online' | 'fallback'>('online')

  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const activeAbortRef = useRef<AbortController | null>(null)

  const visibleMessages = useMemo(
    () => messages.slice(-80),
    [messages],
  )

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const persistable = messages.filter((message) => !message.isLoading)
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(persistable.slice(-80)))
  }, [messages])

  useEffect(() => {
    return () => {
      activeAbortRef.current?.abort()
    }
  }, [])

  const submitPrompt = useCallback(async (prompt: string) => {
    const trimmedInput = prompt.trim()

    if (!trimmedInput || isLoading) return

    const userMessage = createMessage('user', trimmedInput)
    const loadingMessage = createMessage('assistant', '', true)
    const history = messages
      .filter((message) => !message.isLoading && message.id !== 'welcome')
      .slice(-12)
      .map((message) => ({
        role: message.role,
        content: message.content,
      }))
    const controller = new AbortController()
    activeAbortRef.current?.abort()
    activeAbortRef.current = controller

    setMessages((prev) => [
      ...prev.filter((message) => !message.isLoading),
      userMessage,
      loadingMessage,
    ])

    setInput('')
    setIsLoading(true)

    const timeoutId = window.setTimeout(() => {
      controller.abort()
    }, REQUEST_TIMEOUT_MS)

    try {
      const response = await aiService.chatWithAI(
        trimmedInput,
        {
          context: 'smart_city_dashboard',
          userRole: 'admin',
          source: 'metrosphere_ai_assistant',
        },
        controller.signal,
        history,
      )

      const assistantMessage = normalizeAIResponse(response, trimmedInput)
      setNetworkState(responseUsedFallback(response) ? 'fallback' : 'online')

      setMessages((prev) => [
        ...prev.filter((message) => message.id !== loadingMessage.id),
        createMessage('assistant', assistantMessage),
      ])
    } catch (error) {
      const fallback = isTimeoutError(error)
        ? 'The AI backend did not respond in time. I switched to local command guidance so the assistant stays usable: check Command Center, verify live alerts, and run the relevant module scan before taking action.'
        : getFallbackResponse(trimmedInput)

      setNetworkState('fallback')

      setMessages((prev) => [
        ...prev.filter((message) => message.id !== loadingMessage.id),
        createMessage('assistant', fallback),
      ])
    } finally {
      window.clearTimeout(timeoutId)
      if (activeAbortRef.current === controller) {
        activeAbortRef.current = null
      }
      setIsLoading(false)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [isLoading, messages])

  const handleSendMessage = useCallback(async (
    e: FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault()
    await submitPrompt(input)
  }, [input, submitPrompt])

  const handleKeyDown = useCallback((
    e: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      void submitPrompt(input)
    }
  }, [input, submitPrompt])

  const handleQuickPrompt = useCallback((prompt: string) => {
    void submitPrompt(prompt)
  }, [submitPrompt])

  const toggleRecording = useCallback(() => {
    setIsRecording((prev) => !prev)
  }, [])

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
        scale: 0.96,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: 20,
      }}
      className="flex h-full w-full flex-col overflow-hidden rounded-3xl border border-cyan-500/20 bg-[#0b1120]/95 shadow-[0_0_40px_rgba(6,182,212,0.15)] backdrop-blur-2xl"
      role="dialog"
      aria-label="MetroSphere AI Assistant"
    >
      <div className="relative flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-5 py-4">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(34,211,238,0.08),transparent,rgba(167,139,250,0.08))]" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="relative">
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 18px rgba(34,211,238,0.18)',
                  '0 0 34px rgba(167,139,250,0.22)',
                  '0 0 18px rgba(34,211,238,0.18)',
                ],
              }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative"
            >
              <MetroSphereLogo
                animated={false}
                className="h-10 w-10"
              />
            </motion.div>

            <span className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#0b1120] ${
              networkState === 'online' ? 'bg-green-400' : 'bg-amber-400'
            }`} />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">
              MetroSphere AI
            </h2>

            <p className="text-xs text-gray-500">
              {networkState === 'online' ? 'Smart City Assistant' : 'Local fallback mode'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="relative z-10 rounded-xl p-2 text-gray-400 transition-all hover:bg-white/5 hover:text-white"
          aria-label="Close AI assistant"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 border-b border-white/10 bg-cyan-400/[0.025] px-4 py-3">
        <AssistantMetric icon={<Brain className="h-4 w-4" />} label="Neural" value={networkState === 'online' ? 'Synced' : 'Fallback'} />
        <AssistantMetric icon={<RadioTower className="h-4 w-4" />} label="Socket" value="Safe" />
        <AssistantMetric icon={<ShieldCheck className="h-4 w-4" />} label="State" value="Stable" />
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 scrollbar-thin scrollbar-thumb-cyan-500/20">
        <div className="space-y-5">
          <AnimatePresence initial={false}>
            {visibleMessages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </AnimatePresence>
        </div>

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-white/10 bg-white/[0.02] p-4">
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleQuickPrompt(prompt)}
              disabled={isLoading}
              className="shrink-0 rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1.5 text-xs font-medium text-cyan-100 transition hover:border-cyan-200/30 hover:bg-cyan-300/15 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSendMessage}
          className="flex items-center gap-3"
        >
          <button
            type="button"
            onClick={toggleRecording}
            className={`rounded-2xl p-3 transition-all duration-300 ${
              isRecording
                ? 'bg-red-500/20 text-red-400 shadow-lg shadow-red-500/20'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
            }`}
            aria-label={isRecording ? 'Stop voice capture' : 'Start voice capture'}
          >
            {isRecording ? (
              <Mic className="h-5 w-5" />
            ) : (
              <MicOff className="h-5 w-5" />
            )}
          </button>

          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about traffic, emergencies, analytics..."
              disabled={isLoading}
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-5 pr-11 text-sm text-white transition-all placeholder:text-gray-500 focus:border-cyan-500/40 focus:bg-white/[0.06] focus:outline-none disabled:cursor-wait disabled:opacity-80"
              aria-label="Message MetroSphere AI"
            />

            <Activity className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-400/60" />
          </div>

          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Send message"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
          </button>
        </form>
      </div>
    </motion.div>
  )
}

const MessageBubble = memo(function MessageBubble({
  message,
}: {
  message: Message
}) {
  const isUser = message.role === 'user'
  const timestamp = new Date(message.timestamp)

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: 0.2,
      }}
      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/20 to-purple-500/20">
          <Bot className="h-4 w-4 text-cyan-400" />
        </div>
      )}

      <div
        className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-lg ${
          isUser
            ? 'border border-cyan-500/20 bg-cyan-500/15 text-cyan-50'
            : 'border border-white/5 bg-white/[0.04] text-gray-300'
        }`}
      >
        {message.isLoading ? (
          <TypingIndicator />
        ) : (
          <p className="whitespace-pre-wrap">
            {message.content}
          </p>
        )}

        <div className="mt-2 text-[10px] text-gray-500">
          {Number.isNaN(timestamp.getTime())
            ? ''
            : timestamp.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
        </div>
      </div>

      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/20">
          <User className="h-4 w-4 text-blue-400" />
        </div>
      )}
    </motion.div>
  )
})

function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 text-gray-400">
      <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
      <span className="text-sm">Synthesizing response</span>
      <span className="flex gap-1">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            animate={{ opacity: [0.35, 1, 0.35], y: [0, -2, 0] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: dot * 0.12,
              ease: 'easeInOut',
            }}
            className="h-1.5 w-1.5 rounded-full bg-cyan-300"
          />
        ))}
      </span>
    </div>
  )
}

function AssistantMetric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.035] px-3 py-2">
      <div className="text-cyan-300">{icon}</div>
      <div className="min-w-0">
        <p className="truncate text-[10px] uppercase text-slate-500">{label}</p>
        <p className="truncate text-xs font-semibold text-white">{value}</p>
      </div>
      <Zap className="ml-auto hidden h-3.5 w-3.5 text-purple-300 sm:block" />
    </div>
  )
}
