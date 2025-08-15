import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { 
  Shield, 
  ShieldCheck, 
  Power, 
  PowerOff, 
  Globe, 
  Wifi, 
  Settings,
  MapPin,
  Clock,
  Download,
  Upload,
  Smartphone,
  Menu,
  ChevronRight,
  Activity,
  Lock,
  Zap,
  Users,
  RefreshCw
} from 'lucide-react'
import AdminPanel from './components/AdminPanel.jsx'
import { serverAPI } from './services/api.js'
import './App.css'

function VPNDashboard() {
  const [isConnected, setIsConnected] = useState(false)
  const [selectedServer, setSelectedServer] = useState(null)
  const [servers, setServers] = useState([])
  const [connectionTime, setConnectionTime] = useState(0)
  const [downloadSpeed, setDownloadSpeed] = useState(0)
  const [uploadSpeed, setUploadSpeed] = useState(0)
  const [currentView, setCurrentView] = useState('dashboard')
  const [isLoading, setIsLoading] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)

  // Load servers from API
  useEffect(() => {
    loadServers()
  }, [])

  // Connection timer and speed simulation
  useEffect(() => {
    let interval
    if (isConnected) {
      interval = setInterval(() => {
        setConnectionTime(prev => prev + 1)
        // Simulate realistic speed fluctuation
        setDownloadSpeed(Math.floor(Math.random() * 30) + 20)
        setUploadSpeed(Math.floor(Math.random() * 15) + 5)
      }, 1000)
    } else {
      setConnectionTime(0)
      setDownloadSpeed(0)
      setUploadSpeed(0)
    }
    return () => clearInterval(interval)
  }, [isConnected])

  const loadServers = async () => {
    try {
      setIsLoading(true)
      const response = await serverAPI.getServers()
      if (response.success) {
        const onlineServers = response.servers.filter(server => server.status === 'online')
        setServers(onlineServers)
        if (onlineServers.length > 0 && !selectedServer) {
          setSelectedServer(onlineServers[0])
        }
      }
    } catch (error) {
      console.error('Error loading servers:', error)
      // Fallback to mock data if API fails
      const mockServers = [
        { id: 1, name: 'الولايات المتحدة - نيويورك', country: 'US', city: 'New York', load: 23, users: 45, status: 'online' },
        { id: 2, name: 'المملكة المتحدة - لندن', country: 'UK', city: 'London', load: 67, users: 32, status: 'online' },
        { id: 3, name: 'ألمانيا - برلين', country: 'DE', city: 'Berlin', load: 45, users: 28, status: 'online' },
      ]
      setServers(mockServers)
      if (!selectedServer) setSelectedServer(mockServers[0])
    } finally {
      setIsLoading(false)
    }
  }

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getCountryFlag = (countryCode) => {
    const flags = {
      'US': '🇺🇸',
      'UK': '🇬🇧', 
      'DE': '🇩🇪',
      'JP': '🇯🇵',
      'CA': '🇨🇦',
      'AU': '🇦🇺',
      'FR': '🇫🇷'
    }
    return flags[countryCode] || '🌍'
  }

  const toggleConnection = async () => {
    if (!selectedServer) {
      alert('يرجى اختيار خادم أولاً')
      return
    }

    setIsConnecting(true)
    
    // Simulate connection process with realistic timing
    setTimeout(() => {
      setIsConnected(!isConnected)
      setIsConnecting(false)
    }, 2500)
  }

  const ServerList = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-right">اختيار الخادم</h2>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={loadServers}
            disabled={isLoading}
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setCurrentView('dashboard')}
            className="flex items-center gap-2"
          >
            <Shield className="w-4 h-4" />
            العودة
          </Button>
        </div>
      </div>
      
      {isLoading ? (
        <div className="text-center py-8">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>جاري تحميل الخوادم...</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {servers.map((server) => (
            <Card 
              key={server.id} 
              className={`cursor-pointer transition-all hover:shadow-md active:scale-95 ${
                selectedServer?.id === server.id ? 'ring-2 ring-primary bg-primary/5' : ''
              }`}
              onClick={() => {
                setSelectedServer(server)
                setCurrentView('dashboard')
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{getCountryFlag(server.country)}</span>
                    <div>
                      <h3 className="font-semibold text-right">{server.name}</h3>
                      <p className="text-sm text-muted-foreground text-right">
                        المستخدمين: {server.users} | الحمولة: {server.load}%
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="flex items-center gap-2">
                        <Progress value={server.load} className="w-12" />
                        <span className="text-sm font-semibold">{server.load}%</span>
                      </div>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${
                      server.load < 50 ? 'bg-green-500' : 
                      server.load < 80 ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {servers.length === 0 && !isLoading && (
            <div className="text-center py-8 text-muted-foreground">
              لا توجد خوادم متاحة
            </div>
          )}
        </div>
      )}
    </div>
  )

  const Dashboard = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Smartphone className="w-6 h-6" />
          <span className="text-sm text-muted-foreground">Android</span>
        </div>
        <h1 className="text-2xl font-bold text-center flex items-center gap-2">
          <Shield className="w-8 h-8 text-primary" />
          VPN Pro
        </h1>
        <Link to="/admin">
          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5" />
          </Button>
        </Link>
      </div>

      {/* Connection Status */}
      <Card className="text-center relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br transition-all duration-500 ${
          isConnected 
            ? 'from-green-500/10 to-emerald-500/10' 
            : 'from-gray-500/5 to-slate-500/5'
        }`} />
        <CardContent className="relative p-8">
          <div className="flex flex-col items-center space-y-4">
            <div className={`relative w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${
              isConnected 
                ? 'bg-green-100 dark:bg-green-900/20 shadow-lg shadow-green-500/20' 
                : 'bg-gray-100 dark:bg-gray-800'
            }`}>
              {isConnecting ? (
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              ) : isConnected ? (
                <ShieldCheck className="w-16 h-16 text-green-600 animate-pulse" />
              ) : (
                <Shield className="w-16 h-16 text-gray-400" />
              )}
              
              {/* Animated ring for connected state */}
              {isConnected && !isConnecting && (
                <div className="absolute inset-0 rounded-full border-4 border-green-500 animate-ping opacity-20"></div>
              )}
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-2">
                {isConnecting ? 'جاري الاتصال...' : isConnected ? 'متصل بأمان' : 'غير متصل'}
              </h2>
              <p className="text-muted-foreground">
                {isConnecting 
                  ? `الاتصال بـ ${selectedServer?.name || 'الخادم'}`
                  : isConnected 
                    ? `متصل بـ ${selectedServer?.name || 'خادم غير معروف'}` 
                    : 'اضغط للاتصال بـ VPN آمن'
                }
              </p>
            </div>

            <Button
              size="lg"
              onClick={toggleConnection}
              disabled={isConnecting || !selectedServer}
              className={`w-48 h-12 text-lg font-semibold transition-all duration-300 ${
                isConnected
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {isConnecting ? (
                <>
                  <div className="w-5 h-5 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  جاري الاتصال...
                </>
              ) : isConnected ? (
                <>
                  <PowerOff className="w-5 h-5 mr-2" />
                  قطع الاتصال
                </>
              ) : (
                <>
                  <Power className="w-5 h-5 mr-2" />
                  اتصال
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Server Selection */}
      <Card>
        <CardContent className="p-4">
          <Button
            variant="outline"
            className="w-full justify-between h-16 active:scale-95 transition-transform"
            onClick={() => setCurrentView('servers')}
          >
            <div className="flex items-center gap-3">
              {selectedServer ? (
                <>
                  <span className="text-2xl">{getCountryFlag(selectedServer.country)}</span>
                  <div className="text-right">
                    <p className="font-semibold">{selectedServer.name}</p>
                    <p className="text-sm text-muted-foreground">
                      الحمولة: {selectedServer.load}% | المستخدمين: {selectedServer.users}
                    </p>
                  </div>
                </>
              ) : (
                <span>اختر خادم</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">تغيير الخادم</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </Button>
        </CardContent>
      </Card>

      {/* Connection Stats */}
      {isConnected && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <p className="text-sm text-muted-foreground">مدة الاتصال</p>
              <p className="text-xl font-bold font-mono">{formatTime(connectionTime)}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Download className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <p className="text-sm text-muted-foreground">سرعة التحميل</p>
              <p className="text-xl font-bold">{downloadSpeed} Mbps</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Upload className="w-8 h-8 mx-auto mb-2 text-orange-600" />
              <p className="text-sm text-muted-foreground">سرعة الرفع</p>
              <p className="text-xl font-bold">{uploadSpeed} Mbps</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Security Features */}
      <Card>
        <CardHeader>
          <CardTitle className="text-right flex items-center gap-2">
            <Lock className="w-5 h-5" />
            الميزات الأمنية
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                <ShieldCheck className="w-3 h-3 mr-1" />
                تشفير AES-256
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                <Wifi className="w-3 h-3 mr-1" />
                Kill Switch
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                <Globe className="w-3 h-3 mr-1" />
                DNS آمن
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                <Shield className="w-3 h-3 mr-1" />
                عدم تسجيل البيانات
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 max-w-md mx-auto">
      {currentView === 'dashboard' ? <Dashboard /> : <ServerList />}
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<VPNDashboard />} />
        <Route path="/admin/*" element={<AdminPanel />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App

