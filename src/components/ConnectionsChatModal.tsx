import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  MessageSquare,
  User,
  Shield,
  Clock,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  CheckCheck,
  ArrowLeft,
  Search,
  Phone,
  Video
} from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { UserEntity, USER_ROLES } from '../types';

export const ConnectionsChatModal: React.FC = () => {
  const {
    currentUser,
    allUsers,
    chatMessages,
    activeChatPartner,
    closeChat,
    openChat,
    sendMessage
  } = useCollege();

  const [inputMessage, setInputMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Filter possible chat partners (exclude current user)
  const directory = allUsers.filter(
    (u) =>
      u.id !== currentUser?.id &&
      (u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.role.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Get conversation messages between current user and active partner
  const currentConversation = chatMessages.filter(
    (msg) =>
      (msg.senderId === currentUser?.id && msg.receiverId === activeChatPartner?.id) ||
      (msg.senderId === activeChatPartner?.id && msg.receiverId === currentUser?.id)
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentConversation.length]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim()) return;
    sendMessage(inputMessage);
    setInputMessage('');
  };

  // Backward navigation handler
  const handleGoBackToContacts = () => {
    // Unset active chat partner to return to contacts directory
    openChat(null as any);
  };

  const quickPrompts = [
    'Please review the attendance records.',
    'Regarding the lab submission deadline...',
    'Is the exam hall ticket approved?',
    'Thank you, will update immediately.'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-md">
      <div className="neu-card rounded-3xl w-full max-w-4xl h-[640px] max-h-[92vh] flex flex-col md:flex-row overflow-hidden shadow-2xl">
        {/* Left Sidebar: Role-based Directory (Hidden on mobile if a partner is active) */}
        <div
          className={`w-full md:w-80 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800/80 flex flex-col ${
            activeChatPartner ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Header */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl neu-pill flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 dark:text-white text-sm">Connections</h3>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Campus directory & chat</p>
              </div>
            </div>
            <button
              onClick={closeChat}
              className="neu-btn p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-2xl transition-all cursor-pointer"
              title="Close Chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Search Contacts */}
          <div className="p-3 border-b border-slate-200 dark:border-slate-800/80">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search faculty or students..."
                className="w-full pl-9 pr-3 py-2 rounded-2xl neu-input text-xs"
              />
            </div>
          </div>

          {/* Directory List */}
          <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
            <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-3 py-1">
              Select Contact ({directory.length})
            </p>
            {directory.map((user) => {
              const isSelected = activeChatPartner?.id === user.id;
              const lastMsg = chatMessages
                .filter(
                  (m) =>
                    (m.senderId === user.id && m.receiverId === currentUser?.id) ||
                    (m.senderId === currentUser?.id && m.receiverId === user.id)
                )
                .slice(-1)[0];

              return (
                <button
                  key={user.id}
                  onClick={() => openChat(user)}
                  className={`w-full text-left p-3 rounded-2xl flex items-center space-x-3 transition-all cursor-pointer ${
                    isSelected
                      ? 'neu-inset text-indigo-600 dark:text-indigo-300 font-semibold'
                      : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="relative">
                    <div className="w-10 h-10 rounded-2xl neu-pill flex items-center justify-center font-black text-sm text-indigo-600 dark:text-indigo-300">
                      {user.avatarInitials}
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-slate-100 dark:ring-slate-900 shadow-[0_0_6px_#10b981]" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold truncate text-slate-800 dark:text-white">
                        {user.name}
                      </span>
                      <span className="text-[9px] px-2 py-0.5 rounded-full neu-pill font-bold text-indigo-600 dark:text-indigo-400">
                        {user.role}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {lastMsg ? lastMsg.message : `${user.department} • ${user.section || user.year}`}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Main Chat Area (Active conversation or empty state) */}
        <div
          className={`flex-1 flex flex-col ${
            !activeChatPartner ? 'hidden md:flex' : 'flex'
          }`}
        >
          {activeChatPartner ? (
            <>
              {/* Active Chat Header with Backward Button */}
              <div className="p-3.5 sm:p-4 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center space-x-2.5 sm:space-x-3">
                  {/* Backward Navigation Button */}
                  <button
                    onClick={handleGoBackToContacts}
                    className="neu-btn p-2 rounded-2xl text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200 transition-all cursor-pointer flex items-center space-x-1"
                    title="Back to Contact Directory"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="hidden sm:inline text-xs font-bold">Back</span>
                  </button>

                  <div className="w-10 h-10 rounded-2xl neu-pill flex items-center justify-center font-black text-indigo-600 dark:text-indigo-300 shrink-0">
                    {activeChatPartner.avatarInitials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-bold text-slate-800 dark:text-white text-sm truncate">
                        {activeChatPartner.name}
                      </h4>
                      <span className="text-[10px] px-2 py-0.5 rounded-full neu-pill text-indigo-600 dark:text-indigo-400 font-bold shrink-0">
                        {activeChatPartner.role}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {activeChatPartner.department} • {activeChatPartner.registerNumber}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={closeChat}
                    className="neu-btn p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-2xl transition-all cursor-pointer"
                    title="Close Chat"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Chat Messages Feed */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {currentConversation.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center p-6 space-y-2">
                    <div className="w-14 h-14 rounded-3xl neu-inset flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <MessageSquare className="w-7 h-7" />
                    </div>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                      Direct Academic Channel with {activeChatPartner.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm">
                      Send messages, ask doubts, discuss attendance, or coordinate coursework directly.
                    </p>
                  </div>
                ) : (
                  currentConversation.map((msg) => {
                    const isMe = msg.senderId === currentUser?.id;
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-xs shadow-sm ${
                            isMe
                              ? 'neu-btn-primary rounded-br-none'
                              : 'neu-inset rounded-bl-none text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <p className="leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                        </div>
                        <div className="flex items-center space-x-1 mt-1 px-1">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                            {msg.timestamp}
                          </span>
                          {isMe && <CheckCheck className="w-3 h-3 text-indigo-500" />}
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompts Bar */}
              <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800/80 flex items-center space-x-2 overflow-x-auto">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold shrink-0">
                  Quick:
                </span>
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => sendMessage(prompt)}
                    className="text-[11px] whitespace-nowrap px-3 py-1.5 rounded-xl neu-btn text-slate-700 dark:text-slate-300 hover:text-indigo-600 transition-all cursor-pointer font-medium"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Message Input Box */}
              <form
                onSubmit={handleSend}
                className="p-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center space-x-2"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={`Message ${activeChatPartner.name}...`}
                  className="flex-1 px-4 py-2.5 rounded-2xl neu-input text-xs"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim()}
                  className="neu-btn-primary p-3 rounded-2xl disabled:opacity-40 disabled:pointer-events-none cursor-pointer shadow-md"
                  title="Send Message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-3xl neu-inset flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <MessageSquare className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-800 dark:text-white">Select a Connection</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                  Choose a faculty member, student, or department coordinator from the list on the left to start a direct academic conversation.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

