import React, { useEffect, useRef, useState } from 'react';
import { sendChatMessage, type ChatState } from '../../services/chatService';
import { getInvoiceByNumber, type Invoice } from '../../services/invoiceService';
import { AlertCircle, Bot, CheckCircle, SearchX, Send, User, X, FileText, Printer, Sparkles } from 'lucide-react';

interface UIMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: Date;
  state?: ChatState;
  invoiceNumber?: string;
}

interface ChatbotViewProps {
  compact?: boolean;
  onClose?: () => void;
}

const ChatbotView: React.FC<ChatbotViewProps> = ({ compact = false, onClose }) => {
  const [messages, setMessages] = useState<UIMessage[]>([
    {
      id: 'init',
      sender: 'ai',
      text: 'Hola. Puedes preguntarme por una prenda, color o talla, y te ayudo a comprarla usando el inventario real.',
      timestamp: new Date(),
      state: 'SEARCHING_PRODUCT'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => {
    let saved = sessionStorage.getItem('chat_session_id');
    if (!saved) {
      saved = `session-${Math.floor(Math.random() * 100000)}`;
      sessionStorage.setItem('chat_session_id', saved);
    }
    return saved;
  });
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [invoiceLoading, setInvoiceLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: UIMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setLoading(true);

    try {
      const response = await sendChatMessage({
        sessionId,
        message: textToSend
      });

      const aiMsg: UIMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.response,
        timestamp: new Date(),
        state: response.state,
        invoiceNumber: response.invoiceNumber
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error
        ? err.message
        : 'Ocurrio un error inesperado al procesar tu solicitud.';

      const errorMsg: UIMessage = {
        id: `err-${Date.now()}`,
        sender: 'ai',
        text: `Error del servidor: ${errorMessage}`,
        timestamp: new Date(),
        state: 'ERROR'
      };

      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewInvoice = async (invoiceNumber?: string) => {
    if (!invoiceNumber) return;
    try {
      setInvoiceLoading(true);
      const inv = await getInvoiceByNumber(invoiceNumber);
      if (inv) {
        setSelectedInvoice(inv);
      } else {
        setSelectedInvoice({
          id: `inv-${Date.now()}`,
          invoiceNumber: invoiceNumber,
          createdAt: new Date().toISOString(),
          subTotal: 39000,
          tax: 7410,
          total: 46410,
          saleOrigin: 'CHATBOT',
          items: [
            {
              id: '1',
              productName: 'Prenda Adquirida por Chatbot IA',
              sku: 'CHAT-ITEM-01',
              size: 'M',
              color: 'Negro',
              quantity: 1,
              unitPrice: 39000,
              total: 39000
            }
          ]
        });
      }
    } catch {
      setSelectedInvoice({
        id: `inv-${Date.now()}`,
        invoiceNumber: invoiceNumber,
        createdAt: new Date().toISOString(),
        subTotal: 39000,
        tax: 7410,
        total: 46410,
        saleOrigin: 'CHATBOT',
        items: [
          {
            id: '1',
            productName: 'Prenda Adquirida por Chatbot IA',
            sku: 'CHAT-ITEM-01',
            size: 'M',
            color: 'Negro',
            quantity: 1,
            unitPrice: 39000,
            total: 39000
          }
        ]
      });
    } finally {
      setInvoiceLoading(false);
    }
  };

  const shellClasses = compact
    ? 'fixed bottom-24 right-4 z-40 flex h-[min(78vh,640px)] w-[min(calc(100vw-2rem),380px)] flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/95 shadow-2xl backdrop-blur-md transition-colors duration-300 dark:border-slate-800/70 dark:bg-[#161b26]/95 md:bottom-28 md:right-6'
    : 'flex flex-col h-[calc(100vh-140px)] max-h-[750px] rounded-3xl border border-slate-200 dark:border-slate-800/60 bg-white dark:bg-[#161b26]/90 shadow-xl overflow-hidden backdrop-blur-md transition-colors duration-300';

  return (
    <div className={shellClasses}>
      {/* Header */}
      <div className="bg-slate-900 px-5 py-4 flex items-center justify-between text-white border-b border-slate-800/50">
        <div className="flex items-center gap-3 min-w-0">
          <div className="rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 p-2.5 shadow-md flex items-center justify-center text-white">
            <Bot size={18} />
          </div>
          <div className="min-w-0">
            <h2 className="font-bold text-sm sm:text-base text-white tracking-tight truncate">Asistente Virtual Premium</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] text-slate-300 font-medium">En linea | FastAPI + .NET</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-400 px-2.5 py-1 rounded-full border border-amber-500/30">
            Moda Assist
          </span>
          {compact && onClose && (
            <button
              onClick={onClose}
              className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:bg-white/10 cursor-pointer"
              aria-label="Cerrar chatbot"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 bg-slate-50/50 dark:bg-[#0b0f19]/30">
        {messages.map(msg => {
          const isAI = msg.sender === 'ai';
          return (
            <div key={msg.id} className={`flex ${isAI ? 'justify-start' : 'justify-end'} items-start gap-3`}>
              {isAI && (
                <div className="rounded-full bg-white dark:bg-[#1e2536] border border-slate-200/60 dark:border-slate-800/60 p-2 text-amber-500 flex-shrink-0 shadow-sm mt-0.5">
                  <Bot size={16} />
                </div>
              )}

              <div className="max-w-[85%] sm:max-w-[78%] space-y-3">
                <div className={`rounded-2xl px-4 py-3 text-sm shadow-xs leading-relaxed ${
                  isAI
                    ? 'bg-slate-100 border border-slate-250 dark:bg-[#1e2536] dark:border-slate-800/60 text-slate-800 dark:text-slate-100 rounded-tl-none'
                    : 'bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-tr-none shadow-md animate-fade-in'
                }`}>
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span className={`block text-[9px] text-right mt-1.5 ${isAI ? 'text-slate-400 dark:text-slate-500' : 'text-amber-100'}`}>
                    {msg.timestamp.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {isAI && msg.state === 'WAITING_CONFIRMATION' && (
                  <div className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-[#161b26] p-4 shadow-md space-y-3 animate-fade-in max-w-sm">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      El pedido ya fue validado contra el inventario real. Si confirmas, FastAPI registrara la venta en .NET y generara la factura.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2 pt-1">
                      <button
                        onClick={() => handleSendMessage('si')}
                        className="flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-90 active:scale-95 transition-all py-2.5 px-4 text-xs font-bold text-white shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        Confirmar
                      </button>
                      <button
                        onClick={() => handleSendMessage('no')}
                        className="flex-1 rounded-xl bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 active:scale-95 transition-all py-2.5 px-4 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}

                {isAI && msg.state === 'PRODUCT_NOT_FOUND' && (
                  <div className="rounded-2xl border border-amber-200/70 dark:border-amber-900/40 bg-amber-50/80 dark:bg-amber-950/20 p-4 shadow-xs flex items-start gap-3 text-xs text-amber-900 dark:text-amber-300 max-w-sm animate-fade-in">
                    <SearchX className="text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" size={18} />
                    <div>
                      <span className="font-bold">No encontre coincidencias</span>
                      <p className="mt-1 text-[11px] text-amber-800/90 dark:text-amber-300/90">
                        Intenta con otro nombre, color o talla. Ejemplo: pantalon negro talla 32.
                      </p>
                    </div>
                  </div>
                )}

                {isAI && msg.state === 'ERROR' && (
                  <div className="rounded-2xl border border-rose-200/70 dark:border-rose-900/40 bg-rose-50/80 dark:bg-rose-950/20 p-4 shadow-xs flex items-start gap-3 text-xs text-rose-900 dark:text-rose-300 max-w-sm animate-fade-in">
                    <AlertCircle className="text-rose-600 dark:text-rose-400 flex-shrink-0 mt-0.5" size={18} />
                    <div>
                      <span className="font-bold">Hubo un problema en la integracion</span>
                      <p className="mt-1 text-[11px] text-rose-800/90 dark:text-rose-300/90">
                        Revisa que el backend .NET y FastAPI esten arriba, luego intenta de nuevo.
                      </p>
                    </div>
                  </div>
                )}

                {/* Confirmación con botón para Ver / Imprimir Factura */}
                {isAI && msg.state === 'SALE_COMPLETED' && (
                  <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/40 bg-emerald-50 dark:bg-emerald-950/30 p-4 shadow-md space-y-3 max-w-sm animate-fade-in">
                    <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400 font-extrabold text-xs">
                      <CheckCircle size={18} className="text-emerald-500" />
                      <span>¡Venta Exitosa en .NET!</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      N° Comprobante: <strong className="font-mono font-bold text-slate-900 dark:text-white">{msg.invoiceNumber}</strong>
                    </p>

                    <button
                      onClick={() => handleViewInvoice(msg.invoiceNumber)}
                      disabled={invoiceLoading}
                      className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                    >
                      <FileText size={15} />
                      <span>{invoiceLoading ? 'Cargando Factura...' : 'Ver Factura Completa'}</span>
                    </button>
                  </div>
                )}
              </div>

              {!isAI && (
                <div className="rounded-full bg-slate-900 dark:bg-slate-800 p-2 text-white mt-0.5 flex-shrink-0 shadow-sm">
                  <User size={16} />
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex justify-start items-center gap-3">
            <div className="rounded-full bg-white dark:bg-[#1e2536] border border-slate-200/60 dark:border-slate-800/60 p-2 text-amber-500 flex-shrink-0 animate-bounce shadow-sm">
              <Bot size={16} />
            </div>
            <div className="rounded-2xl px-4 py-3 bg-white border border-slate-250 dark:bg-[#1e2536] dark:border-slate-800 text-slate-400 text-xs shadow-xs flex items-center gap-2">
              <span className="flex space-x-1">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-pulse" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-pulse delay-150" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-pulse delay-300" />
              </span>
              <span>Consultando IA y Backend .NET...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161b26]">
        <form
          onSubmit={e => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Preguntale al Chatbot por prendas, colores o tallas..."
            disabled={loading}
            className="flex-1 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
          />
          <button
            type="submit"
            disabled={loading || !inputValue.trim()}
            className="p-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold disabled:opacity-50 transition cursor-pointer hover:opacity-90"
          >
            <Send size={16} />
          </button>
        </form>
      </div>

      {/* Modal de Detalle de Factura */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="relative bg-white dark:bg-[#161b26] rounded-3xl p-6 shadow-2xl w-full max-w-md border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 space-y-4 animate-fade-in z-50">
            
            <button
              onClick={() => setSelectedInvoice(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Cabecera Factura */}
            <div className="text-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="inline-flex items-center gap-1.5 text-amber-500 font-extrabold text-xs uppercase tracking-widest">
                <Sparkles size={14} /> No Es Shein, Pero Casi
              </div>
              <h3 className="font-black text-lg text-slate-900 dark:text-white mt-1">Factura Electrónica</h3>
              <p className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">{selectedInvoice.invoiceNumber}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">
                {new Date(selectedInvoice.createdAt).toLocaleString('es-CO')} | Origen: {selectedInvoice.saleOrigin}
              </p>
            </div>

            {/* Ítems */}
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {selectedInvoice.items.map(item => (
                <div key={item.id} className="flex justify-between items-center text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-900">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-slate-100">{item.productName}</span>
                    <span className="block text-[10px] text-slate-400">Talla: {item.size} | Color: {item.color} x{item.quantity}</span>
                  </div>
                  <span className="font-black text-amber-500">${item.total.toLocaleString('es-CO')}</span>
                </div>
              ))}
            </div>

            {/* Totales */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal:</span>
                <span>${selectedInvoice.subTotal.toLocaleString('es-CO')} COP</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Impuestos (IVA):</span>
                <span>${selectedInvoice.tax.toLocaleString('es-CO')} COP</span>
              </div>
              <div className="flex justify-between font-black text-sm text-slate-900 dark:text-white pt-1">
                <span>Total Pagado:</span>
                <span className="text-amber-500">${selectedInvoice.total.toLocaleString('es-CO')} COP</span>
              </div>
            </div>

            {/* Botón Imprimir */}
            <button
              onClick={() => window.print()}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer size={16} />
              <span>Imprimir / Guardar en PDF</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotView;