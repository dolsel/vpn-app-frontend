import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Shield, 
  Users, 
  Server, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff,
  BarChart3,
  Activity,
  Globe,
  Settings,
  LogOut,
  Save,
  X,
  RefreshCw
} from 'lucide-react'
import { serverAPI } from '../services/api.js'

// Mock data for admin dashboard
const mockUsers = [
  { id: 1, username: 'user123', email: 'user@example.com', status: 'active', lastSeen: '2 دقائق', plan: 'Premium' },
  { id: 2, username: 'ahmed_vpn', email: 'ahmed@example.com', status: 'inactive', lastSeen: '1 ساعة', plan: 'Basic' },
  { id: 3, username: 'sara_secure', email: 'sara@example.com', status: 'active', lastSeen: '5 دقائق', plan: 'Premium' },
]

function AdminLogin({ onLogin }) {
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate login process
    setTimeout(() => {
      if (credentials.username === 'admin' && credentials.password === 'admin123') {
        onLogin(true)
      } else {
        alert('بيانات الدخول غير صحيحة')
      }
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Shield className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-2xl">لوحة التحكم الإدارية</CardTitle>
          <p className="text-muted-foreground">تسجيل الدخول للوصول إلى لوحة الإدارة</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">اسم المستخدم</Label>
              <Input
                id="username"
                type="text"
                placeholder="أدخل اسم المستخدم"
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">كلمة المرور</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="أدخل كلمة المرور"
                  value={credentials.password}
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 top-1/2 transform -translate-y-1/2"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            <p>للاختبار: admin / admin123</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [servers, setServers] = useState([])
  const [pptpServers, setPptpServers] = useState([])
  const [stats, setStats] = useState({
    total_servers: 0,
    online_servers: 0,
    offline_servers: 0,
    total_users: 0
  })
  const [editingServer, setEditingServer] = useState(null)
  const [editingPptpServer, setEditingPptpServer] = useState(null)
  const [newServer, setNewServer] = useState({
    name: '',
    country: '',
    city: '',
    ip: '',
    status: 'online'
  })
  const [newPptpServer, setNewPptpServer] = useState({
    name: '',
    server: '',
    username: '',
    password: '',
    status: 'online'
  })
  const [isLoading, setIsLoading] = useState(false)

  // Load servers and stats on component mount
  useEffect(() => {
    loadServers()
    loadPptpServers()
    loadStats()
  }, [])

  const loadServers = async () => {
    try {
      setIsLoading(true)
      const response = await serverAPI.getServers()
      if (response.success) {
        setServers(response.servers)
      }
    } catch (error) {
      console.error('Error loading servers:', error)
      alert('خطأ في تحميل الخوادم')
    } finally {
      setIsLoading(false)
    }
  }

  const loadPptpServers = async () => {
    try {
      // Mock PPTP servers for now
      const mockPptpServers = [
        { id: 1, name: 'PPTP US Server', server: 'pptp.us.example.com', username: 'user1', password: 'pass123', status: 'online' },
        { id: 2, name: 'PPTP EU Server', server: 'pptp.eu.example.com', username: 'user2', password: 'pass456', status: 'online' },
      ]
      setPptpServers(mockPptpServers)
    } catch (error) {
      console.error('Error loading PPTP servers:', error)
    }
  }

  const loadStats = async () => {
    try {
      const response = await serverAPI.getServerStats()
      if (response.success) {
        setStats(response.stats)
      }
    } catch (error) {
      console.error('Error loading stats:', error)
    }
  }

  const handleAddServer = async () => {
    if (newServer.name && newServer.country && newServer.city && newServer.ip) {
      try {
        const response = await serverAPI.createServer(newServer)
        if (response.success) {
          setServers([...servers, response.server])
          setNewServer({ name: '', country: '', city: '', ip: '', status: 'online' })
          loadStats() // Refresh stats
          alert('تم إضافة الخادم بنجاح')
        }
      } catch (error) {
        console.error('Error adding server:', error)
        alert('خطأ في إضافة الخادم')
      }
    } else {
      alert('يرجى ملء جميع الحقول المطلوبة')
    }
  }

  const handleEditServer = (server) => {
    setEditingServer(server)
  }

  const handleSaveServer = async () => {
    try {
      const response = await serverAPI.updateServer(editingServer.id, editingServer)
      if (response.success) {
        setServers(servers.map(s => s.id === editingServer.id ? response.server : s))
        setEditingServer(null)
        loadStats() // Refresh stats
        alert('تم تحديث الخادم بنجاح')
      }
    } catch (error) {
      console.error('Error updating server:', error)
      alert('خطأ في تحديث الخادم')
    }
  }

  const handleDeleteServer = async (id) => {
    if (confirm('هل أنت متأكد من حذف هذا الخادم؟')) {
      try {
        const response = await serverAPI.deleteServer(id)
        if (response.success) {
          setServers(servers.filter(s => s.id !== id))
          loadStats() // Refresh stats
          alert('تم حذف الخادم بنجاح')
        }
      } catch (error) {
        console.error('Error deleting server:', error)
        alert('خطأ في حذف الخادم')
      }
    }
  }

  const handleAddPptpServer = async () => {
    if (newPptpServer.name && newPptpServer.server && newPptpServer.username && newPptpServer.password) {
      try {
        const newId = Math.max(...pptpServers.map(s => s.id), 0) + 1
        const serverToAdd = { ...newPptpServer, id: newId }
        setPptpServers([...pptpServers, serverToAdd])
        setNewPptpServer({ name: '', server: '', username: '', password: '', status: 'online' })
        alert('تم إضافة خادم PPTP بنجاح')
      } catch (error) {
        console.error('Error adding PPTP server:', error)
        alert('خطأ في إضافة خادم PPTP')
      }
    } else {
      alert('يرجى ملء جميع الحقول المطلوبة')
    }
  }

  const handleEditPptpServer = (server) => {
    setEditingPptpServer(server)
  }

  const handleSavePptpServer = async () => {
    try {
      setPptpServers(pptpServers.map(s => s.id === editingPptpServer.id ? editingPptpServer : s))
      setEditingPptpServer(null)
      alert('تم تحديث خادم PPTP بنجاح')
    } catch (error) {
      console.error('Error updating PPTP server:', error)
      alert('خطأ في تحديث خادم PPTP')
    }
  }

  const handleDeletePptpServer = async (id) => {
    if (confirm('هل أنت متأكد من حذف خادم PPTP هذا؟')) {
      try {
        setPptpServers(pptpServers.filter(s => s.id !== id))
        alert('تم حذف خادم PPTP بنجاح')
      } catch (error) {
        console.error('Error deleting PPTP server:', error)
        alert('خطأ في حذف خادم PPTP')
      }
    }
  }

  const DashboardTab = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">إجمالي الخوادم</p>
                <p className="text-2xl font-bold">{stats.total_servers}</p>
              </div>
              <Server className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">الخوادم المتصلة</p>
                <p className="text-2xl font-bold">{stats.online_servers}</p>
              </div>
              <Activity className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">الخوادم غير المتصلة</p>
                <p className="text-2xl font-bold">{stats.offline_servers}</p>
              </div>
              <Globe className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">إجمالي المستخدمين</p>
                <p className="text-2xl font-bold">{stats.total_users}</p>
              </div>
              <Users className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>النشاط الأخير</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>تم تحديث قاعدة بيانات الخوادم</span>
              </div>
              <span className="text-sm text-muted-foreground">الآن</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>تم تحميل {servers.length} خادم</span>
              </div>
              <span className="text-sm text-muted-foreground">منذ دقيقة</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>تم تفعيل لوحة التحكم الإدارية</span>
              </div>
              <span className="text-sm text-muted-foreground">منذ 5 دقائق</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const UsersTab = () => (
    <Card>
      <CardHeader>
        <CardTitle>إدارة المستخدمين</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{user.username}</h3>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                  {user.status === 'active' ? 'نشط' : 'غير نشط'}
                </Badge>
                <Badge variant="outline">{user.plan}</Badge>
                <span className="text-sm text-muted-foreground">آخر ظهور: {user.lastSeen}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )

  const ServersTab = () => (
    <div className="space-y-6">
      {/* Refresh Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">إدارة الخوادم</h2>
        <Button onClick={loadServers} disabled={isLoading}>
          <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          تحديث
        </Button>
      </div>

      {/* Add New Server */}
      <Card>
        <CardHeader>
          <CardTitle>إضافة خادم جديد</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Input
              placeholder="اسم الخادم"
              value={newServer.name}
              onChange={(e) => setNewServer({...newServer, name: e.target.value})}
            />
            <Input
              placeholder="الدولة"
              value={newServer.country}
              onChange={(e) => setNewServer({...newServer, country: e.target.value})}
            />
            <Input
              placeholder="المدينة"
              value={newServer.city}
              onChange={(e) => setNewServer({...newServer, city: e.target.value})}
            />
            <Input
              placeholder="عنوان IP"
              value={newServer.ip}
              onChange={(e) => setNewServer({...newServer, ip: e.target.value})}
            />
            <Button onClick={handleAddServer} className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              إضافة
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Servers List */}
      <Card>
        <CardHeader>
          <CardTitle>قائمة الخوادم ({servers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
              <p>جاري تحميل الخوادم...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {servers.map((server) => (
                <div key={server.id} className="flex items-center justify-between p-4 border rounded-lg">
                  {editingServer && editingServer.id === server.id ? (
                    <div className="flex items-center gap-4 flex-1">
                      <Input
                        value={editingServer.name}
                        onChange={(e) => setEditingServer({...editingServer, name: e.target.value})}
                        className="flex-1"
                      />
                      <Input
                        value={editingServer.city}
                        onChange={(e) => setEditingServer({...editingServer, city: e.target.value})}
                        className="w-32"
                      />
                      <Input
                        value={editingServer.ip}
                        onChange={(e) => setEditingServer({...editingServer, ip: e.target.value})}
                        className="w-40"
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={handleSaveServer}>
                          <Save className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setEditingServer(null)}>
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Server className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{server.name}</h3>
                          <p className="text-sm text-muted-foreground">{server.ip}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge variant={server.status === 'online' ? 'default' : 'destructive'}>
                          {server.status === 'online' ? 'متصل' : 'غير متصل'}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          الحمولة: {server.load}% | المستخدمين: {server.users}
                        </span>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEditServer(server)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDeleteServer(server.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
              {servers.length === 0 && !isLoading && (
                <div className="text-center py-8 text-muted-foreground">
                  لا توجد خوادم متاحة
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )

  const PPTPTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">إدارة خوادم PPTP</h2>
      </div>

      {/* Add New PPTP Server Form */}
      <Card>
        <CardHeader>
          <CardTitle>إضافة خادم PPTP جديد</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pptp-name">اسم الخادم</Label>
              <Input
                id="pptp-name"
                value={newPptpServer.name}
                onChange={(e) => setNewPptpServer({...newPptpServer, name: e.target.value})}
                placeholder="مثال: PPTP US Server"
              />
            </div>
            <div>
              <Label htmlFor="pptp-server">عنوان الخادم</Label>
              <Input
                id="pptp-server"
                value={newPptpServer.server}
                onChange={(e) => setNewPptpServer({...newPptpServer, server: e.target.value})}
                placeholder="مثال: pptp.example.com"
              />
            </div>
            <div>
              <Label htmlFor="pptp-username">اسم المستخدم</Label>
              <Input
                id="pptp-username"
                value={newPptpServer.username}
                onChange={(e) => setNewPptpServer({...newPptpServer, username: e.target.value})}
                placeholder="اسم المستخدم"
              />
            </div>
            <div>
              <Label htmlFor="pptp-password">كلمة المرور</Label>
              <Input
                id="pptp-password"
                type="password"
                value={newPptpServer.password}
                onChange={(e) => setNewPptpServer({...newPptpServer, password: e.target.value})}
                placeholder="كلمة المرور"
              />
            </div>
          </div>
          <Button onClick={handleAddPptpServer} className="mt-4">
            <Plus className="w-4 h-4 mr-2" />
            إضافة خادم PPTP
          </Button>
        </CardContent>
      </Card>

      {/* PPTP Servers List */}
      <Card>
        <CardHeader>
          <CardTitle>قائمة خوادم PPTP ({pptpServers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-4">جاري التحميل...</div>
          ) : (
            <div className="space-y-4">
              {pptpServers.map((server) => (
                <div key={server.id} className="border rounded-lg p-4">
                  {editingPptpServer && editingPptpServer.id === server.id ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>اسم الخادم</Label>
                        <Input
                          value={editingPptpServer.name}
                          onChange={(e) => setEditingPptpServer({...editingPptpServer, name: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label>عنوان الخادم</Label>
                        <Input
                          value={editingPptpServer.server}
                          onChange={(e) => setEditingPptpServer({...editingPptpServer, server: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label>اسم المستخدم</Label>
                        <Input
                          value={editingPptpServer.username}
                          onChange={(e) => setEditingPptpServer({...editingPptpServer, username: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label>كلمة المرور</Label>
                        <Input
                          type="password"
                          value={editingPptpServer.password}
                          onChange={(e) => setEditingPptpServer({...editingPptpServer, password: e.target.value})}
                        />
                      </div>
                      <div className="flex gap-2 md:col-span-2">
                        <Button onClick={handleSavePptpServer} size="sm">
                          <Save className="w-4 h-4 mr-2" />
                          حفظ
                        </Button>
                        <Button onClick={() => setEditingPptpServer(null)} variant="outline" size="sm">
                          إلغاء
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between items-center">
                      <div className="space-y-1">
                        <h3 className="font-semibold">{server.name}</h3>
                        <p className="text-sm text-gray-600">الخادم: {server.server}</p>
                        <p className="text-sm text-gray-600">المستخدم: {server.username}</p>
                        <Badge variant={server.status === 'online' ? 'default' : 'secondary'}>
                          {server.status === 'online' ? 'متصل' : 'غير متصل'}
                        </Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={() => handleEditPptpServer(server)} size="sm" variant="outline">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button onClick={() => handleDeletePptpServer(server.id)} size="sm" variant="destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {pptpServers.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  لا توجد خوادم PPTP مضافة بعد
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold">لوحة التحكم الإدارية</h1>
          </div>
          <Button variant="outline" onClick={onLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            تسجيل الخروج
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">لوحة القيادة</TabsTrigger>
            <TabsTrigger value="users">المستخدمين</TabsTrigger>
            <TabsTrigger value="servers">الخوادم</TabsTrigger>
            <TabsTrigger value="pptp">خوادم PPTP</TabsTrigger>
          </TabsList>
          
          <TabsContent value="dashboard" className="mt-6">
            <DashboardTab />
          </TabsContent>
          
          <TabsContent value="users" className="mt-6">
            <UsersTab />
          </TabsContent>
          
          <TabsContent value="servers" className="mt-6">
            <ServersTab />
          </TabsContent>
          
          <TabsContent value="pptp" className="mt-6">
            <PPTPTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return isLoggedIn ? (
    <AdminDashboard onLogout={() => setIsLoggedIn(false)} />
  ) : (
    <AdminLogin onLogin={setIsLoggedIn} />
  )
}

