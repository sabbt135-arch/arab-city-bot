import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Terminal, Activity, Server, Shield, Command, Radio, Hash } from 'lucide-react';

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden scanline bg-black">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] bg-[#00ff41]/5 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none"></div>
      <div className="radar-sweep"></div>
      
      {/* Header */}
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8 flex items-center gap-3 animate-fade-in-down opacity-0" style={{ animationDelay: '100ms' }}>
        <Shield className="text-[#00ff41] w-5 h-5 sm:w-6 sm:h-6" />
        <div className="font-mono text-xs sm:text-sm tracking-widest text-[#00ff41]/80">
          ARAB CITY RP <span className="text-gray-700 mx-2">|</span> عرب سيتي
        </div>
      </div>

      <div className="absolute top-4 right-4 sm:top-8 sm:right-8 flex items-center gap-2 animate-fade-in-down opacity-0" style={{ animationDelay: '200ms' }}>
        <Activity className="text-[#00ff41] w-4 h-4 animate-pulse" />
        <span className="font-mono text-[10px] sm:text-xs text-[#00ff41] tracking-wider hidden sm:inline-block">SYSTEM.OP.NORMAL</span>
      </div>

      {/* Main HUD Panel */}
      <div className="w-full max-w-3xl relative z-10 mt-12 sm:mt-0">
        
        {/* Decorative corner brackets */}
        <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-[#00ff41]/50 hidden sm:block"></div>
        <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-[#00ff41]/50 hidden sm:block"></div>
        <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-[#00ff41]/50 hidden sm:block"></div>
        <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-[#00ff41]/50 hidden sm:block"></div>

        <div className="glow-box bg-[#050505]/80 backdrop-blur-xl p-6 sm:p-12 animate-fade-in-up opacity-0" style={{ animationDelay: '300ms' }}>
          
          {/* Status Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 border-b border-[#00ff41]/10 pb-8">
            <div>
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-widest font-sans mb-3 flex items-center gap-4">
                𝐀𝐒 | 𝐒𝐲𝐬𝐭𝐞𝐦
              </h1>
              <div className="flex items-center gap-4 font-mono text-[#00ff41]/60 text-xs sm:text-sm">
                <span className="flex items-center gap-1.5"><Server className="w-3.5 h-3.5" /> ID: AS-SYS-001</span>
                <span className="text-gray-700">|</span>
                <span className="flex items-center gap-1.5"><Radio className="w-3.5 h-3.5" /> PING: 12ms</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-[#00ff41]/10 border border-[#00ff41]/30 px-5 py-2.5 rounded shadow-[0_0_20px_rgba(0,255,65,0.15)] w-full md:w-auto justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-[#00ff41] animate-pulse shadow-[0_0_10px_rgba(0,255,65,0.8)]"></div>
              <span className="font-mono text-[#00ff41] font-bold tracking-[0.2em] text-sm pt-0.5">ONLINE</span>
            </div>
          </div>

          {/* Description */}
          <div className="border-r-2 border-[#00ff41]/50 pr-6 py-2 mb-10 relative overflow-hidden" dir="rtl">
            <div className="absolute inset-0 bg-gradient-to-l from-[#00ff41]/5 to-transparent pointer-events-none"></div>
            <p className="text-lg sm:text-xl text-gray-200 font-sans leading-relaxed relative z-10">
              البوت شغال ويوزع الرتب على الأعضاء تلقائياً
            </p>
            <p className="text-[#00ff41]/50 text-xs mt-3 font-mono text-left relative z-10" dir="ltr">
              <span className="text-gray-500">{'>'}</span> SYSTEM_ROLE_ASSIGNMENT : <span className="text-[#00ff41]">ACTIVE</span>
            </p>
          </div>

          {/* Commands */}
          <div className="space-y-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px bg-[#00ff41]/20 flex-1"></div>
              <Terminal className="w-4 h-4 text-[#00ff41]" />
              <h2 className="font-mono text-[#00ff41] tracking-[0.2em] text-xs uppercase">Available_Commands</h2>
              <div className="h-px bg-[#00ff41]/20 flex-1"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="group border border-white/10 bg-white/[0.02] p-5 hover:border-[#00ff41]/40 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00ff41]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 flex flex-col items-end text-right" dir="rtl">
                  <div className="flex items-center justify-between w-full mb-4" dir="ltr">
                    <span className="font-mono bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-gray-300 group-hover:border-[#00ff41]/50 group-hover:text-[#00ff41] transition-colors flex items-center gap-2">
                      <Hash className="w-3 h-3 text-gray-500" /> تس 1
                    </span>
                    <Command className="w-4 h-4 text-gray-600 group-hover:text-[#00ff41] transition-colors" />
                  </div>
                  <h3 className="font-bold text-white mb-2 text-lg">اختيار المهنة</h3>
                  <p className="text-sm text-gray-400 font-sans leading-relaxed">فتح قائمة الوظائف واختيار المهنة المناسبة لك داخل الخادم</p>
                </div>
              </div>

              <div className="group border border-white/10 bg-white/[0.02] p-5 hover:border-[#00ff41]/40 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00ff41]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 flex flex-col items-end text-right" dir="rtl">
                  <div className="flex items-center justify-between w-full mb-4" dir="ltr">
                    <span className="font-mono bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-gray-300 group-hover:border-[#00ff41]/50 group-hover:text-[#00ff41] transition-colors flex items-center gap-2">
                      <Hash className="w-3 h-3 text-gray-500" /> تس 2
                    </span>
                    <Command className="w-4 h-4 text-gray-600 group-hover:text-[#00ff41] transition-colors" />
                  </div>
                  <h3 className="font-bold text-white mb-2 text-lg">الإشعارات</h3>
                  <p className="text-sm text-gray-400 font-sans leading-relaxed">تفعيل أو إيقاف استلام التنبيهات والإشعارات من البوت</p>
                </div>
              </div>
            </div>
          </div>

        </div>
        
        {/* Footer info */}
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 mt-8 text-gray-600 font-mono text-[10px] sm:text-xs opacity-60 animate-fade-in-up opacity-0" style={{ animationDelay: '400ms' }}>
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-[#00ff41]/50 rounded-full"></div> UPTIME: 99.99%</span>
          </div>
          <div className="flex gap-4">
            <span>SYS_VER: 2.4.1</span>
            <span>SECURE_CONNECTION</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={() => <div className="min-h-screen bg-black text-[#00ff41] font-mono flex items-center justify-center">404 - SYSTEM NOT FOUND</div>} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;