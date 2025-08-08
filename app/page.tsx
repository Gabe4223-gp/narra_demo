'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Search, FileText, CreditCard, TrendingUp, CheckCircle, AlertTriangle, Play, Pause, SkipForward, SkipBack } from 'lucide-react'

const scenes = [
  {
    id: 'intro',
    title: 'Brand Introduction',
    duration: 8000
  },
  {
    id: 'dashboard',
    title: 'Dashboard Overview',
    duration: 10000
  },
  {
    id: 'tenant-management',
    title: 'Tenant Management',
    duration: 8000
  },
  {
    id: 'ai-scoring',
    title: 'AI Risk Scoring',
    duration: 10000
  },
  {
    id: 'invoice-management',
    title: 'Invoice Management',
    duration: 10000
  },
  {
    id: 'search',
    title: 'Search & Profiles',
    duration: 10000
  },
  {
    id: 'payments',
    title: 'Payment Matching',
    duration: 10000
  },
  {
    id: 'analytics',
    title: 'Analytics Overview',
    duration: 8000
  },
  {
    id: 'outro',
    title: 'Call to Action',
    duration: 6000
  }
]

export default function NarraDemo() {
  const [currentScene, setCurrentScene] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + (100 / (scenes[currentScene].duration / 100))
          if (newProgress >= 100) {
            if (currentScene < scenes.length - 1) {
              setCurrentScene(prev => prev + 1)
              return 0
            } else {
              setIsPlaying(false)
              return 100
            }
          }
          return newProgress
        })
      }, 100)
    }
    return () => clearInterval(interval)
  }, [isPlaying, currentScene])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'ArrowLeft') {
        prevScene()
      } else if (event.code === 'ArrowRight') {
        nextScene()
      } else if (event.code === 'Space') {
        event.preventDefault()
        togglePlay()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [currentScene])

  const nextScene = () => {
    if (currentScene < scenes.length - 1) {
      setCurrentScene(prev => prev + 1)
      setProgress(0)
    }
  }

  const prevScene = () => {
    if (currentScene > 0) {
      setCurrentScene(prev => prev - 1)
      setProgress(0)
    }
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
      {/* Controls - Hidden for clean presentation
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-4 bg-white/80 backdrop-blur-md rounded-full px-6 py-3 shadow-lg">
        <Button variant="ghost" size="sm" onClick={prevScene} disabled={currentScene === 0}>
          <SkipBack className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" onClick={togglePlay}>
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
        <Button variant="ghost" size="sm" onClick={nextScene} disabled={currentScene === scenes.length - 1}>
          <SkipForward className="w-4 h-4" />
        </Button>
        <div className="text-sm text-slate-600">
          {currentScene + 1} / {scenes.length}
        </div>
      </div>
      */}

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-slate-200 z-40">
        <div 
          className="h-full progress-bar transition-all duration-100 ease-linear bg-gradient-to-r from-blue-500 to-purple-600"
          style={{ width: `${(currentScene / scenes.length) * 100 + (progress / scenes.length)}%` }}
        />
      </div>

      {/* Scene Content */}
      <AnimatePresence mode="wait">
        {currentScene === 0 && <IntroScene key="intro" />}
        {currentScene === 1 && <DashboardScene key="dashboard" />}
        {currentScene === 2 && <TenantManagementScene key="tenant-management" />}
        {currentScene === 3 && <AIScoringScene key="ai-scoring" />}
        {currentScene === 4 && <InvoiceManagementScene key="invoice-management" />}
        {currentScene === 5 && <SearchScene key="search" />}
        {currentScene === 6 && <PaymentsScene key="payments" />}
        {currentScene === 7 && <AnalyticsScene key="analytics" />}
        {currentScene === 8 && <OutroScene key="outro" />}
      </AnimatePresence>
    </div>
  )
}

function IntroScene() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen text-center px-8"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mb-8"
      >
        {/* Logo */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-6"
        >
          <div className="w-48 h-48 mx-auto rounded-2xl flex items-center justify-center shadow-2xl">
            <img 
              src="/n-removebg-preview (1).png" 
              alt="Narra Logo" 
              className="w-40 h-40 object-contain"
            />
          </div>
        </motion.div>
        
        <div className="text-6xl font-bold mb-4 font-montserrat text-narra-blue">
          Narra
        </div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-xl text-slate-600 mb-8"
        >
          AI-Powered Screening, Built for Property Managers
        </motion.div>
      </motion.div>
      
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        className="text-2xl text-slate-800 max-w-2xl"
      >
        Property Made Easy
      </motion.div>
    </motion.div>
  )
}

function DashboardScene() {
  const [currentTenant, setCurrentTenant] = useState(0)
  const [showProfile, setShowProfile] = useState(false)
  
  const tenants = [
    { 
      name: 'Randy Manoloto', 
      address: '2416 S. Osmeña St, Makati',
      initials: 'RM',
      score: 88,
      risk: 'Medium',
      riskColor: 'bg-yellow-100 text-yellow-800',
      bio: 'Marketing Manager at TechCorp with 5 years experience. Reliable payment history.',
      creditScore: 720,
      evictionHistory: 'Clean - No evictions',
      criminalBackground: 'Clear - No criminal records',
      employment: 'TechCorp Manila - Marketing Manager, ₱85,000/month',
      gradient: 'from-blue-500 to-purple-500'
    },
    { 
      name: 'Mike Chen', 
      address: '2416 S. Osmeña St, Makati',
      initials: 'MC',
      score: 92,
      risk: 'Low',
      riskColor: 'bg-green-100 text-green-800',
      bio: 'Senior Software Engineer with excellent credit history and stable income.',
      creditScore: 785,
      evictionHistory: 'Clean - No evictions',
      criminalBackground: 'Clear - No criminal records',
      employment: 'ByteDance Philippines - Senior Engineer, ₱120,000/month',
      gradient: 'from-green-500 to-blue-500'
    },
    { 
      name: 'Lisa Garcia', 
      address: '2416 S. Osmeña St, Makati',
      initials: 'LG',
      score: 76,
      risk: 'Medium',
      riskColor: 'bg-orange-100 text-orange-800',
      bio: 'Freelance graphic designer with variable income but good rental history.',
      creditScore: 680,
      evictionHistory: 'Clean - No evictions',
      criminalBackground: 'Clear - No criminal records',
      employment: 'Freelance Designer - ₱65,000/month average',
      gradient: 'from-purple-500 to-pink-500'
    },
    { 
      name: 'David Lim', 
      address: '2416 S. Osmeña St, Makati',
      initials: 'DL',
      score: 94,
      risk: 'Low',
      riskColor: 'bg-green-100 text-green-800',
      bio: 'Finance Director with excellent income and spotless background.',
      creditScore: 810,
      evictionHistory: 'Clean - No evictions',
      criminalBackground: 'Clear - No criminal records',
      employment: 'Ayala Corporation - Finance Director, ₱150,000/month',
      gradient: 'from-indigo-500 to-cyan-500'
    },
    { 
      name: 'Anna Santos', 
      address: '2416 S. Osmeña St, Makati',
      initials: 'AS',
      score: 82,
      risk: 'Low',
      riskColor: 'bg-green-100 text-green-800',
      bio: 'Healthcare professional with stable income and good rental references.',
      creditScore: 750,
      evictionHistory: 'Clean - No evictions',
      criminalBackground: 'Clear - No criminal records',
      employment: 'Makati Medical Center - Registered Nurse, ₱75,000/month',
      gradient: 'from-rose-500 to-orange-500'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      if (!showProfile) {
        setCurrentTenant(prev => (prev + 1) % tenants.length)
      }
    }, 2500)
    return () => clearInterval(interval)
  }, [showProfile, tenants.length])

  const currentTenantData = tenants[currentTenant]

  if (showProfile) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center justify-center min-h-screen px-8"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="w-full max-w-4xl"
        >
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="flex items-center gap-4 mb-6"
          >
            <Button 
              variant="ghost" 
              onClick={() => setShowProfile(false)}
              className="text-blue-600 hover:text-blue-700 transition-colors duration-200"
            >
              ← Back to Dashboard
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5, type: "spring", damping: 25 }}
          >
            <Card className="p-8 shadow-2xl border-0 bg-white/95 backdrop-blur-md rounded-2xl overflow-hidden">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="flex items-center gap-6 mb-8"
              >
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.4, type: "spring", damping: 20 }}
                  className={`w-20 h-20 bg-gradient-to-br ${currentTenantData.gradient} rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg`}
                >
                  {currentTenantData.initials}
                </motion.div>
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                >
                  <h1 className="text-3xl font-bold text-slate-800">{currentTenantData.name}</h1>
                  <p className="text-slate-600 text-lg">{currentTenantData.address}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.7, duration: 0.3, type: "spring", damping: 15 }}
                      className="text-3xl font-bold text-blue-600"
                    >
                      {currentTenantData.score}
                    </motion.span>
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.8, duration: 0.3 }}
                    >
                      <Badge variant="secondary" className={currentTenantData.riskColor}>
                        {currentTenantData.risk} Risk
                      </Badge>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="space-y-4">
                  {[
                    { title: "Biography", content: currentTenantData.bio },
                    { title: "Credit Score", content: currentTenantData.creditScore, isScore: true },
                    { title: "Employment Verification", content: currentTenantData.employment }
                  ].map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                      className="p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors duration-200"
                    >
                      <h3 className="font-semibold text-slate-800 mb-2">{item.title}</h3>
                      {item.isScore ? (
                        <p className="text-2xl font-bold text-green-600">{item.content}</p>
                      ) : (
                        <p className="text-slate-600">{item.content}</p>
                      )}
                    </motion.div>
                  ))}
                </div>
                
                <div className="space-y-4">
                  {[
                    { title: "Eviction History", content: currentTenantData.evictionHistory, color: "text-green-600" },
                    { title: "Criminal Background", content: currentTenantData.criminalBackground, color: "text-green-600" }
                  ].map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.1 + index * 0.1, duration: 0.4 }}
                      className="p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors duration-200"
                    >
                      <h3 className="font-semibold text-slate-800 mb-2">{item.title}</h3>
                      <p className={`font-medium ${item.color}`}>{item.content}</p>
                    </motion.div>
                  ))}
                  
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1.3, duration: 0.4 }}
                    className="p-4 bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors duration-200"
                  >
                    <h3 className="font-semibold text-blue-800 mb-2">Recommendation</h3>
                    <p className="text-blue-700">
                      {currentTenantData.score >= 85 ? 'Highly recommended for approval' : 
                       currentTenantData.score >= 75 ? 'Recommended with standard lease terms' : 
                       'Consider additional screening or security deposit'}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </Card>
          </motion.div>
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      className="flex flex-col items-center justify-center min-h-screen px-8"
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-3xl font-semibold text-slate-800 mb-4 text-center"
      >
        Your tenant management tool
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-lg text-slate-600 mb-8 text-center"
      >
        Screening tenants for: 2416 S. Osmeña St, Makati
      </motion.div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="relative w-full max-w-4xl overflow-hidden"
      >
        {/* Sliding Container */}
        <motion.div 
          className="flex gap-6"
          animate={{ 
            x: `-${currentTenant * 20}%`
          }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          {tenants.map((tenant, index) => (
            <motion.div
              key={tenant.initials}
              className="min-w-[20%] flex-shrink-0"
              initial={{ opacity: 0.6 }}
              animate={{ 
                opacity: index === currentTenant ? 1 : 0.4,
                scale: index === currentTenant ? 1 : 0.9
              }}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-6 shadow-2xl border-0 bg-white/95 backdrop-blur-md mx-2">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${tenant.gradient} rounded-xl flex items-center justify-center text-white font-semibold shadow-lg`}>
                    {tenant.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-lg">{tenant.name}</div>
                    <div className="text-slate-600 text-sm">{tenant.address}</div>
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">AI Score</span>
                    <span className="text-2xl font-bold text-blue-600">{tenant.score}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Risk Level</span>
                    <Badge variant="secondary" className={tenant.riskColor}>
                      {tenant.risk}
                    </Badge>
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02, opacity: 0.9 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700 shadow-lg button-fade"
                    onClick={() => setShowProfile(true)}
                  >
                    View Report
                  </Button>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function TenantManagementScene() {
  const notifications = [
    { id: 1, message: 'New tenant application received', time: '2 hours ago', type: 'info' },
    { id: 2, message: 'Payment overdue for Unit 4A', time: '1 day ago', type: 'warning' },
    { id: 3, message: 'Maintenance request submitted', time: '3 days ago', type: 'info' }
  ]

  const invoices = [
    { id: 'INV-2024-006', tenant: 'Randy Manoloto', amount: '₱32,500', status: 'Pending' },
    { id: 'INV-2024-005', tenant: 'Emma Wilson', amount: '₱28,000', status: 'Paid' }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="flex flex-col items-center justify-center min-h-screen px-8"
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-3xl font-semibold text-slate-800 mb-8 text-center"
      >
        Complete tenant management dashboard
      </motion.div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-6xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Dashboard */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 shadow-xl border-0 bg-white/95 backdrop-blur-md">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Recent Invoices
              </h3>
              <div className="space-y-3">
                {invoices.map((invoice, index) => (
                  <motion.div
                    key={invoice.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-50"
                  >
                    <div>
                      <div className="font-medium">{invoice.id}</div>
                      <div className="text-sm text-slate-600">{invoice.tenant}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{invoice.amount}</div>
                      <Badge 
                        variant={invoice.status === 'Paid' ? 'default' : 'secondary'}
                        className={invoice.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                      >
                        {invoice.status}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card className="p-6 shadow-xl border-0 bg-white/95 backdrop-blur-md">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Quick Analytics
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">94%</div>
                  <div className="text-sm text-slate-600">Occupancy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">₱95,500</div>
                  <div className="text-sm text-slate-600">Monthly Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">17</div>
                  <div className="text-sm text-slate-600">Avg Days to Lease</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6 shadow-xl border-0 bg-white/95 backdrop-blur-md">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                Notifications
              </h3>
              <div className="space-y-3">
                {notifications.map((notification, index) => (
                  <motion.div
                    key={notification.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="p-3 rounded-lg bg-slate-50 border-l-4 border-blue-500"
                  >
                    <div className="text-sm font-medium text-slate-800">{notification.message}</div>
                    <div className="text-xs text-slate-500 mt-1">{notification.time}</div>
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card className="p-6 shadow-xl border-0 bg-white/95 backdrop-blur-md">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.02, opacity: 0.9 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button className="w-full justify-start bg-blue-600 hover:bg-blue-700 button-fade" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    Create Invoice
                  </Button>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  whileHover={{ scale: 1.02, opacity: 0.9 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button variant="outline" className="w-full justify-start button-fade" size="sm">
                    <Search className="w-4 h-4 mr-2" />
                    Search Tenants
                  </Button>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  whileHover={{ scale: 1.02, opacity: 0.9 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button variant="outline" className="w-full justify-start button-fade" size="sm">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Reports
                  </Button>
                </motion.div>
              </div>
            </Card>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function InvoiceManagementScene() {
  const [currentView, setCurrentView] = useState('invoices') // invoices, detail
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null)
  
  const invoices = [
    { 
      id: 'INV-2024-006', 
      tenant: 'Randy Manoloto', 
      property: '2416 S. Osmeña St, Unit 4A',
      amount: '₱32,500', 
      status: 'Pending',
      dateIssued: 'Nov 1, 2024',
      dateDue: 'Nov 15, 2024',
      datePaid: null,
      paymentMethod: 'Bank Transfer',
      description: 'Monthly Rent + Utilities'
    },
    { 
      id: 'INV-2024-005', 
      tenant: 'Emma Wilson', 
      property: '2416 S. Osmeña St, Unit 3B',
      amount: '₱28,000', 
      status: 'Paid',
      dateIssued: 'Oct 1, 2024',
      dateDue: 'Oct 15, 2024',
      datePaid: 'Oct 12, 2024',
      paymentMethod: 'GCash',
      description: 'Monthly Rent'
    },
    { 
      id: 'INV-2024-004', 
      tenant: 'John Santos', 
      property: '2416 S. Osmeña St, Unit 2C',
      amount: '₱35,000', 
      status: 'Paid',
      dateIssued: 'Oct 1, 2024',
      dateDue: 'Oct 15, 2024',
      datePaid: 'Oct 10, 2024',
      paymentMethod: 'Bank Transfer',
      description: 'Monthly Rent + Parking'
    }
  ]

  if (currentView === 'detail' && selectedInvoice) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="invoice-detail"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center justify-center min-h-screen px-8"
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ 
              duration: 0.4,
              type: "spring",
              damping: 25,
              stiffness: 200
            }}
            className="w-full max-w-2xl"
          >
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex items-center gap-4 mb-6"
            >
              <Button 
                variant="ghost" 
                onClick={() => setCurrentView('invoices')}
                className="text-blue-600 hover:text-blue-700 transition-colors duration-200"
              >
                ← Back to Invoices
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ y: 30, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0, scale: 0.95 }}
              transition={{ 
                duration: 0.5, 
                delay: 0.2,
                type: "spring", 
                damping: 25,
                stiffness: 200
              }}
            >
              <Card className="p-8 shadow-2xl border-0 bg-white/95 backdrop-blur-md rounded-2xl overflow-hidden">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="text-center mb-6"
                >
                  <h1 className="text-2xl font-bold text-slate-800 mb-2">Invoice Details</h1>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: 0.4,
                      type: "spring", 
                      damping: 20 
                    }}
                    className="text-3xl font-bold text-blue-600"
                  >
                    {selectedInvoice.id}
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 30, opacity: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div className="space-y-4">
                    {[
                      { 
                        title: "Tenant Information", 
                        content: selectedInvoice.tenant, 
                        subContent: selectedInvoice.property 
                      },
                      { 
                        title: "Amount", 
                        content: selectedInvoice.amount, 
                        subContent: selectedInvoice.description,
                        isAmount: true 
                      }
                    ].map((item, index) => (
                      <motion.div
                        key={item.title}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -20, opacity: 0 }}
                        transition={{ 
                          duration: 0.4, 
                          delay: 0.6 + index * 0.1,
                          type: "spring",
                          damping: 20
                        }}
                        className="p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors duration-200"
                      >
                        <h3 className="font-semibold text-slate-800 mb-2">{item.title}</h3>
                        {item.isAmount ? (
                          <>
                            <p className="text-2xl font-bold text-blue-600">{item.content}</p>
                            <p className="text-slate-600 text-sm">{item.subContent}</p>
                          </>
                        ) : (
                          <>
                            <p className="text-slate-700 font-medium">{item.content}</p>
                            <p className="text-slate-600 text-sm">{item.subContent}</p>
                          </>
                        )}
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="space-y-4">
                    <motion.div
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 20, opacity: 0 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: 0.8,
                        type: "spring",
                        damping: 20
                      }}
                      className="p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors duration-200"
                    >
                      <h3 className="font-semibold text-slate-800 mb-2">Payment Status</h3>
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ 
                          duration: 0.3, 
                          delay: 0.9,
                          type: "spring",
                          damping: 15
                        }}
                        className="mb-2"
                      >
                        <Badge 
                          variant="secondary" 
                          className={selectedInvoice.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                        >
                          {selectedInvoice.status}
                        </Badge>
                      </motion.div>
                      <p className="text-slate-600 text-sm">Method: {selectedInvoice.paymentMethod}</p>
                    </motion.div>
                    
                    <motion.div
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 20, opacity: 0 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: 1.0,
                        type: "spring",
                        damping: 20
                      }}
                      className="p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors duration-200"
                    >
                      <h3 className="font-semibold text-slate-800 mb-2">Important Dates</h3>
                      <div className="space-y-1 text-sm">
                        <p><span className="text-slate-600">Issued:</span> {selectedInvoice.dateIssued}</p>
                        <p><span className="text-slate-600">Due:</span> {selectedInvoice.dateDue}</p>
                        {selectedInvoice.datePaid && (
                          <p><span className="text-slate-600">Paid:</span> {selectedInvoice.datePaid}</p>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                {selectedInvoice.status === 'Pending' && (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: 1.1,
                      type: "spring",
                      damping: 20
                    }}
                    className="mt-6 flex gap-3"
                  >
                    <motion.div
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -10, opacity: 0 }}
                      transition={{ duration: 0.3, delay: 1.2 }}
                      className="flex-1"
                    >
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 transition-colors duration-200">
                        Send Reminder
                      </Button>
                    </motion.div>
                    <motion.div
                      initial={{ x: 10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 10, opacity: 0 }}
                      transition={{ duration: 0.3, delay: 1.3 }}
                      className="flex-1"
                    >
                      <Button variant="outline" className="w-full transition-colors duration-200 hover:bg-slate-50">
                        Mark as Paid
                      </Button>
                    </motion.div>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", damping: 20, stiffness: 100 }}
      className="flex flex-col items-center justify-center min-h-screen px-8"
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-3xl font-semibold text-slate-800 mb-8 text-center"
      >
        Invoice Management
      </motion.div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-4xl"
      >
        <Card className="p-6 shadow-2xl border-0 bg-white/95 backdrop-blur-md">
          <div className="flex items-center gap-2 mb-6">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-semibold">Recent Invoices</h3>
          </div>
          
          <div className="space-y-3">
            {invoices.map((invoice, index) => (
              <motion.div
                key={invoice.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer group"
                onClick={() => {
                  setSelectedInvoice(invoice)
                  setCurrentView('detail')
                }}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="font-semibold text-lg">{invoice.id}</div>
                      <div className="text-sm text-slate-600">{invoice.tenant}</div>
                      <div className="text-xs text-slate-500">{invoice.property}</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-sm text-slate-600">Amount</div>
                    <div className="font-bold text-lg">{invoice.amount}</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-sm text-slate-600">Due Date</div>
                    <div className="font-medium">{invoice.dateDue}</div>
                  </div>
                  
                  <div className="text-center">
                    <Badge 
                      variant={invoice.status === 'Paid' ? 'default' : 'secondary'}
                      className={invoice.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                    >
                      {invoice.status}
                    </Badge>
                  </div>
                  
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Button 
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 opacity-0 group-hover:opacity-100 transition-opacity button-fade"
                    >
                      View
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}

function AIScoringScene() {
  const [score, setScore] = useState(0)
  const [analyzing, setAnalyzing] = useState(true)
  const [showReport, setShowReport] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnalyzing(false)
      const interval = setInterval(() => {
        setScore(prev => {
          if (prev >= 91) {
            clearInterval(interval)
            return 91
          }
          return prev + 2
        })
      }, 50)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const dataPoints = [
    { label: 'Payslips', verified: true, updated: 'Nov 2024' },
    { label: 'ID Verification', verified: true, updated: 'Initial' },
    { label: 'Bank Statements', verified: true, updated: 'Oct 2024' },
    { label: 'Rent History', verified: true, updated: 'Ongoing' },
    { label: 'Utility Payments', verified: true, updated: 'Oct 2024' },
    { label: 'Data Collection', verified: true, updated: 'Real-time' },
    { label: 'Data Visualization', verified: true, updated: 'Nov 2024' },
    { label: 'Analytics', verified: true, updated: 'Real-time' }
  ]

  if (showReport) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="flex flex-col items-center justify-center min-h-screen px-8 bg-gradient-to-br from-slate-50 to-slate-100"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <Button 
              variant="ghost" 
              onClick={() => setShowReport(false)}
              className="text-slate-500 hover:text-slate-700 -ml-2 font-medium"
            >
              ← Back
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl shadow-sm border border-slate-200/50 overflow-hidden"
          >
            {/* Header */}
            <div className="px-12 py-10 text-center bg-gradient-to-b from-white to-slate-50/50">
              <h1 className="text-2xl font-light text-slate-800 mb-3 tracking-tight">
                AI Assessment
              </h1>
              <div className="text-slate-500 mb-6 font-medium">
                Randy Manoloto
              </div>
              
              {/* Score Circle */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", damping: 20 }}
                className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-green-400 to-green-500 shadow-lg mb-4"
              >
                <span className="text-4xl font-light text-white">91</span>
              </motion.div>
              
              <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <span className="text-sm font-medium text-green-700">Low Risk</span>
              </div>
            </div>

            {/* Content */}
            <div className="px-12 py-10 space-y-10">
              {/* Key Insights */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-lg font-medium text-slate-800 mb-6">Key Insights</h3>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-slate-100">
                      <span className="text-slate-600">Payment History</span>
                      <span className="font-medium text-slate-800">Perfect</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-slate-100">
                      <span className="text-slate-600">Credit Score</span>
                      <span className="font-medium text-slate-800">735</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-slate-100">
                      <span className="text-slate-600">Income Trend</span>
                      <span className="font-medium text-green-600">+15%</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-slate-100">
                      <span className="text-slate-600">Property Care</span>
                      <span className="font-medium text-slate-800">Excellent</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Recommendation */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="bg-blue-50 rounded-2xl p-8 border border-blue-100"
              >
                <h3 className="text-lg font-medium text-blue-900 mb-3">Recommendation</h3>
                <p className="text-blue-800 leading-relaxed">
                  Highly recommended for lease renewal with favorable terms. 
                  Consider security deposit reduction eligibility.
                </p>
              </motion.div>

              {/* Actions */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex gap-4 pt-4"
              >
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl h-12 font-medium shadow-sm">
                  Approve Renewal
                </Button>
                <Button variant="outline" className="flex-1 rounded-xl h-12 font-medium border-slate-200 hover:bg-slate-50">
                  Export Report
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ type: "spring", damping: 20, stiffness: 100 }}
      className="flex flex-col items-center justify-center min-h-screen px-8 pt-16"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", damping: 25 }}
        className="text-3xl font-semibold text-slate-800 mb-12 text-center max-w-4xl"
      >
        AI re-evaluation with current tenant performance data
      </motion.div>

      <div className="flex gap-8 items-center max-w-6xl w-full">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring", damping: 20 }}
          className="flex-1"
        >
          <Card className="p-6 shadow-2xl border-0 bg-white/95 backdrop-blur-md rounded-2xl">
            <h3 className="text-xl font-semibold mb-6">Updated Data Sources</h3>
            <div className="space-y-4">
              {dataPoints.map((point, index) => (
                <motion.div
                  key={point.label}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8 + index * 0.05, type: "spring", damping: 25 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ type: "spring", damping: 10 }}
                    >
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </motion.div>
                    <span className="font-medium">{point.label}</span>
                  </div>
                  <span className="text-sm text-slate-600">{point.updated}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring", damping: 20 }}
          className="flex-1"
        >
          <Card className="p-8 shadow-2xl border-0 bg-white/95 backdrop-blur-md text-center rounded-2xl">
            <div className="mb-6">
              <div className="font-bold text-xl text-slate-800">Randy Manoloto</div>
              <div className="text-slate-600">Re-evaluation Score</div>
            </div>
            
            <motion.div 
              className="relative w-40 h-40 mx-auto mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", damping: 15 }}
            >
              <svg className="w-40 h-40 transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="none"
                  className="text-slate-200"
                />
                <motion.circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="none"
                  className="text-green-500"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 439.82" }}
                  animate={{ strokeDasharray: `${(score / 100) * 439.82} 439.82` }}
                  transition={{ duration: 0.8, type: "spring", damping: 20 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-4xl font-bold text-green-600">
                  {analyzing ? '...' : score}
                </div>
              </div>
            </motion.div>

            <div className="space-y-4">
              <div className="text-sm text-slate-600">
                {analyzing ? 'Re-analyzing with current data...' : 'Confidence: 98% • Improved from 88'}
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-800 text-lg px-4 py-2">
                Low Risk
              </Badge>
              
              <motion.div
                whileHover={{ scale: 1.05, opacity: 0.9 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6"
              >
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 shadow-lg button-fade"
                  onClick={() => setShowReport(true)}
                  disabled={analyzing}
                >
                  {analyzing ? 'Analyzing...' : 'View Detailed Report'}
                </Button>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}

function SearchScene() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showResults, setShowResults] = useState(false)
  const [typingIndex, setTypingIndex] = useState(0)
  const targetName = 'Randy Manoloto'

  useEffect(() => {
    const typingTimer = setTimeout(() => {
      if (typingIndex < targetName.length) {
        const typingInterval = setInterval(() => {
          setTypingIndex(prev => {
            const newIndex = prev + 1
            setSearchQuery(targetName.slice(0, newIndex))
            
            if (newIndex >= targetName.length) {
              clearInterval(typingInterval)
              setTimeout(() => setShowResults(true), 800)
            }
            
            return newIndex
          })
        }, 100)
        
        return () => clearInterval(typingInterval)
      }
    }, 1000)
    
    return () => clearTimeout(typingTimer)
  }, [typingIndex, targetName.length])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ type: "spring", damping: 20, stiffness: 100 }}
      className="flex flex-col items-center justify-center min-h-screen px-8"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", damping: 25 }}
        className="text-3xl font-semibold text-slate-800 mb-8 text-center"
      >
        Search profiles, leases, documents — instantly.
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", damping: 20 }}
        className="w-full max-w-2xl"
      >
        <motion.div 
          className="relative mb-6"
          initial={{ boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
          animate={{ boxShadow: "0 8px 40px rgba(59, 130, 246, 0.15)" }}
          transition={{ duration: 0.8 }}
        >
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tenants, documents, payments..."
            className="pl-12 h-14 text-lg border-0 shadow-2xl bg-white/95 backdrop-blur-md rounded-2xl focus:ring-4 focus:ring-blue-200 transition-all duration-300"
          />
          {typingIndex < targetName.length && typingIndex > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-0.5 h-6 bg-blue-600"
            />
          )}
        </motion.div>

        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="space-y-4"
            >
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.1, type: "spring", damping: 20 }}
                whileHover={{ scale: 1.02, y: -2, opacity: 0.95 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="p-5 shadow-2xl border-0 bg-white/95 backdrop-blur-md cursor-pointer hover:shadow-3xl transition-all duration-300 rounded-2xl group fade-hover">
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-semibold shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", damping: 15 }}
                    >
                      RM
                    </motion.div>
                    <div className="flex-1">
                      <div className="font-semibold text-lg group-hover:text-blue-600 transition-colors">Randy Manoloto - Profile</div>
                      <div className="text-sm text-slate-600">2416 S. Osmeña St, Makati • AI Score: 88</div>
                    </div>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800 shadow-sm">Profile</Badge>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.2, type: "spring", damping: 20 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="p-5 shadow-2xl border-0 bg-white/95 backdrop-blur-md cursor-pointer hover:shadow-3xl transition-all duration-300 rounded-2xl group">
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shadow-lg"
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      transition={{ type: "spring", damping: 15 }}
                    >
                      <FileText className="w-6 h-6 text-slate-600" />
                    </motion.div>
                    <div className="flex-1">
                      <div className="font-semibold text-lg group-hover:text-blue-600 transition-colors">Lease Agreement - Randy Manoloto</div>
                      <div className="text-sm text-slate-600">Signed Dec 2023 • Active until Dec 2024</div>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 shadow-sm">Document</Badge>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.3, type: "spring", damping: 20 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="p-5 shadow-2xl border-0 bg-white/95 backdrop-blur-md cursor-pointer hover:shadow-3xl transition-all duration-300 rounded-2xl group">
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", damping: 15 }}
                    >
                      <CreditCard className="w-6 h-6 text-slate-600" />
                    </motion.div>
                    <div className="flex-1">
                      <div className="font-semibold text-lg group-hover:text-blue-600 transition-colors">Payment History - Randy Manoloto</div>
                      <div className="text-sm text-slate-600">12 payments • Last: ₱32,500 on Nov 1</div>
                    </div>
                    <Badge variant="secondary" className="bg-purple-100 text-purple-800 shadow-sm">Payments</Badge>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.4, type: "spring", damping: 20 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="p-5 shadow-2xl border-0 bg-white/95 backdrop-blur-md cursor-pointer hover:shadow-3xl transition-all duration-300 rounded-2xl group">
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shadow-lg"
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      transition={{ type: "spring", damping: 15 }}
                    >
                      <TrendingUp className="w-6 h-6 text-slate-600" />
                    </motion.div>
                    <div className="flex-1">
                      <div className="font-semibold text-lg group-hover:text-blue-600 transition-colors">AI Risk Report - Randy Manoloto</div>
                      <div className="text-sm text-slate-600">Updated Nov 2024 • Score: 88 (Medium Risk)</div>
                    </div>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-800 shadow-sm">Analysis</Badge>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

function PaymentsScene() {
  const [matchedPayments, setMatchedPayments] = useState<{[key: string]: string}>({})
  
  const payments = [
    {
      id: 'PAY-2024-008',
      amount: '₱32,500',
      method: 'Bank Transfer',
      received: '2 hours ago',
      matches: [
        { tenant: 'Randy Manoloto', confidence: 93, initials: 'RM', gradient: 'from-blue-500 to-purple-500' },
        { tenant: 'Robert Martinez', confidence: 71, initials: 'RM', gradient: 'from-green-500 to-blue-500' }
      ]
    },
    {
      id: 'PAY-2024-007',
      amount: '₱28,000',
      method: 'GCash',
      received: '5 hours ago',
      matches: [
        { tenant: 'Emma Wilson', confidence: 89, initials: 'EW', gradient: 'from-purple-500 to-pink-500' },
        { tenant: 'Eric Williams', confidence: 65, initials: 'EW', gradient: 'from-orange-500 to-red-500' }
      ]
    },
    {
      id: 'PAY-2024-006',
      amount: '₱35,000',
      method: 'Bank Transfer',
      received: '1 day ago',
      matches: [
        { tenant: 'John Santos', confidence: 95, initials: 'JS', gradient: 'from-indigo-500 to-purple-500' }
      ]
    }
  ]

  const handleMatch = (paymentId: string, tenantName: string, action: string) => {
    setMatchedPayments(prev => ({
      ...prev,
      [`${paymentId}-${tenantName}`]: action
    }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ type: "spring", damping: 20, stiffness: 100 }}
      className="flex flex-col items-center justify-center min-h-screen px-8 pt-16"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", damping: 25 }}
        className="text-3xl font-semibold text-slate-800 mb-12 text-center max-w-4xl"
      >
        Match payments automatically. No spreadsheets.
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", damping: 20 }}
        className="w-full max-w-4xl space-y-6"
      >
        {payments.map((payment, paymentIndex) => (
          <motion.div
            key={payment.id}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 + paymentIndex * 0.2, type: "spring", damping: 25 }}
          >
            <Card className="p-6 shadow-2xl border-0 bg-white/95 backdrop-blur-md rounded-2xl">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", damping: 15 }}
                  >
                    <CreditCard className="w-6 h-6 text-blue-600" />
                  </motion.div>
                  <h3 className="text-xl font-semibold">Incoming Payment</h3>
                </div>
                
                <motion.div 
                  className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl p-5 mb-6 border border-blue-100"
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", damping: 20 }}
                >
                  <div className="font-bold text-xl text-slate-800">{payment.id}</div>
                  <div className="text-slate-600 text-lg">{payment.method} • {payment.amount}</div>
                  <div className="text-sm text-slate-500 mt-1">Received {payment.received}</div>
                </motion.div>
              </div>

              <div className="space-y-4">
                <div className="text-lg font-medium text-slate-700 mb-4">
                  Suggested Matches ({payment.matches.length})
                </div>
                
                {payment.matches.map((match, matchIndex) => {
                  const matchKey = `${payment.id}-${match.tenant}`
                  const matchStatus = matchedPayments[matchKey]
                  
                  return (
                    <motion.div
                      key={match.tenant}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 1 + paymentIndex * 0.2 + matchIndex * 0.1, type: "spring", damping: 25 }}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                        matchStatus === 'matched' ? 'bg-green-50 border-green-300' :
                        matchStatus === 'rejected' ? 'bg-red-50 border-red-300' :
                        'bg-blue-50 border-blue-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <motion.div 
                            className={`w-12 h-12 bg-gradient-to-br ${match.gradient} rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-lg`}
                            whileHover={{ scale: 1.1, rotate: matchIndex % 2 === 0 ? 5 : -5 }}
                            transition={{ type: "spring", damping: 15 }}
                          >
                            {match.initials}
                          </motion.div>
                          <div className="flex-1">
                            <div className="font-semibold text-lg text-slate-800">{match.tenant}</div>
                            <div className="text-sm text-slate-600">
                              Confidence: {match.confidence}% 
                              {match.confidence >= 90 && (
                                <span className="ml-2 text-green-600 font-medium">• High Match</span>
                              )}
                              {match.confidence >= 80 && match.confidence < 90 && (
                                <span className="ml-2 text-blue-600 font-medium">• Good Match</span>
                              )}
                              {match.confidence < 80 && (
                                <span className="ml-2 text-orange-600 font-medium">• Possible Match</span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          {!matchStatus && (
                            <>
                              <motion.div
                                whileHover={{ scale: 1.05, opacity: 0.9 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <Button
                                  onClick={() => handleMatch(payment.id, match.tenant, 'matched')}
                                  className="bg-green-600 hover:bg-green-700 text-white shadow-lg button-fade"
                                  size="sm"
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Match
                                </Button>
                              </motion.div>
                              
                              <motion.div
                                whileHover={{ scale: 1.05, opacity: 0.9 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <Button
                                  onClick={() => handleMatch(payment.id, match.tenant, 'rejected')}
                                  variant="outline"
                                  className="border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 shadow-lg button-fade"
                                  size="sm"
                                >
                                  <AlertTriangle className="w-4 h-4 mr-1" />
                                  Reject
                                </Button>
                              </motion.div>
                            </>
                          )}
                          
                          {matchStatus === 'matched' && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="flex items-center gap-2 text-green-700 font-medium"
                            >
                              <CheckCircle className="w-5 h-5" />
                              Matched Successfully
                            </motion.div>
                          )}
                          
                          {matchStatus === 'rejected' && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="flex items-center gap-2 text-red-700 font-medium"
                            >
                              <AlertTriangle className="w-5 h-5" />
                              Rejected
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

function AnalyticsScene() {
  const [animatedValues, setAnimatedValues] = useState({
    occupancy: 0,
    revenue: 0,
    days: 0
  })

  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setAnimatedValues(prev => ({
          occupancy: Math.min(prev.occupancy + 2, 96),
          revenue: Math.min(prev.revenue + 3000, 127500),
          days: Math.min(prev.days + 1, 14)
        }))
      }, 50)
      
      const cleanup = setTimeout(() => clearInterval(interval), 2000)
      return () => clearTimeout(cleanup)
    }, 1000)
    
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ type: "spring", damping: 20, stiffness: 100 }}
      className="flex flex-col items-center justify-center min-h-screen px-8 pt-16"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", damping: 25 }}
        className="text-3xl font-semibold text-slate-800 mb-12 text-center max-w-4xl"
      >
        Benchmark performance with predictive analytics
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", damping: 20 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-7xl"
      >
        {/* Key Metrics Card */}
        <motion.div
          whileHover={{ scale: 1.02, y: -5 }}
          transition={{ type: "spring", damping: 20 }}
        >
          <Card className="p-8 shadow-2xl border-0 bg-white/95 backdrop-blur-md rounded-2xl h-full">
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ type: "spring", damping: 10 }}
              >
                <TrendingUp className="w-6 h-6 text-green-600" />
              </motion.div>
              <h3 className="text-xl font-semibold">Key Performance Metrics</h3>
            </div>
            
            <div className="space-y-6">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-slate-600 font-medium">Occupancy Rate</span>
                  <span className="text-3xl font-bold text-green-600">{animatedValues.occupancy}%</span>
                </div>
                <div className="relative h-3 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: `${animatedValues.occupancy}%` }}
                    transition={{ duration: 1.5, type: "spring", damping: 25 }}
                  />
                </div>
                <div className="text-xs text-slate-500 mt-1">+4% from last quarter</div>
              </motion.div>
              
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-slate-600 font-medium">Monthly Revenue</span>
                  <span className="text-3xl font-bold text-blue-600">₱{animatedValues.revenue.toLocaleString()}</span>
                </div>
                <div className="relative h-3 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: `${(animatedValues.revenue / 150000) * 100}%` }}
                    transition={{ duration: 1.5, type: "spring", damping: 25 }}
                  />
                </div>
                <div className="text-xs text-slate-500 mt-1">+12% from last month</div>
              </motion.div>
              
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-slate-600 font-medium">Avg Days to Lease</span>
                  <span className="text-3xl font-bold text-purple-600">{animatedValues.days}</span>
                </div>
                <div className="relative h-3 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"
                    initial={{ width: "100%" }}
                    animate={{ width: `${Math.max(10, 100 - (animatedValues.days * 3))}%` }}
                    transition={{ duration: 1.5, type: "spring", damping: 25 }}
                  />
                </div>
                <div className="text-xs text-slate-500 mt-1">-8 days improvement</div>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.4 }}
                className="pt-4 border-t"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-slate-50 rounded-xl">
                    <div className="text-lg font-bold text-indigo-600">24</div>
                    <div className="text-xs text-slate-600">Total Units</div>
                  </div>
                  <div className="text-center p-3 bg-slate-50 rounded-xl">
                    <div className="text-lg font-bold text-cyan-600">4.8</div>
                    <div className="text-xs text-slate-600">Tenant Rating</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Card>
        </motion.div>

        {/* Revenue Analytics & Predictions */}
        <div className="space-y-6">
          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ type: "spring", damping: 20 }}
          >
            <Card className="p-8 shadow-2xl border-0 bg-white/95 backdrop-blur-md rounded-2xl">
              <h3 className="text-xl font-semibold mb-6">Revenue Analytics</h3>
              
              <div className="space-y-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-slate-600 font-medium">Collected (Nov)</span>
                    <span className="font-bold text-green-600">₱98,200</span>
                  </div>
                  <div className="relative h-4 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full shadow-sm"
                      initial={{ width: "0%" }}
                      animate={{ width: "84%" }}
                      transition={{ duration: 1.5, delay: 1, type: "spring", damping: 25 }}
                    />
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-slate-600 font-medium">Outstanding A/R</span>
                    <span className="font-bold text-orange-600">₱18,300</span>
                  </div>
                  <div className="relative h-4 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full shadow-sm"
                      initial={{ width: "0%" }}
                      animate={{ width: "16%" }}
                      transition={{ duration: 1.5, delay: 1.2, type: "spring", damping: 25 }}
                    />
                  </div>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ type: "spring", damping: 20 }}
          >
            <Card className="p-8 shadow-2xl border-0 bg-white/95 backdrop-blur-md rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ type: "spring", damping: 10 }}
                >
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </motion.div>
                <h3 className="text-xl font-semibold">Predictive Insights</h3>
              </div>
              
              <div className="space-y-4">
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="p-4 bg-blue-50 rounded-xl border border-blue-200"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="font-medium text-blue-800">Revenue Forecast</span>
                  </div>
                  <p className="text-sm text-blue-700">Expected +18% growth next quarter based on current trends</p>
                </motion.div>
                
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.4 }}
                  className="p-4 bg-green-50 rounded-xl border border-green-200"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-green-800">Occupancy Trend</span>
                  </div>
                  <p className="text-sm text-green-700">Projected 98% occupancy by Q2 2025</p>
                </motion.div>
                
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.6 }}
                  className="p-4 bg-purple-50 rounded-xl border border-purple-200"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="font-medium text-purple-800">Market Position</span>
                  </div>
                  <p className="text-sm text-purple-700">15% above market average rental rates</p>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      {/* Visual Graph Representation */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.8, type: "spring", damping: 25 }}
        className="w-full max-w-7xl mt-8"
      >
        <Card className="p-8 shadow-2xl border-0 bg-white/95 backdrop-blur-md rounded-2xl">
          <h3 className="text-xl font-semibold mb-6 text-center">Revenue Trend Visualization</h3>
          
          <div className="relative w-full h-64 mx-auto max-w-5xl">
            {/* Chart container with proper margins */}
            <div className="absolute inset-0 ml-16 mr-8 mt-4 mb-8">
              {/* Grid lines */}
              <div className="absolute inset-0 grid grid-rows-4 grid-cols-6 opacity-20">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div key={i} className="border border-slate-300"></div>
                ))}
              </div>
              
              {/* Line graph */}
              <div className="relative w-full h-full">
                <svg viewBox="0 0 200 100" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                  {/* Line path */}
                  <motion.path
                    d="M 20,80 L 50,65 L 80,55 L 110,40 L 140,30 L 170,20"
                    stroke="url(#lineGradient)"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 2, delay: 2, ease: "easeInOut" }}
                  />
                  
                  {/* Area under curve */}
                  <motion.path
                    d="M 20,80 L 50,65 L 80,55 L 110,40 L 140,30 L 170,20 L 170,100 L 20,100 Z"
                    fill="url(#areaGradient)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5, delay: 2.5, ease: "easeInOut" }}
                  />
                  
                  {/* Data points */}
                  {[
                    { x: 20, y: 80 },
                    { x: 50, y: 65 },
                    { x: 80, y: 55 },
                    { x: 110, y: 40 },
                    { x: 140, y: 30 },
                    { x: 170, y: 20 }
                  ].map((point, index) => (
                    <motion.circle
                      key={index}
                      cx={point.x}
                      cy={point.y}
                      r="3"
                      fill="#3b82f6"
                      stroke="white"
                      strokeWidth="2"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 2.2 + index * 0.1, duration: 0.3, type: "spring", damping: 15 }}
                      whileHover={{ scale: 1.3 }}
                    />
                  ))}
                  
                  {/* Gradients */}
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="50%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                    <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            
            {/* Y-axis labels - positioned within card bounds */}
            <div className="absolute left-2 top-4 bottom-8 flex flex-col justify-between text-xs text-slate-500">
              <span>₱120k</span>
              <span>₱100k</span>
              <span>₱80k</span>
              <span>₱60k</span>
              <span>₱40k</span>
            </div>
            
            {/* X-axis labels - positioned within card bounds */}
            <div className="absolute bottom-2 left-16 right-8 flex justify-between text-xs text-slate-500">
              <span>Q1</span>
              <span>Q2</span>
              <span>Q3</span>
              <span>Q4</span>
              <span>Q1'25</span>
              <span>Proj</span>
            </div>
          </div>
          
          <div className="text-center text-sm text-slate-600 mt-8">
            Revenue growth trajectory showing consistent upward trend
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}

function OutroScene() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen text-center px-8"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mb-8"
      >
        <div className="text-4xl font-bold text-slate-800 mb-4">
          Smarter Screening.
        </div>
        <div className="text-4xl font-bold text-slate-800 mb-8">
          Happy Tenants. Happy Landlords.
        </div>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-xl text-slate-600 mb-8"
        >
          Powered by Narra
        </motion.div>
      </motion.div>
      
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        whileHover={{ scale: 1.05, opacity: 0.9 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4 button-fade">
          Let's Get Started!
        </Button>
      </motion.div>
    </motion.div>
  )
}
