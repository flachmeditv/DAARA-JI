import { createFileRoute } from '@tanstack/react-router'
import { useState, useRef, useEffect } from 'react'
import {
  Shield,
  CreditCard,
  Bell,
  MessageCircle,
  Globe,
  BookOpen,
  Star,
  Users,
  Clock,
  ChevronDown,
  X,
  Send,
  Menu,
  Check,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: DaaraJi,
})

// ─── Types ────────────────────────────────────────────────────────────────────

interface ChatMessage {
  id: number
  role: 'teacher' | 'student'
  name: string
  text: string
  time: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const COURSES = [
  {
    id: 1,
    title: 'Mathématiques Terminale',
    subject: 'Maths',
    tag: 'Terminale',
    duration: '48h',
    students: 1240,
    price: 15000,
    rating: 4.9,
    color: '#0099CC',
    emoji: '📐',
  },
  {
    id: 2,
    title: 'Français & Littérature Africaine',
    subject: 'Français',
    tag: 'Tous niveaux',
    duration: '36h',
    students: 980,
    price: 12000,
    rating: 4.8,
    color: '#E65C00',
    emoji: '📖',
  },
  {
    id: 3,
    title: 'Sciences Physiques — BAC',
    subject: 'Physique',
    tag: 'Terminale',
    duration: '52h',
    students: 756,
    price: 18000,
    rating: 4.7,
    color: '#29B6E8',
    emoji: '⚗️',
  },
  {
    id: 4,
    title: 'Histoire-Géographie Afrique',
    subject: 'Histoire',
    tag: '3ème',
    duration: '30h',
    students: 1120,
    price: 10000,
    rating: 4.9,
    color: '#7B5EA7',
    emoji: '🌍',
  },
  {
    id: 5,
    title: 'Informatique & Programmation',
    subject: 'Tech',
    tag: 'Lycée',
    duration: '40h',
    students: 890,
    price: 20000,
    rating: 4.8,
    color: '#00A86B',
    emoji: '💻',
  },
  {
    id: 6,
    title: 'Anglais — Conversation & Exam',
    subject: 'Anglais',
    tag: 'Tous niveaux',
    duration: '32h',
    students: 1450,
    price: 14000,
    rating: 4.9,
    color: '#D4A017',
    emoji: '🗣️',
  },
]

const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 1,
    role: 'teacher',
    name: 'Prof. Diallo',
    text: 'Bonjour à tous ! Aujourd\'hui nous allons revoir les équations du second degré. Avez-vous des questions sur le cours d\'hier ?',
    time: '09:00',
  },
  {
    id: 2,
    role: 'student',
    name: 'Aminata',
    text: 'Bonjour Professeur ! J\'ai du mal à comprendre comment trouver le discriminant quand a est négatif.',
    time: '09:02',
  },
  {
    id: 3,
    role: 'teacher',
    name: 'Prof. Diallo',
    text: 'Bonne question Aminata ! Le discriminant Δ = b² - 4ac fonctionne de la même façon quel que soit le signe de a. C\'est le signe de Δ qui détermine le nombre de solutions.',
    time: '09:03',
  },
  {
    id: 4,
    role: 'student',
    name: 'Mamadou',
    text: 'Merci Prof ! Est-ce qu\'on peut avoir un exemple avec des nombres concrets ?',
    time: '09:05',
  },
]

const TEACHER_REPLIES = [
  'Excellente question ! Voici un exemple : pour x² - 5x + 6 = 0, Δ = 25 - 24 = 1 > 0, donc deux solutions réelles.',
  'Très bien observé ! N\'oubliez pas de vérifier vos solutions en les réintroduisant dans l\'équation.',
  'Je vous encourage à pratiquer avec les exercices du chapitre 4. La répétition est la clé de la réussite !',
  'Bonne réflexion ! Ce concept est fondamental pour comprendre les fonctions du second degré.',
  'Parfait ! Vous progressez très bien. Continuez comme ça et vous serez prêts pour le BAC.',
  'Rappel : notre prochain live est demain à 18h. Préparez vos questions !',
]

// ─── Main Component ────────────────────────────────────────────────────────────

function DaaraJi() {
  const [authModal, setAuthModal] = useState<'login' | 'register' | null>(null)
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT)
  const [chatInput, setChatInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages, isTyping])

  function openAuth(tab: 'login' | 'register') {
    setAuthTab(tab)
    setAuthModal(tab)
  }

  function sendMessage() {
    if (!chatInput.trim()) return
    const now = new Date()
    const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    const newMsg: ChatMessage = {
      id: Date.now(),
      role: 'student',
      name: 'Vous',
      text: chatInput.trim(),
      time,
    }
    setChatMessages((prev) => [...prev, newMsg])
    setChatInput('')
    setIsTyping(true)
    setTimeout(() => {
      const reply = TEACHER_REPLIES[Math.floor(Math.random() * TEACHER_REPLIES.length)]
      const replyTime = new Date()
      const rt = `${replyTime.getHours().toString().padStart(2, '0')}:${replyTime.getMinutes().toString().padStart(2, '0')}`
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'teacher',
          name: 'Prof. Diallo',
          text: reply,
          time: rt,
        },
      ])
      setIsTyping(false)
    }, 1800)
  }

  return (
    <div className="min-h-screen" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* ── Nav ── */}
      <nav className="nav-fixed shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-lg font-bold"
              style={{ background: 'linear-gradient(135deg, #0099CC, #29B6E8)' }}
            >
              D
            </div>
            <span
              className="text-xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: '#0099CC' }}
            >
              DAARA-JI
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-[#0099CC] transition-colors">Fonctionnalités</a>
            <a href="#courses" className="hover:text-[#0099CC] transition-colors">Cours</a>
            <a href="#community" className="hover:text-[#0099CC] transition-colors">Communauté</a>
            <a href="#pricing" className="hover:text-[#0099CC] transition-colors">Tarifs</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => openAuth('login')}
              className="daara-btn-outline px-5 py-2 text-sm"
            >
              Connexion
            </button>
            <button
              onClick={() => openAuth('register')}
              className="daara-btn-primary px-5 py-2 text-sm"
            >
              S'inscrire
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenu && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
            {['Fonctionnalités', 'Cours', 'Communauté', 'Tarifs'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-sm font-medium text-gray-600 hover:text-[#0099CC] py-1"
                onClick={() => setMobileMenu(false)}
              >
                {item}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => { openAuth('login'); setMobileMenu(false) }}
                className="daara-btn-outline flex-1 py-2 text-sm"
              >
                Connexion
              </button>
              <button
                onClick={() => { openAuth('register'); setMobileMenu(false) }}
                className="daara-btn-primary flex-1 py-2 text-sm"
              >
                S'inscrire
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer for fixed nav */}
      <div className="h-16" />

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden py-24 px-4"
        style={{
          background: 'linear-gradient(160deg, #E8F7FC 0%, #F0F9FF 40%, #FAFCFF 100%)',
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute top-[-80px] right-[-80px] w-72 h-72 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #29B6E8, #0099CC)' }}
        />
        <div
          className="absolute bottom-[-60px] left-[-60px] w-48 h-48 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #56CCF2, #29B6E8)' }}
        />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
            style={{ background: 'rgba(0,153,204,0.1)', color: '#0099CC' }}
          >
            🌍 La plateforme éducative africaine
          </span>

          <h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif", color: '#0A2540' }}
          >
            Apprendre,{' '}
            <span className="daara-gradient-text">partout,</span>
            <br />
            ensemble.
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            DAARA-JI connecte élèves et enseignants à travers l'Afrique avec des cours de qualité,
            des outils modernes et un contenu adapté aux réalités locales.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => openAuth('register')}
              className="daara-btn-primary px-8 py-3.5 text-base inline-flex items-center gap-2"
            >
              Commencer gratuitement <Star size={16} />
            </button>
            <a
              href="#courses"
              className="daara-btn-outline px-8 py-3.5 text-base inline-flex items-center gap-2"
            >
              Voir les cours <ChevronDown size={16} />
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            {[
              { value: '500+', label: 'Cours disponibles' },
              { value: '12k', label: 'Apprenants actifs' },
              { value: '98%', label: 'Taux de satisfaction' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-3xl md:text-4xl font-bold"
                  style={{ fontFamily: "'Playfair Display', serif", color: '#0099CC' }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ fontFamily: "'Playfair Display', serif", color: '#0A2540' }}
            >
              Tout ce dont vous avez besoin
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Une plateforme complète conçue pour l'Afrique, avec des outils modernes
              adaptés au contexte local.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Shield size={28} />,
                title: 'Authentification sécurisée',
                desc: 'Connexion sécurisée avec email, Google ou numéro de téléphone. Vos données sont protégées.',
                color: '#0099CC',
                bg: '#E8F7FC',
              },
              {
                icon: <CreditCard size={28} />,
                title: 'Paiement en ligne',
                desc: 'Payez en FCFA via Mobile Money (Orange, Wave, MTN) ou carte bancaire. Simple et sécurisé.',
                color: '#E65C00',
                bg: '#FFF3ED',
              },
              {
                icon: <Bell size={28} />,
                title: 'Notifications push',
                desc: 'Recevez des alertes pour les nouveaux cours, devoirs et messages de vos enseignants.',
                color: '#7B5EA7',
                bg: '#F3EEF9',
              },
              {
                icon: <MessageCircle size={28} />,
                title: 'Chat & messagerie',
                desc: 'Discutez en temps réel avec vos enseignants et camarades. Posez vos questions directement.',
                color: '#29B6E8',
                bg: '#E8F7FC',
              },
              {
                icon: <Globe size={28} />,
                title: 'Web & mobile',
                desc: 'Apprenez depuis votre ordinateur, tablette ou smartphone. L\'application fonctionne hors ligne.',
                color: '#00A86B',
                bg: '#E8F5F0',
              },
              {
                icon: <BookOpen size={28} />,
                title: 'Contenu local africain',
                desc: 'Cours rédigés par des enseignants africains, avec des exemples et références culturelles locales.',
                color: '#D4A017',
                bg: '#FDF6E3',
              },
            ].map((f) => (
              <div key={f.title} className="daara-card p-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: f.bg, color: f.color }}
                >
                  {f.icon}
                </div>
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", color: '#0A2540' }}
                >
                  {f.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Courses ── */}
      <section id="courses" className="py-20 px-4" style={{ background: '#F0F9FF' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ fontFamily: "'Playfair Display', serif", color: '#0A2540' }}
            >
              Catalogue de cours
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Des cours de qualité, créés par les meilleurs enseignants d'Afrique francophone.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.map((course) => (
              <div key={course.id} className="daara-card overflow-hidden">
                {/* Thumbnail */}
                <div
                  className="h-36 flex items-center justify-center text-5xl"
                  style={{
                    background: `linear-gradient(135deg, ${course.color}22, ${course.color}44)`,
                  }}
                >
                  {course.emoji}
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                      style={{
                        background: `${course.color}18`,
                        color: course.color,
                      }}
                    >
                      {course.subject}
                    </span>
                    <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-0.5 rounded-full">
                      {course.tag}
                    </span>
                  </div>
                  <h3
                    className="font-semibold text-base mb-3 text-gray-800"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {course.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Clock size={13} /> {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={13} /> {course.students.toLocaleString('fr-FR')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star size={13} className="text-yellow-400 fill-yellow-400" />
                      {course.rating}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg" style={{ color: '#0099CC' }}>
                      {course.price.toLocaleString('fr-FR')} FCFA
                    </span>
                    <button
                      onClick={() => openAuth('register')}
                      className="daara-btn-primary px-4 py-1.5 text-sm"
                    >
                      S'inscrire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button className="daara-btn-outline px-8 py-3 text-sm">
              Voir tous les cours (500+)
            </button>
          </div>
        </div>
      </section>

      {/* ── Community Chat ── */}
      <section id="community" className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ fontFamily: "'Playfair Display', serif", color: '#0A2540' }}
            >
              Apprenez en communauté
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Interagissez directement avec vos enseignants et camarades dans des espaces de discussion dédiés.
            </p>
          </div>

          <div
            className="rounded-2xl overflow-hidden shadow-xl border"
            style={{ borderColor: 'rgba(0,153,204,0.15)' }}
          >
            {/* Chat header */}
            <div
              className="px-6 py-4 flex items-center gap-3"
              style={{ background: 'linear-gradient(135deg, #0099CC, #29B6E8)' }}
            >
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
                M
              </div>
              <div>
                <div className="text-white font-semibold text-sm">Maths — Terminale S</div>
                <div className="text-white/70 text-xs">Prof. Diallo · 124 élèves</div>
              </div>
              <div className="ml-auto flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-white/80 text-xs">En ligne</span>
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-5 space-y-4" style={{ background: '#F8FCFF' }}>
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.role === 'student' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold"
                    style={{
                      background:
                        msg.role === 'teacher'
                          ? 'linear-gradient(135deg, #0099CC, #29B6E8)'
                          : '#56CCF2',
                    }}
                  >
                    {msg.name[0]}
                  </div>
                  <div className={`max-w-xs md:max-w-sm ${msg.role === 'student' ? 'items-end' : 'items-start'} flex flex-col`}>
                    <span className="text-xs text-gray-400 mb-1 px-1">
                      {msg.name} · {msg.time}
                    </span>
                    <div
                      className={`px-4 py-2.5 text-sm leading-relaxed ${
                        msg.role === 'teacher' ? 'chat-bubble-teacher' : 'chat-bubble-student'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: 'linear-gradient(135deg, #0099CC, #29B6E8)' }}
                  >
                    P
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-xs text-gray-400 mb-1 px-1">Prof. Diallo · en train d'écrire…</span>
                    <div className="chat-bubble-teacher px-4 py-2.5 text-sm">
                      <span className="flex gap-1 items-center">
                        <span className="animate-bounce">·</span>
                        <span className="animate-bounce" style={{ animationDelay: '0.15s' }}>·</span>
                        <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>·</span>
                      </span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 bg-white border-t flex gap-3 items-center">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Posez votre question au professeur…"
                className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none border focus:border-[#0099CC] transition-colors"
                style={{ borderColor: 'rgba(0,153,204,0.2)' }}
              />
              <button
                onClick={sendMessage}
                disabled={!chatInput.trim()}
                className="daara-btn-primary w-10 h-10 rounded-xl flex items-center justify-center disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-20 px-4" style={{ background: '#F0F9FF' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ fontFamily: "'Playfair Display', serif", color: '#0A2540' }}
            >
              Des tarifs adaptés à tous
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Commencez gratuitement, évoluez selon vos besoins. Paiement en FCFA via Mobile Money.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Gratuit */}
            <div className="daara-card p-7 flex flex-col">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Gratuit
              </div>
              <div
                className="text-4xl font-bold mb-1"
                style={{ fontFamily: "'Playfair Display', serif", color: '#0A2540' }}
              >
                0 FCFA
              </div>
              <div className="text-gray-400 text-sm mb-6">Pour toujours</div>
              <ul className="space-y-3 flex-1 mb-8">
                {[
                  '5 cours gratuits par mois',
                  'Accès aux cours d\'introduction',
                  'Forum communautaire',
                  'Application mobile',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                    <Check size={15} className="mt-0.5 flex-shrink-0 text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => openAuth('register')}
                className="daara-btn-outline w-full py-3 text-sm"
              >
                Commencer gratuitement
              </button>
            </div>

            {/* Premium */}
            <div
              className="rounded-2xl p-7 flex flex-col shadow-2xl relative overflow-hidden"
              style={{ background: 'linear-gradient(160deg, #0099CC, #29B6E8)', color: 'white' }}
            >
              <div
                className="absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full"
                style={{ background: 'rgba(255,255,255,0.2)' }}
              >
                Populaire
              </div>
              <div className="text-sm font-semibold uppercase tracking-wider mb-2 text-white/80">
                Premium
              </div>
              <div className="text-4xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                5 000 FCFA
              </div>
              <div className="text-white/70 text-sm mb-6">par mois</div>
              <ul className="space-y-3 flex-1 mb-8">
                {[
                  'Cours illimités',
                  'Téléchargement hors ligne',
                  'Chat direct avec les profs',
                  'Certificats de réussite',
                  'Support prioritaire',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/90">
                    <Check size={15} className="mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => openAuth('register')}
                className="w-full py-3 text-sm rounded-xl font-semibold bg-white transition-opacity hover:opacity-90"
                style={{ color: '#0099CC' }}
              >
                S'abonner maintenant
              </button>
            </div>

            {/* École */}
            <div className="daara-card p-7 flex flex-col">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                École
              </div>
              <div
                className="text-4xl font-bold mb-1"
                style={{ fontFamily: "'Playfair Display', serif", color: '#0A2540' }}
              >
                Sur devis
              </div>
              <div className="text-gray-400 text-sm mb-6">Tarif personnalisé</div>
              <ul className="space-y-3 flex-1 mb-8">
                {[
                  'Nombre d\'élèves illimité',
                  'Tableau de bord directeur',
                  'Rapports & statistiques',
                  'Formation des enseignants',
                  'Support dédié 24/7',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                    <Check size={15} className="mt-0.5 flex-shrink-0 text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className="daara-btn-primary w-full py-3 text-sm">
                Contacter l'équipe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#0A2540] text-white py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-lg font-bold"
                  style={{ background: 'linear-gradient(135deg, #0099CC, #29B6E8)' }}
                >
                  D
                </div>
                <span
                  className="text-xl font-bold"
                  style={{ fontFamily: "'Playfair Display', serif", color: '#56CCF2' }}
                >
                  DAARA-JI
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                La plateforme éducative africaine qui connecte apprenants et enseignants
                à travers l'Afrique francophone.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4 text-white/80 uppercase tracking-wider">Plateforme</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#courses" className="hover:text-[#56CCF2] transition-colors">Cours</a></li>
                <li><a href="#features" className="hover:text-[#56CCF2] transition-colors">Fonctionnalités</a></li>
                <li><a href="#pricing" className="hover:text-[#56CCF2] transition-colors">Tarifs</a></li>
                <li><a href="#community" className="hover:text-[#56CCF2] transition-colors">Communauté</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4 text-white/80 uppercase tracking-wider">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>contact@daara-ji.com</li>
                <li>+221 77 000 0000</li>
                <li>Dakar, Sénégal</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 text-center text-sm text-gray-500">
            © 2026 DAARA-JI. Tous droits réservés. · Fait avec ❤️ en Afrique
          </div>
        </div>
      </footer>

      {/* ── Auth Modal ── */}
      {authModal && (
        <div className="modal-overlay" onClick={() => setAuthModal(null)}>
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div
              className="px-6 py-5 flex items-center justify-between"
              style={{ background: 'linear-gradient(135deg, #0099CC, #29B6E8)' }}
            >
              <div>
                <div
                  className="text-white text-xl font-bold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  DAARA-JI
                </div>
                <div className="text-white/80 text-sm">
                  {authTab === 'login' ? 'Bon retour parmi nous !' : 'Rejoignez la communauté'}
                </div>
              </div>
              <button onClick={() => setAuthModal(null)} className="text-white/80 hover:text-white">
                <X size={22} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b">
              {(['login', 'register'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setAuthTab(tab)}
                  className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                    authTab === tab
                      ? 'border-b-2 text-[#0099CC]'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                  style={authTab === tab ? { borderColor: '#0099CC' } : {}}
                >
                  {tab === 'login' ? 'Connexion' : 'Inscription'}
                </button>
              ))}
            </div>

            <div className="p-6 space-y-4">
              {/* Google sign-in */}
              <button className="w-full py-3 border border-gray-200 rounded-xl text-sm font-medium flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors">
                <svg width="18" height="18" viewBox="0 0 18 18">
                  <path fill="#4285F4" d="M17.64 9.2a10.34 10.34 0 00-.16-1.84H9v3.48h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
                  <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.26c-.81.54-1.84.86-3.05.86-2.34 0-4.33-1.58-5.04-3.71H.96v2.33A9 9 0 009 18z" />
                  <path fill="#FBBC05" d="M3.96 10.71A5.41 5.41 0 013.68 9c0-.6.1-1.17.28-1.71V4.96H.96A9 9 0 000 9c0 1.45.35 2.82.96 4.04l3-2.33z" />
                  <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.34l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 00.96 4.96l3 2.33C4.67 5.16 6.66 3.58 9 3.58z" />
                </svg>
                Continuer avec Google
              </button>

              <div className="flex items-center gap-3">
                <div className="flex-1 border-t border-gray-200" />
                <span className="text-xs text-gray-400">ou</span>
                <div className="flex-1 border-t border-gray-200" />
              </div>

              {authTab === 'register' && (
                <input
                  type="text"
                  placeholder="Nom complet"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#0099CC] transition-colors"
                />
              )}
              <input
                type="email"
                placeholder="Adresse email"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#0099CC] transition-colors"
              />
              <input
                type="password"
                placeholder="Mot de passe"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#0099CC] transition-colors"
              />

              {authTab === 'login' && (
                <div className="text-right">
                  <a href="#" className="text-xs text-[#0099CC] hover:underline">
                    Mot de passe oublié ?
                  </a>
                </div>
              )}

              <button className="daara-btn-primary w-full py-3 text-sm">
                {authTab === 'login' ? 'Se connecter' : "Créer mon compte"}
              </button>

              {authTab === 'register' && (
                <p className="text-xs text-gray-400 text-center">
                  En vous inscrivant, vous acceptez nos{' '}
                  <a href="#" className="text-[#0099CC] hover:underline">
                    conditions d'utilisation
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
