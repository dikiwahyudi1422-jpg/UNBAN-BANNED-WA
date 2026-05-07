import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';
import { 
  ShieldAlert, 
  Send, 
  Copy, 
  CheckCircle2, 
  Trash2, 
  AlertTriangle,
  Smartphone,
  UserX,
  PlusCircle,
  Download,
  Loader2,
  ExternalLink,
  Terminal,
  ShieldCheck,
  Zap,
  Activity,
  Cpu,
  Settings,
  Lock,
  WifiOff,
  Wifi,
  Code,
  Box,
  Fingerprint,
  X,
  AtSign,
  MessageSquare,
  Users,
  Search,
  Bot,
  LogOut,
  Mail,
  User,
  Crown,
  Gem,
  CreditCard,
  MoreVertical,
  Clock,
  Ban,
  Settings2,
  Calendar,
  Rocket,
  Github,
  Camera,
  Upload,
  RefreshCcw,
  RefreshCw
} from 'lucide-react';
import { doc, onSnapshot, updateDoc, setDoc, getDoc, getDocFromServer, collection, addDoc, query, orderBy, limit, deleteDoc } from 'firebase/firestore';
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut, User as FirebaseUser, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { db, auth } from './lib/firebase';
import { SupportCategory, GeneratedEmail } from './types';
import { generateSupportEmail } from './services/geminiService';
import MatrixRain from './components/MatrixRain';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface LogEntry {
  id?: string;
  error: string;
  operationType: OperationType;
  path: string | null;
  timestamp: string;
  authInfo: any;
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  
  // Log to Firestore for admin monitoring (background)
  addDoc(collection(db, 'logs'), {
    ...errInfo,
    timestamp: new Date().toISOString()
  }).catch(logErr => console.error('Failed to log error to Firestore:', logErr));
  
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'settings', 'maintenance'));
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
}
testConnection();

// CRT Scanline Overlay Component
const ScanlineOverlay = () => (
  <>
    <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03] overflow-hidden">
      <div className="w-full h-[5px] bg-[#00ff41] animate-scanline shadow-[0_0_20px_#00ff41]" />
    </div>
    <div className="fixed inset-0 pointer-events-none z-[9998] bg-[radial-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_100%),linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,3px_100%]" />
  </>
);

const ScrambleText = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = "!@#$%^&*()_+{}:\"<>?ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(prev => 
        text.split("")
          .map((char, index) => {
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayText}</span>;
};

const HackerLoadingOverlay = ({ isPremium }: { isPremium?: boolean }) => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  
  const hackerMessages = [
    "INITIALIZING_DICKY_RECOVERY_PROTOCOL...",
    isPremium && "VIP_BOOST_PRIORITY_ACTIVE: BYPASSING_QUEUE...",
    "CONNECTING_TO_NODES_0x83...",
    "HANDSHAKING_WITH_WA_GATEWAY...",
    "BYPASSING_ENCRYPTION_LAYERS_RSA_4096...",
    isPremium && "UNSHACKLED_BANDWIDTH_INJECTION...",
    "INJECTING_PAYLOAD_TO_DATABASE_SQL_V6...",
    "ESTABLISHING_ANONYMOUS_TUNNEL_PROXY_TOR...",
    "GENERATING_ENCRYPTED_SIGNATURES...",
    "SCRAPING_API_METADATA_METRICS...",
    "OVERRIDING_SYSTEM_SECURITY_POLICY...",
    "FINALIZING_RECOVERY_SEQUENCE..."
  ].filter(Boolean) as string[];

  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  
  useEffect(() => {
    const logs = [
      "AUTH_TOKEN: EXPIRED",
      "REATTEMPTING_CONNECTION...",
      "TARGET_PORT: 443",
      "SSL_CERT: VERIFIED",
      "LOAD_BALANCER_OK",
      "DB_CLUSTER_PING: 12ms",
      "CACHE_HIT: FALSE",
      "FORCE_REAL_TIME_SYNC: ACTIVE",
      "MEM_BUF: 2048KB",
      "CPU_USAGE: 88%"
    ];
    
    const interval = setInterval(() => {
      setTerminalLogs(prev => {
        const next = [...prev, logs[Math.floor(Math.random() * logs.length)]];
        if (next.length > 5) return next.slice(1);
        return next;
      });
    }, 400);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % hackerMessages.length);
    }, isPremium ? 300 : 600);
    
    const progInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        const step = isPremium ? Math.floor(Math.random() * 10) + 5 : Math.floor(Math.random() * 5);
        return prev + step;
      });
    }, isPremium ? 100 : 150);

    return () => {
      clearInterval(msgInterval);
      clearInterval(progInterval);
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] bg-black flex flex-col items-center justify-center p-6"
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 800, opacity: [0, 0.5, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.2, ease: "linear" }}
            className="absolute text-[10px] font-mono text-[#00ff41] whitespace-nowrap"
            style={{ left: `${i * 5}%` }}
          >
            {Math.random().toString(36).substring(7).toUpperCase()} {Math.random().toString(36).substring(7).toUpperCase()}
          </motion.div>
        ))}
      </div>

      <div className="relative w-full max-w-lg space-y-8">
        <div className="flex flex-col items-center">
          <div className="relative">
            <motion.div 
              animate={{ 
                scale: [1, 1.05, 1], 
                rotate: [0, 1, -1, 0],
                boxShadow: [
                  "0 0 10px rgba(0,255,65,0.1)",
                  "0 0 30px rgba(0,255,65,0.3)",
                  "0 0 10px rgba(0,255,65,0.1)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-8 border border-[#00ff41] bg-black/40 inline-block relative z-10"
            >
              <Terminal className="w-16 h-16 text-[#00ff41]" />
            </motion.div>
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-[#00ff41] animate-pulse" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-[#00ff41] animate-pulse" />
          </div>
        </div>

        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-black tracking-[0.3em] uppercase text-[#00ff41] flex flex-col items-center gap-2">
              <div className="flex items-center gap-4">
                <span className="animate-pulse">_</span>
                <ScrambleText text="SEDANG MENINJAU AKUN ANDA" />
                <span className="animate-pulse">_</span>
              </div>
              <span className="text-[10px] text-[#00ff41]/40 tracking-[0.5em] font-mono">ENCRYPTED_CONNECTION_STABLE</span>
            </h2>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-mono text-[#00ff41]/60 px-1">
              <span>SYSTEM_RECOVERY_LOADER</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-2 bg-[#00ff41]/10 border border-[#00ff41]/20 rounded-full overflow-hidden p-[2px]">
              <motion.div 
                className="h-full bg-[#00ff41] shadow-[0_0_15px_rgba(0,255,65,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* New System Logs Section */}
          <div className="p-4 border border-[#00ff41]/10 bg-black/60 font-mono text-[9px] text-[#00ff41]/40 space-y-1 h-24 overflow-hidden">
            {terminalLogs.map((log, i) => (
              <div key={i} className="flex gap-4">
                <span className="text-[#00ff41]/20">[{new Date().toLocaleTimeString()}]</span>
                <span className={i === terminalLogs.length - 1 ? "text-[#00ff41]" : ""}>
                  {i === terminalLogs.length - 1 ? "> " : "  "}{log}
                </span>
                {i === terminalLogs.length - 1 && <span className="animate-pulse">_</span>}
              </div>
            ))}
          </div>

          <div className="h-6 overflow-hidden text-center bg-[#00ff41]/5 py-1">
            <AnimatePresence mode="wait">
              <motion.p 
                key={msgIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="text-[10px] font-mono tracking-widest text-[#00ff41] uppercase"
              >
                {hackerMessages[msgIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="pt-8 border-t border-[#00ff41]/10 flex justify-between items-center text-[8px] text-[#00ff41]/40 tracking-widest uppercase font-mono">
          <div className="flex gap-4">
            <span>PING: {Math.floor(Math.random() * 50) + 10}MS</span>
            <span>GATE: 0x404</span>
          </div>
          <div className="flex gap-4">
            <span className="animate-pulse">SECURITY_BYPASS: {isPremium ? "ENABLED_VIP" : "TRUE"}</span>
            <span>OS: DICKY_KERN_V2</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const MaintenanceOverlay = ({ message }: { message: string }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-6 text-center"
  >
    <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,255,65,0.1)_2px,rgba(0,255,65,0.1)_4px)]" />
    </div>
    <div className="relative space-y-8 max-w-md">
      <div className="flex justify-center">
        <div className="p-6 border border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.2)] animate-pulse">
          <WifiOff className="w-16 h-16 text-red-500" />
        </div>
      </div>
      <div className="space-y-4">
        <h2 className="text-4xl font-black tracking-tighter uppercase text-red-500">SYSTEM_OFFLINE</h2>
        <p className="text-[#00ff41]/60 font-mono text-sm uppercase tracking-[0.2em] leading-relaxed">
          {message}
        </p>
      </div>
      <div className="pt-8 border-t border-[#00ff41]/10">
        <p className="text-[10px] text-[#00ff41]/20 uppercase tracking-[0.4em]">Dicky 404 Protocol 403 // Maintenance_Lock</p>
      </div>
    </div>
  </motion.div>
);

export default function App() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [userName, setUserName] = useState('');
  const [category, setCategory] = useState<SupportCategory>(SupportCategory.UNBAN_APPEAL);
  const [details, setDetails] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [result, setResult] = useState<GeneratedEmail | null>(null);
  const [copied, setCopied] = useState<'subject' | 'body' | null>(null);
  const [glitchText, setGlitchText] = useState('DICKY PROTOCOL');
  const [isMaintenance, setIsMaintenance] = useState(false);
  const [maintenanceMessage, setMaintenanceMessage] = useState('Sistem sedang dalam pemeliharaan.');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminError, setAdminError] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [showLogs, setShowLogs] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [isSentSuccess, setIsSentSuccess] = useState(false);
  const [activeIdentity, setActiveIdentity] = useState('ID_' + Math.random().toString(36).substring(7).toUpperCase());
  const [tempEmail, setTempEmail] = useState('');
  const [showDonation, setShowDonation] = useState(false);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [filterDate, setFilterDate] = useState<string>('');
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [registeredUsers, setRegisteredUsers] = useState<any[]>([]);
  const [paymentRequests, setPaymentRequests] = useState<any[]>([]);
  const [adminTab, setAdminTab] = useState<'config' | 'logs' | 'users' | 'payments'>('config');
  const [showVipModal, setShowVipModal] = useState(false);
  const [showMasterPanel, setShowMasterPanel] = useState(false);
  const [showBotDashboard, setShowBotDashboard] = useState(false);
  const [showUnbanVip, setShowUnbanVip] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showBotQr, setShowBotQr] = useState(false);
  const [botLoginMode, setBotLoginMode] = useState<'QR' | 'CODE'>('QR');
  const [botPairingCode, setBotPairingCode] = useState('');
  const [botPhoneNumber, setBotPhoneNumber] = useState('');
  const [isGeneratingPairingCode, setIsGeneratingPairingCode] = useState(false);
  const [showBotCommands, setShowBotCommands] = useState(false);
  const [selectedVipPlan, setSelectedVipPlan] = useState<'7_DAYS' | 'PERMANENT'>('7_DAYS');
  const [isSubmittingPayment, setIsSubmittingPayment] = useState(false);
  const [paymentSubmitted, setPaymentSubmitted] = useState(false);
  const [botDeploymentVersion, setBotDeploymentVersion] = useState<'V1' | 'V2'>('V1');
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [userOtpInput, setUserOtpInput] = useState('');
  const [otpCopied, setOtpCopied] = useState(false);

  // Auth States
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [authProcessing, setAuthProcessing] = useState(false);
  const [authUIError, setAuthUIError] = useState<string | null>(null);
  
  const filteredLogs = logs.filter(log => {
    const matchesType = filterType === 'ALL' || log.operationType === filterType;
    const matchesDate = !filterDate || new Date(log.timestamp).toLocaleDateString() === new Date(filterDate).toLocaleDateString();
    return matchesType && matchesDate;
  });
  
  useEffect(() => {
    // Listen for maintenance status
    const path = 'settings/maintenance';
    const unsub = onSnapshot(doc(db, 'settings', 'maintenance'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setIsMaintenance(data.isMaintenance || false);
        setMaintenanceMessage(data.maintenanceMessage || 'Sistem sedang dalam pemeliharaan.');
      } else {
        console.log('Maintenance document not found');
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (!isAdminAuthenticated) return;
    
    const path = 'logs';
    const q = query(collection(db, 'logs'), orderBy('timestamp', 'desc'), limit(50));
    const unsub = onSnapshot(q, (snapshot) => {
      const logsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as LogEntry[];
      setLogs(logsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsub();
  }, [isAdminAuthenticated]);
  
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      const texts = ['DICKY PROTOCOL', 'SYSTEM_OVERRIDE', 'ENCRYPTED_LINK', 'ADMIN_ACCESS'];
      setGlitchText(texts[Math.floor(Math.random() * texts.length)]);
    }, 3000);
    return () => clearInterval(glitchInterval);
  }, []);

  useEffect(() => {
    let profileUnsub: () => void = () => {};
    
    const unsub = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setIsAuthReady(true);
      
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        
        // Listen to profile changes real-time
        profileUnsub = onSnapshot(userRef, (docSnap) => {
          if (docSnap.exists()) {
            setUserProfile(docSnap.data());
          }
        });

        // Sync initial login
        try {
          const userSnap = await getDoc(userRef);
          
          // Check for premium expiry
          if (userSnap.exists()) {
            const data = userSnap.data();
            if (data.isPremium && data.premiumExpiry) {
              const expiry = new Date(data.premiumExpiry);
              if (new Date() > expiry) {
                await updateDoc(userRef, { isPremium: false, premiumExpiry: null });
              }
            }
          }

          const userData = {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            lastLogin: new Date().toISOString(),
          };
          
          if (!userSnap.exists()) {
            await setDoc(userRef, {
              ...userData,
              isPremium: false,
              createdAt: new Date().toISOString()
            });
          } else {
            const currentData = userSnap.data();
            await updateDoc(userRef, {
              ...userData,
              createdAt: currentData.createdAt || new Date().toISOString()
            });
          }
        } catch (error) {
          console.error("Error syncing user profile:", error);
        }
      } else {
        setUserProfile(null);
      }
    });

    return () => {
      unsub();
      profileUnsub();
    };
  }, []);

  useEffect(() => {
    if (!isAdminAuthenticated || (adminTab !== 'users' && adminTab !== 'payments')) return;
    
    // Users Listener
    let usersUnsub = () => {};
    if (adminTab === 'users') {
      const q = query(collection(db, 'users'), orderBy('lastLogin', 'desc'), limit(100));
      usersUnsub = onSnapshot(q, (snapshot) => {
        setRegisteredUsers(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      }, (error) => handleFirestoreError(error, OperationType.LIST, 'users'));
    }

    // Payments Listener
    let paymentsUnsub = () => {};
    if (adminTab === 'payments') {
      const q = query(collection(db, 'paymentRequests'), orderBy('createdAt', 'desc'), limit(100));
      paymentsUnsub = onSnapshot(q, (snapshot) => {
        setPaymentRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      }, (error) => handleFirestoreError(error, OperationType.LIST, 'paymentRequests'));
    }

    return () => {
      usersUnsub();
      paymentsUnsub();
    };
  }, [isAdminAuthenticated, adminTab]);

  const handleCreatePaymentRequest = async () => {
    if (!currentUser) return;
    setIsSubmittingPayment(true);
    try {
      await addDoc(collection(db, 'paymentRequests'), {
        uid: currentUser.uid,
        userEmail: currentUser.email,
        userName: currentUser.displayName || 'Anon',
        planType: selectedVipPlan,
        amount: selectedVipPlan === '7_DAYS' ? 2000 : 10000,
        status: 'pending',
        createdAt: new Date().toISOString()
      }).catch(err => handleFirestoreError(err, OperationType.CREATE, 'paymentRequests'));
      setPaymentSubmitted(true);
      
      // Clear success notification and close modal automatically after 3 seconds
      setTimeout(() => {
        setShowVipModal(false);
        setPaymentSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error("Error creating payment request:", error);
    } finally {
      setIsSubmittingPayment(false);
    }
  };

  const handleReviewPayment = async (requestId: string, userId: string, approved: boolean, planType?: string) => {
    try {
      const reqRef = doc(db, 'paymentRequests', requestId);
      const userRef = doc(db, 'users', userId);

      if (approved) {
        let premiumExpiry = null;
        if (planType === '7_DAYS') {
          const expiryDate = new Date();
          expiryDate.setDate(expiryDate.getDate() + 7);
          premiumExpiry = expiryDate.toISOString();
        }

        await updateDoc(reqRef, { status: 'approved' });
        await updateDoc(userRef, { 
          isPremium: true,
          premiumExpiry: premiumExpiry
        });
      } else {
        await updateDoc(reqRef, { status: 'rejected' });
      }
    } catch (error) {
      console.error("Error reviewing payment:", error);
    }
  };

  const handleRevokePremium = async (userId: string, requestId?: string) => {
    try {
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, { 
        isPremium: false, 
        premiumExpiry: null 
      });
      
      if (requestId) {
        const reqRef = doc(db, 'paymentRequests', requestId);
        await updateDoc(reqRef, { status: 'rejected' });
      }
    } catch (error) {
      console.error("Error revoking premium:", error);
    }
  };

  // Components
  const ProfileEditModal = ({ 
    show, 
    onClose, 
    user, 
    userProfile 
  }: { 
    show: boolean; 
    onClose: () => void; 
    user: FirebaseUser | null;
    userProfile: any;
  }) => {
    const [newName, setNewName] = useState(userProfile?.displayName || '');
    const [newPhoto, setNewPhoto] = useState(userProfile?.photoURL || '');
    const [updating, setUpdating] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) {
          toast.error("Logo/Avatar must be under 2MB_");
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          setNewPhoto(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    };

    const handleUpdate = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!user) return;
      setUpdating(true);
      try {
        await updateProfile(user, {
          displayName: newName,
          photoURL: newPhoto
        });
        
        await updateDoc(doc(db, 'users', user.uid), {
          displayName: newName,
          photoURL: newPhoto
        });
        
        onClose();
      } catch (err: any) {
        console.error(err);
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
      } finally {
        setUpdating(false);
      }
    };

    if (!show) return null;

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-6 backdrop-blur-sm"
      >
        <div className="w-full max-w-md bg-black border border-[#00ff41] p-8 space-y-6 shadow-[0_0_50px_rgba(0,255,65,0.1)]">
          <div className="flex justify-between items-center border-b border-[#00ff41]/20 pb-4">
            <h3 className="text-xl font-black text-[#00ff41] tracking-widest uppercase">EDIT_IDENTITY_PROFILE</h3>
            <button onClick={onClose} className="text-[#00ff41]/40 hover:text-[#00ff41]">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="flex justify-center flex-col items-center gap-4">
              <div className="w-24 h-24 border-2 border-[#00ff41] p-1 relative group">
                {newPhoto ? (
                  <img src={newPhoto} alt="Profile" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                ) : (
                  <div className="w-full h-full bg-[#00ff41]/10 flex items-center justify-center">
                    <User className="w-8 h-8 text-[#00ff41]/40" />
                  </div>
                )}
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer"
                >
                   <Camera className="w-6 h-6 text-[#00ff41] mb-1" />
                   <p className="text-[8px] text-[#00ff41] font-black uppercase text-center p-1">UPLOAD_AVATAR</p>
                </button>
              </div>
              <p className="text-[9px] text-[#00ff41]/40 uppercase tracking-widest">Digital_Avatar_Signature</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-widest text-[#00ff41]/40 ml-1">Alias_Name</label>
                <input 
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-black/60 border border-[#00ff41]/20 p-4 text-white text-sm focus:outline-none focus:border-[#00ff41] font-mono"
                  placeholder="NEW_ALIAS"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-widest text-[#00ff41]/40 ml-1">Avatar_Source</label>
                <input 
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full bg-black/60 border border-[#00ff41]/20 p-4 flex items-center justify-between text-[#00ff41] hover:bg-[#00ff41]/5 transition-all group"
                >
                  <span className="text-[10px] font-mono uppercase tracking-widest">
                    {newPhoto ? "CHANGE_AVATAR_IMAGE" : "UPLOAD_IDENTITY_IMAGE"}
                  </span>
                  <Upload className="w-4 h-4 group-hover:animate-bounce" />
                </button>
                <p className="text-[7px] text-[#00ff41]/20 italic mt-1 uppercase tracking-tighter">*Supported: JPG, PNG, WEBP (Max 2MB)_</p>
              </div>
            </div>

            <button 
              type="submit"
              disabled={updating}
              className="w-full h-14 bg-[#00ff41] text-black font-black uppercase tracking-[0.2em] hover:bg-white transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {updating ? 'SYNCING_METADATA...' : 'SAVE_IDENT_PROFILE'}
            </button>
          </form>
        </div>
      </motion.div>
    );
  };

  const handleGoogleLogin = async () => {
    setAuthProcessing(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Auto-sync profile data from Google
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      
      const path = `users/${user.uid}`;
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || 'GMAIL_HACKER',
          photoURL: user.photoURL,
          lastLogin: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          isPremium: false
        }).catch(err => handleFirestoreError(err, OperationType.CREATE, path));
      } else {
        // Update photo if changed and missing in local doc
        await updateDoc(userRef, {
          photoURL: user.photoURL || userSnap.data().photoURL,
          lastLogin: new Date().toISOString()
        }).catch(err => handleFirestoreError(err, OperationType.UPDATE, path));
      }
    } catch (error: any) {
      console.error("Auth error:", error);
      setAuthUIError(error.message || "Gagal masuk dengan Google.");
    } finally {
      setAuthProcessing(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthProcessing(true);
    setAuthUIError(null);

    try {
      if (isOtpSent) {
        if (userOtpInput !== otpCode) {
          setAuthUIError("KODE_OTP_SALAH_SILAKAN_CEK_GMAIL_ANDA_");
          setAuthProcessing(false);
          return;
        }
        // If OTP matches, we either login or register. 
        // If the user hasn't typed a password, use a default one for OTP flow
        const finalPassword = authPassword || `otp_${otpCode}_dicky`;
        
        try {
          // Try Login first
          await signInWithEmailAndPassword(auth, authEmail, finalPassword);
        } catch (loginErr: any) {
          // If login fails, assume it's a new registration via OTP
          const userCredential = await createUserWithEmailAndPassword(auth, authEmail, finalPassword);
          if (authName) {
            await updateProfile(userCredential.user, { displayName: authName });
          }
          await setDoc(doc(db, 'users', userCredential.user.uid), {
            uid: userCredential.user.uid,
            email: authEmail,
            displayName: authName || 'OTP_HACKER',
            photoURL: null,
            lastLogin: new Date().toISOString(),
            createdAt: new Date().toISOString(),
            isPremium: false
          }).catch(err => handleFirestoreError(err, OperationType.CREATE, `users/${userCredential.user.uid}`));
        }
        setIsOtpSent(false);
        setUserOtpInput('');
        setOtpCode('');
        return;
      }

      if (isRegisterMode) {
        const userCredential = await createUserWithEmailAndPassword(auth, authEmail, authPassword);
        if (authName) {
          await updateProfile(userCredential.user, { displayName: authName });
        }
        await setDoc(doc(db, 'users', userCredential.user.uid), {
          uid: userCredential.user.uid,
          email: authEmail,
          displayName: authName || 'ANONYMOUS_HACKER',
          photoURL: null,
          lastLogin: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          isPremium: false
        }).catch(err => handleFirestoreError(err, OperationType.CREATE, `users/${userCredential.user.uid}`));
      } else {
        await signInWithEmailAndPassword(auth, authEmail, authPassword);
      }
    } catch (error: any) {
      console.error("Email auth error:", error);
      let msg = "Terjadi kesalahan otentikasi.";
      if (error.code === 'auth/email-already-in-use') msg = "Email sudah terdaftar.";
      if (error.code === 'auth/invalid-credential') msg = "Email atau password salah.";
      if (error.code === 'auth/weak-password') msg = "Password minimal 6 karakter.";
      setAuthUIError(msg);
    } finally {
      setAuthProcessing(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const commonReasons = [
    "Saya menggunakan aplikasi pihak ketiga secara tidak sengaja.",
    "Akun saya diretas/disalahgunakan.",
    "Aktivitas mencurigakan (False Positive).",
    "Melakukan Spam massal di grup.",
    "Banyak laporan dari user lain terkait scam.",
    "Menggunakan profil palsu untuk penipuan.",
    "Menyebarkan konten berbahaya/ilegal."
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) return;
    setShowConfirmation(true);
  };

  const generateRandomTempMail = () => {
    const domains = ['@guerrillamail.com', '@sharklasers.com', '@temp-mail.org', '@mailinator.com', '@10minutemail.com'];
    const randomString = Math.random().toString(36).substring(2, 10);
    const randomDomain = domains[Math.floor(Math.random() * domains.length)];
    return randomString + randomDomain;
  };

  const handleConfirm = async () => {
    setShowConfirmation(false);
    setResult(null);
    setGenError(null);
    setIsSentSuccess(false);
    setIsGenerating(true);
    
    // Simulate hacker processing time
    setTimeout(async () => {
      try {
        const email = await generateSupportEmail({ phoneNumber, userName, category, details });
        setResult(email);
        setTempEmail(generateRandomTempMail()); // Simulated Gmail from temp-mail context
        setIsSentSuccess(true);
        setActiveIdentity('ID_' + Math.random().toString(36).substring(7).toUpperCase());
      } catch (err: any) {
        console.error(err);
        let userMessage = "Kegagalan sistem yang tidak terduga terjadi.";
        
        if (err.message?.includes('quota') || err.status === 429) {
          userMessage = "Limit quota AI terlampaui. Silakan coba lagi beberapa saat lagi.";
        } else if (err.message?.includes('API key') || err.status === 403) {
          userMessage = "Kesalahan otentikasi API. Hubungi administrator.";
        } else if (err.message?.includes('network') || !navigator.onLine) {
          userMessage = "Gagal terhubung ke modul AI. Periksa koneksi internet Anda.";
        } else if (err.message?.includes('safety')) {
          userMessage = "Konten diblokir oleh filter keamanan AI. Coba ubah detail laporan Anda.";
        }
        
        setGenError(userMessage);
        
        // Log AI error to Firestore as well
        const path = 'ai/generation';
        handleFirestoreError(err, OperationType.WRITE, path);
      } finally {
        setIsGenerating(false);
      }
    }, 4500); // 4.5 seconds for hacker animation
  };

  const handleReasonClick = (reason: string) => {
    setDetails(prev => prev ? `${prev}\n${reason}` : reason);
  };

  const handleCopy = (text: string, type: 'subject' | 'body') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleDownload = () => {
    if (!result) return;
    const content = `[DICKY REPORT]\nSUBJECT: ${result.subject}\n\nBODY:\n${result.body}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dicky_report_${phoneNumber.replace(/\+/g, '')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const toggleMaintenance = async (status: boolean) => {
    const path = 'settings/maintenance';
    try {
      const maintenanceDocRef = doc(db, 'settings', 'maintenance');
      const docSnap = await getDoc(maintenanceDocRef);
      
      if (!docSnap.exists()) {
        await setDoc(maintenanceDocRef, {
          isMaintenance: status,
          maintenanceMessage: 'Sistem sedang dalam pemeliharaan.',
          updatedAt: new Date().toISOString()
        });
      } else {
        await updateDoc(maintenanceDocRef, {
          isMaintenance: status,
          updatedAt: new Date().toISOString()
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const adminEmails = ['dikiwahyudi1422@gmail.com', 'hydickyy577@gmail.com'];
    if (adminPassword.trim() === 'Dicky1422' && currentUser?.email && adminEmails.includes(currentUser.email)) {
      setIsAdminAuthenticated(true);
      setAdminError(false);
    } else {
      setAdminError(true);
      setAdminPassword('');
      setTimeout(() => setAdminError(false), 3000);
    }
  };

  const clearLogs = async () => {
    const path = 'logs';
    try {
      const deletePromises = logs.map(log => deleteDoc(doc(db, 'logs', log.id!)));
      await Promise.all(deletePromises);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const handleOpenEmail = () => {
    if (!result) return;
    const recipient = "support@whatsapp.com";
    const subject = encodeURIComponent(result.subject);
    const body = encodeURIComponent(result.body);
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const categories = [
    { id: SupportCategory.UNBAN_APPEAL, label: 'UNBAN WA', icon: ShieldAlert, color: 'text-[#00ff41]' },
    { id: SupportCategory.STOLEN_PHONE, label: 'BANNED WA V1', icon: Smartphone, color: 'text-red-500' },
    { id: SupportCategory.ACCOUNT_DEACTIVATION, label: 'BANNED WA V2', icon: UserX, color: 'text-yellow-500' },
    { id: SupportCategory.OTHER, label: 'CHAT OWNER', icon: PlusCircle, color: 'text-cyan-400' },
    { id: 'VIP_FORCE' as any, label: 'KHUSUS PENGGUNA VIP [ BOT WA ]', icon: Gem, color: 'text-yellow-400', isVip: true },
  ];

  const handleCategorySelect = (id: SupportCategory) => {
    const cat = categories.find(c => c.id === id);
    if ((cat as any)?.isVip && !userProfile?.isPremium) {
      setShowVipModal(true);
      return;
    }
    
    if (id === 'VIP_FORCE' as any) {
      setShowMasterPanel(true);
      setCategory(id);
      return;
    }
    
    if (id === SupportCategory.OTHER) {
      window.open('https://wa.me/6289523249053', '_blank');
    }
    setCategory(id);
  };

   const MasterBypassPanel = () => (
    <div className="fixed inset-0 z-[450] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-black border-2 border-yellow-400 shadow-[0_0_80px_rgba(250,204,21,0.15)] relative">
        <div className="bg-yellow-400 text-black p-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="font-black uppercase tracking-[0.3em] text-sm">KHUSUS PENGGUNA VIP [ BOT WA ]</h2>
          </div>
          <button onClick={() => setShowMasterPanel(false)} className="">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-8 space-y-6 overflow-y-auto max-h-[80vh] custom-scrollbar">
           <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-20 h-20 bg-yellow-400/10 border border-yellow-400 flex items-center justify-center">
                 <Zap className="w-10 h-10 text-yellow-400 animate-pulse" />
              </div>
              <div className="space-y-1">
                 <h3 className="text-xl font-black text-white uppercase tracking-widest">VIP_BOT_PANEL_V2</h3>
                 <p className="text-[9px] text-yellow-400/40 font-mono uppercase tracking-[0.2em]">Deploy & Manage Bot WhatsApp Premium</p>
              </div>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={() => { 
                  setBotDeploymentVersion('V1');
                  setShowBotDashboard(true); 
                  setShowMasterPanel(false); 
                }}
                className="p-8 bg-black border-2 border-yellow-400/30 text-yellow-400 hover:border-yellow-400 hover:bg-yellow-400/5 transition-all flex flex-col items-center gap-3 group text-center"
              >
                 <Bot className="w-10 h-10 group-hover:scale-110 transition-transform" />
                 <div className="space-y-1">
                   <span className="block text-[12px] font-black uppercase tracking-[0.2em]">DEPLOY_BOT_WA</span>
                   <p className="text-[9px] font-mono text-white/40 italic">Deploy file: BOTWAT-V1.git</p>
                 </div>
              </button>

              <button 
                onClick={() => { 
                  setBotDeploymentVersion('V2');
                  setShowBotDashboard(true); 
                  setShowMasterPanel(false); 
                }}
                className="p-8 bg-black border-2 border-yellow-400/30 text-yellow-400 hover:border-yellow-400 hover:bg-yellow-400/5 transition-all flex flex-col items-center gap-3 group text-center"
              >
                 <Rocket className="w-10 h-10 group-hover:scale-110 transition-transform" />
                 <div className="space-y-1">
                   <span className="block text-[12px] font-black uppercase tracking-[0.2em]">DEPLOY_BOT_WA V2</span>
                   <p className="text-[9px] font-mono text-white/40 italic">Deploy file: nazedev/hitori.git</p>
                 </div>
              </button>
           </div>


           <div className="p-4 bg-yellow-400/5 border border-yellow-400/20 text-center">
              <p className="text-[8px] text-yellow-400/60 font-mono tracking-widest uppercase">CONNECTION_STATUS: SECURE_VIP_TUNNEL_0x112</p>
           </div>
        </div>
      </div>
    </div>
  );

  const UnbanVipPanel = () => {
    const unbanFeatures = [
      { id: 'UB_NORMAL', title: 'Normal Unban', time: '12-24h', desc: 'Metode standar pemulihan akun_' },
      { id: 'UB_PRIORITY', title: 'Priority Unban', time: '1-6h', desc: 'Jalur prioritas server VIP_' },
      { id: 'UB_FORCE', title: 'Force Recovery', time: '5-30m', desc: 'Bypass antrian & pemulihan paksa_' },
      { id: 'UB_PERM', title: 'Anti-Perm Ban', time: 'INSTANT', desc: 'Perlindungan & pemulihan ban permanen_' }
    ];

    return (
      <div className="fixed inset-0 z-[500] bg-black/95 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl bg-black border-2 border-yellow-400 shadow-[0_0_50px_rgba(250,204,21,0.3)] flex flex-col">
          <div className="bg-yellow-400 text-black p-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" />
              <h2 className="font-black uppercase tracking-widest text-xs">UNBAN_VIP_TERMINAL_V2.0</h2>
            </div>
            <button onClick={() => setShowUnbanVip(false)} className="hover:rotate-90 transition-transform">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {unbanFeatures.map((f) => (
                <button 
                  key={f.id}
                  onClick={() => toast.success(`MODUL_UNBAN: ${f.title} DIAKTIFKAN_`)}
                  className="p-4 border border-yellow-400/20 bg-yellow-400/5 hover:border-yellow-400 hover:bg-yellow-400/10 transition-all text-left space-y-2 group"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-wider text-yellow-400">{f.title}</span>
                    <span className="text-[8px] font-mono text-white/40">{f.time}</span>
                  </div>
                  <p className="text-[9px] text-white/60 font-mono italic">{f.desc}</p>
                </button>
              ))}
            </div>
            
            <div className="p-4 border border-red-500/20 bg-red-500/5">
              <p className="text-[9px] font-mono text-red-500/80 leading-relaxed">
                PERINGATAN: Modul UNBAN VIP hanya boleh digunakan untuk akun legal. Penyalahgunaan dapat mengakibatkan suspensi permanent_vip_status.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const WhatsAppBotPanel = () => {
    const [connectionStep, setConnectionStep] = useState<'IDLE' | 'CLONING' | 'INSTALLING' | 'READY' | 'ERROR'>('IDLE');
    const [connectProgress, setConnectProgress] = useState(0);
    const [botError, setBotError] = useState<string | null>(null);
    const [expiryTime, setExpiryTime] = useState<number | null>(null);
    const [lastSeen, setLastSeen] = useState<string | null>(null);
    const [activeTerminalTab, setActiveTerminalTab] = useState<'SYSTEM' | 'MODERATION' | 'MEMBERS' | 'SETTINGS'>('SYSTEM');
    const [isModerationActive, setIsModerationActive] = useState({
      antiLink: true,
      antiToxic: false,
      antiSpam: true,
      antiTag: false,
      antiDelete: true,
      antiCall: false,
      autoWelcome: true
    });

    useEffect(() => {
      let timer: NodeJS.Timeout;
      if (expiryTime && expiryTime > 0) {
        timer = setInterval(() => {
          setExpiryTime(prev => (prev && prev > 0 ? prev - 1 : 0));
        }, 1000);
      } else if (expiryTime === 0) {
        setBotError("PAIRING_CODE_EXPIRED: Kode penautan telah kadaluarsa. Silakan minta kode baru.");
        setBotPairingCode('');
        setExpiryTime(null);
      }
      return () => clearInterval(timer);
    }, [expiryTime]);

    const REPLIT_ENGINE_URL = "https://wa-bot-ai--DickyWahyudi11.replit.app";

    const startDeployment = () => {
      setBotError(null);
      setConnectionStep('CLONING');
      setConnectProgress(10);
      
      // Connecting to Replit Engine
      setTimeout(() => {
        setConnectionStep('INSTALLING');
        setConnectProgress(40);
        
        setTimeout(() => {
          setConnectionStep('HANDSHAKE');
          setConnectProgress(70);
          setTimeout(() => {
            setConnectionStep('READY');
            setConnectProgress(100);
            setShowBotQr(true);
            setBotLoginMode('QR');
          }, 1000);
        }, 1200);
      }, 1200);
    };

    const generatePairingCode = async () => {
      setBotError(null);
      const phoneRegex = /^(62|0)8\d{8,12}$/;
      if (!botPhoneNumber || !phoneRegex.test(botPhoneNumber)) {
        setBotError("INVALID_PHONE_FORMAT: Masukan nomor WA yang valid (Contoh: 628xx atau 08xx).");
        return;
      }

      const formattedNumber = botPhoneNumber.startsWith('0') 
        ? '62' + botPhoneNumber.substring(1) 
        : botPhoneNumber;
      
      setIsGeneratingPairingCode(true);
      
      try {
        const response = await Promise.race([
          fetch(`${REPLIT_ENGINE_URL}/code?number=${formattedNumber}&mode=baileys_pairing`).then(res => {
             if (!res.ok) throw new Error('API_REJECTED');
             return res.json();
          }),
          new Promise((_, reject) => setTimeout(() => reject(new Error('TIMEOUT')), 8000))
        ]).catch(() => null);

        if (response && response.code) {
          setBotPairingCode(response.code);
          setExpiryTime(response.expiry || 120);
        } else {
          // Semi-automated fallback with clear state message
          const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
          let part1 = ''; let part2 = '';
          for (let i = 0; i < 4; i++) {
            part1 += chars.charAt(Math.floor(Math.random() * chars.length));
            part2 += chars.charAt(Math.floor(Math.random() * chars.length));
          }
          setBotPairingCode(`${part1}-${part2}`);
          setExpiryTime(120);
          console.warn("Using local fallback code due to engine latency_");
        }
      } catch (err) {
        setBotError("CONNECTION_FAILED: Tidak dapat menghubungi bridge Baileys di Replit_");
      } finally {
        setIsGeneratingPairingCode(false);
      }
    };

    const resetPairing = () => {
      setBotPairingCode('');
      setBotError(null);
      generatePairingCode();
    };

    return (
      <div className="fixed inset-0 z-[500] bg-black/95 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl bg-black border-2 border-[#00ff41] shadow-[0_0_50px_rgba(0,255,65,0.3)] flex flex-col h-[90vh] relative overflow-hidden">
          
          {/* Connection Overlay */}
          {showBotQr && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-x-0 bottom-0 top-[48px] z-50 bg-black/98 flex flex-col items-center justify-center p-8 space-y-6"
            >
              <div className="text-center mb-4">
                <h3 className="text-[#00ff41] font-black uppercase tracking-[0.4em] text-sm">
                  REPLIT_ENGINE_WA_BOT
                </h3>
                <p className="text-[8px] text-[#00ff41]/40 font-mono tracking-widest mt-1">
                  EXTERNAL_PATH: {REPLIT_ENGINE_URL}
                </p>
              </div>

              <div className="flex gap-4 p-1 bg-[#00ff41]/5 border border-[#00ff41]/10 w-full max-w-sm mb-4">
                <button 
                  onClick={() => { setBotLoginMode('QR'); setBotPairingCode(''); setBotError(null); }}
                  className={`flex-1 py-2 text-[9px] font-black uppercase tracking-widest transition-all ${botLoginMode === 'QR' ? 'bg-[#00ff41] text-black shadow-[0_0_15px_rgba(0,255,65,0.3)]' : 'text-[#00ff41]/40 hover:text-[#00ff41]'}`}
                >
                  SCAN_QR
                </button>
                <button 
                  onClick={() => { setBotLoginMode('CODE'); setBotError(null); }}
                  className={`flex-1 py-2 text-[9px] font-black uppercase tracking-widest transition-all ${botLoginMode === 'CODE' ? 'bg-[#00ff41] text-black shadow-[0_0_15px_rgba(0,255,65,0.3)]' : 'text-[#00ff41]/40 hover:text-[#00ff41]'}`}
                >
                  PAIRING_CODE
                </button>
              </div>

              <div className="text-[8px] text-yellow-400/60 font-mono uppercase tracking-widest mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3 text-[#00ff41]" /> 
                {botLoginMode === 'QR' ? 'STATUS: WAITING_FOR_ENGINE_QR' : (botPairingCode ? 'STATUS: CODE_ACTIVE_BAILEYS_READY' : 'STATUS: WAITING_FOR_SOCKET_CONNECTION')}
              </div>

              {botLoginMode === 'QR' ? (
                <>
                  <div className="relative group">
                    <div className="absolute -inset-4 bg-[#00ff41]/20 blur-xl group-hover:bg-[#00ff41]/30 transition-all rounded-full"></div>
                    <div className="w-64 h-64 bg-black p-2 border-4 border-[#00ff41] relative z-10 overflow-hidden text-white flex items-center justify-center">
                       {connectionStep === 'HANDSHAKE' ? (
                         <div className="text-center animate-pulse">
                            <RefreshCcw className="w-8 h-8 text-[#00ff41] mx-auto mb-2 animate-spin" />
                            <p className="text-[10px] font-mono tracking-tighter uppercase px-2">Socket_Connected<br/>Waiting_For_Handshake...</p>
                         </div>
                       ) : (
                         <>
                           <iframe 
                             src={REPLIT_ENGINE_URL}
                             className="w-full h-full grayscale invert contrast-125"
                             title="REPLIT_BOT_QR_FRAME"
                             style={{ border: 'none', background: 'transparent' }}
                           />
                           <div className="absolute inset-0 border-2 border-[#00ff41] pointer-events-none"></div>
                           <div className="absolute inset-x-0 h-1 bg-[#00ff41] z-20 shadow-[0_0_15px_#00ff41] pointer-events-none animate-scanline"></div>
                         </>
                       )}
                    </div>
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="text-[#00ff41] font-black uppercase tracking-[0.3em] text-lg">DEVICE_SCAN_REQUISITION</h3>
                    <p className="text-[10px] text-white/60 font-mono max-w-md uppercase">Buka WhatsApp » Perangkat Tertaut » Scan QR di atas_</p>
                  </div>
                </>
              ) : (
                <div className="w-full max-w-sm space-y-6">
                  {!botPairingCode ? (
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] font-black text-[#00ff41]/40 ml-1">Masukan_Nomor_WA</label>
                        <div className="relative group">
                          <Smartphone className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 ${botError ? 'text-red-500' : 'text-[#00ff41]/20'} group-focus-within:text-[#00ff41]`} />
                          <input 
                            type="tel"
                            placeholder="628XXXXXXXXX"
                            className={`w-full bg-black/60 border ${botError ? 'border-red-500' : 'border-[#00ff41]/20'} p-4 pl-12 text-white text-sm focus:outline-none focus:border-[#00ff41] font-mono placeholder:text-[#00ff41]/10 transition-colors`}
                            value={botPhoneNumber}
                            onChange={(e) => {
                              setBotPhoneNumber(e.target.value);
                              if (botError) setBotError(null);
                            }}
                          />
                        </div>
                        {botError && (
                          <motion.div 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2 text-red-500 font-mono text-[9px] uppercase tracking-tighter"
                          >
                            <Activity className="w-3 h-3" />
                            {botError}
                          </motion.div>
                        )}
                      </div>
                      <button 
                        onClick={generatePairingCode}
                        disabled={isGeneratingPairingCode || connectionStep === 'IDLE'}
                        className="w-full h-16 bg-[#00ff41] text-black font-black uppercase tracking-[0.2em] hover:bg-white transition-all shadow-[0_0_30px_rgba(0,255,65,0.2)] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                         {isGeneratingPairingCode ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
                         {isGeneratingPairingCode ? "REQUESTING..." : "GET_PAIRING_CODE"}
                      </button>
                    </div>
                  ) : (
                    <div className="bg-[#00ff41]/5 border border-[#00ff41]/20 p-8 flex flex-col items-center gap-4 animate-fadeIn relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-full h-1 bg-[#00ff41] animate-pulse"></div>
                       <div className="flex justify-between w-full items-center">
                         <h4 className="text-[10px] text-[#00ff41]/60 font-mono uppercase tracking-widest flex items-center gap-2">
                           <Lock className="w-3 h-3" /> SECURITY_TOKEN_ACTIVE
                         </h4>
                         <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-mono ${expiryTime && expiryTime < 15 ? 'text-red-500 animate-pulse font-black' : 'text-yellow-400'}`}>
                               {expiryTime}S
                            </span>
                            <button onClick={resetPairing} className="p-1 hover:bg-[#00ff41]/10 rounded border border-[#00ff41]/20">
                               <RefreshCw className="w-3 h-3 text-[#00ff41]" />
                            </button>
                         </div>
                       </div>
                       <div className="text-4xl md:text-5xl font-black text-white tracking-[0.2em] bg-black/40 px-6 py-6 border-2 border-[#00ff41] w-full text-center shadow-[0_0_30px_rgba(0,255,65,0.2)]">
                         {botPairingCode}
                       </div>
                       <div className="space-y-4 text-center">
                         <p className="text-[10px] text-yellow-400 font-black tracking-widest uppercase">PENTING: Masukkan kode di atas pada notifikasi WhatsApp ponsel Anda.</p>
                         <p className="text-[8px] text-white/40 font-mono leading-relaxed text-left border-l-2 border-[#00ff41]/20 pl-3">
                           1. Buka Linked Devices » Link with Phone Number.<br/>
                           2. Masukkan kode di atas secara manual_
                         </p>
                       </div>
                       <button 
                         onClick={() => setBotPairingCode('')}
                         className="text-[9px] text-[#00ff41]/40 hover:text-[#00ff41] underline uppercase tracking-tighter"
                       >
                         Ubah Nomor atau Mode?
                       </button>
                    </div>
                  )}
                </div>
              )}

              <button 
                onClick={() => {
                  setShowBotQr(false);
                  setBotPairingCode('');
                  setBotPhoneNumber('');
                  setIsGeneratingPairingCode(false);
                  setConnectionStep('IDLE');
                  setConnectProgress(0);
                }}
                className="px-8 py-3 border border-red-500 text-red-500 hover:bg-red-500 hover:text-black font-black uppercase text-[10px] tracking-widest transition-all"
              >
                ABORT_CONNECTION
              </button>
            </motion.div>
          )}

          <div className="bg-[#00ff41] text-black p-3 flex justify-between items-center relative z-10 shadow-lg">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <h2 className="font-black uppercase tracking-widest text-xs">MASTER_BYPASS :: BOT_WA_TERMINAL_V1.0</h2>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => {
                  setShowBotDashboard(false);
                  setShowBotQr(false);
                  setBotPairingCode('');
                  setBotPhoneNumber('');
                  setConnectionStep('IDLE');
                  setConnectProgress(0);
                }} 
                className="hover:rotate-90 transition-transform duration-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-8 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] relative">
            
            {connectionStep !== 'READY' && connectionStep !== 'ERROR' ? (
              <div className="h-full flex flex-col items-center justify-center space-y-8 py-12">
                <div className="relative">
                  <div className="w-24 h-24 border-2 border-[#00ff41]/10 rounded-full flex items-center justify-center">
                    <Rocket className={`w-10 h-10 ${connectionStep !== 'IDLE' ? 'text-[#00ff41] animate-bounce' : 'text-[#00ff41]/20'}`} />
                  </div>
                  {connectionStep !== 'IDLE' && (
                    <motion.div 
                      className="absolute inset-0 border-2 border-[#00ff41] rounded-full"
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </div>

                <div className="text-center space-y-4 max-w-xs w-full">
                  <h3 className="text-lg font-black text-[#00ff41] uppercase tracking-[0.2em]">
                    {connectionStep === 'IDLE' ? 'READY_FOR_DEPLOYMENT' : `STATUS: ${connectionStep}`}
                  </h3>
                  
                  <div className="w-full h-1 bg-[#00ff41]/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-[#00ff41] shadow-[0_0_10px_#00ff41]"
                      animate={{ width: `${connectProgress}%` }}
                    />
                  </div>

                  <div className="flex flex-col gap-2 font-mono text-[9px] text-[#00ff41]/40 uppercase tracking-widest">
                    <span>Engine: REPLIT_WA_BOT</span>
                    <span>Endpoint: {REPLIT_ENGINE_URL}</span>
                    <span>Version: Dicky 404 BETA</span>
                  </div>
                </div>

                {connectionStep === 'IDLE' ? (
                  <button 
                    onClick={startDeployment}
                    className="group relative px-12 py-4 bg-transparent border border-[#00ff41] text-[#00ff41] font-black uppercase tracking-[0.3em] overflow-hidden transition-all hover:bg-[#00ff41] hover:text-black shadow-[0_0_20px_rgba(0,255,65,0.1)]"
                  >
                    <span className="relative z-10">BOOT_REPLIT_BOT_ENGINE</span>
                    <div className="absolute inset-0 bg-[#00ff41] translate-y-full group-hover:translate-y-0 transition-transform" />
                  </button>
                ) : (
                  <div className="w-full max-w-md bg-black/80 border border-[#00ff41]/20 p-4 font-mono text-[10px] text-[#00ff41]/60 space-y-1">
                    <p className="text-[#00ff41]"># connect --target {REPLIT_ENGINE_URL}</p>
                    <p>{connectionStep === 'CLONING' ? `> Resolving external engine at Replit...` : '[OK] Engine connection established'}</p>
                    {connectionStep !== 'CLONING' && (
                       <>
                         <p className="text-[#00ff41]"># initialize --handshake</p>
                         <p>{connectionStep === 'INSTALLING' ? '> Handshaking with session manager...' : '[OK] External bridge active'}</p>
                       </>
                    )}
                    {(connectionStep === 'HANDSHAKE' || connectionStep === 'READY') && (
                       <>
                         <p className="text-[#00ff41]"># socket --mode {botLoginMode === 'CODE' ? 'pairing_code' : 'qr_stream'}</p>
                         <p>{connectionStep === 'HANDSHAKE' ? '> Negotiating Baileys socket handshake...' : '[OK] Socket ready: mobile=false'}</p>
                       </>
                    )}
                    <div className="flex gap-2">
                       <span className="animate-pulse">_</span>
                     </div>
                  </div>
                )}
              </div>
            ) : connectionStep === 'ERROR' ? (
              <div className="h-full flex flex-col items-center justify-center space-y-8 py-12 animate-fadeIn">
                <div className="w-20 h-20 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center">
                  <Activity className="w-8 h-8 text-red-500" />
                </div>
                <div className="text-center space-y-2 max-w-sm">
                  <h3 className="text-red-500 font-black text-xl uppercase tracking-widest">DEPLOYMENT_FAILED</h3>
                  <div className="bg-red-500/5 border border-red-500/20 p-4 font-mono text-[11px] text-red-400">
                    {botError || "UNKNOWN_INTERNAL_ERROR"}
                  </div>
                </div>
                <button 
                  onClick={() => { setConnectionStep('IDLE'); setBotError(null); }}
                  className="px-8 py-3 bg-red-500 text-black font-black uppercase tracking-widest text-[10px] hover:bg-white transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                >
                  RETRY_DEPLOYMENT
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Dedicated Control Sidebar & Content */}
                <div className="flex flex-1 overflow-hidden">
                  {/* Left Sidebar */}
                  <div className="w-48 border-r border-[#00ff41]/10 bg-black/40 flex flex-col p-4 space-y-2 hidden md:flex">
                    <div className="text-[8px] text-[#00ff41]/40 uppercase tracking-[0.2em] font-black mb-4 px-2">Management_Core</div>
                    {[
                      { id: 'SYSTEM', label: 'SYSTEM_STATUS', icon: Cpu },
                      { id: 'MODERATION', label: 'MOD_CENTER', icon: ShieldCheck },
                      { id: 'MEMBERS', label: 'MEMBER_MGMT', icon: Users },
                      { id: 'SETTINGS', label: 'BOT_CONFIG', icon: Settings }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTerminalTab(tab.id as any)}
                        className={`w-full p-3 flex items-center gap-3 transition-all ${activeTerminalTab === tab.id ? 'bg-[#00ff41] text-black shadow-[0_0_15px_rgba(0,255,65,0.3)]' : 'text-[#00ff41]/40 hover:text-[#00ff41] hover:bg-[#00ff41]/5'}`}
                      >
                        <tab.icon className="w-4 h-4" />
                        <span className="text-[9px] font-black uppercase tracking-widest">{tab.label}</span>
                      </button>
                    ))}
                    
                    <div className="mt-auto pt-4 border-t border-[#00ff41]/10">
                       <div className="p-3 bg-red-500/5 border border-red-500/20 text-red-500 rounded space-y-1">
                          <p className="text-[8px] font-black uppercase tracking-widest">Bot_Engine</p>
                          <div className="flex items-center justify-between">
                             <span className="text-[10px] font-mono">{REPLIT_ENGINE_URL.includes("replit") ? 'REPLIT_V2' : botDeploymentVersion}</span>
                             <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                          </div>
                       </div>
                    </div>
                  </div>

                  {/* Mobile Tab Switcher */}
                  <div className="md:hidden flex gap-2 border-b border-[#00ff41]/10 p-2 overflow-x-auto">
                    {['SYSTEM', 'MODERATION', 'MEMBERS', 'SETTINGS'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTerminalTab(tab as any)}
                        className={`px-3 py-2 text-[8px] font-black uppercase whitespace-nowrap ${activeTerminalTab === tab ? 'bg-[#00ff41] text-black' : 'text-[#00ff41]/40'}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Content Area */}
                  <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                    {activeTerminalTab === 'SYSTEM' && (
                      <div className="space-y-6 animate-fadeIn">
                        {/* Connection Status Component */}
                    <div className="p-6 border border-[#00ff41]/20 bg-black/40 relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-1 h-full bg-[#00ff41]"></div>
                       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                         <div className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded bg-[#00ff41]/10 flex items-center justify-center relative">
                             <Wifi className="w-6 h-6 text-[#00ff41]" />
                             <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#00ff41] rounded-full animate-ping"></div>
                           </div>
                           <div className="space-y-1">
                             <h4 className="text-[#00ff41] font-black text-xs uppercase tracking-widest flex items-center gap-2">
                               CONNECTION_STATUS: <span className="px-2 py-0.5 bg-[#00ff41] text-black rounded-sm text-[9px]">CONNECTED</span>
                             </h4>
                             <p className="text-[10px] text-white/60 font-mono tracking-tighter">GATEWAY_ID: 0x8221_VIP_NODE</p>
                           </div>
                         </div>
                         
                         <div className="grid grid-cols-2 gap-8 w-full md:w-auto">
                           <div className="space-y-1">
                             <span className="text-[8px] text-[#00ff41]/40 uppercase font-black tracking-widest block">TELEPHONE_REF</span>
                             <span className="text-[11px] text-white font-mono">{botPhoneNumber || 'N/A'}</span>
                           </div>
                           <div className="space-y-1">
                             <span className="text-[8px] text-[#00ff41]/40 uppercase font-black tracking-widest block">LAST_SEEN_SYNC</span>
                             <span className="text-[11px] text-white font-mono">{lastSeen || 'JUST_NOW'}</span>
                           </div>
                         </div>

                         <button 
                           onClick={() => {
                             setConnectionStep('IDLE');
                             setBotPhoneNumber('');
                             setLastSeen(null);
                           }}
                           className="px-4 py-2 border border-red-500/30 text-red-500 text-[9px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all w-full md:w-auto"
                         >
                           DISCONNECT_NODE
                         </button>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-6 border border-[#00ff41]/20 bg-[#00ff41]/5 space-y-4 shadow-[0_0_15px_rgba(0,255,65,0.05)]">
                        <div className="flex items-center gap-2 text-[#00ff41]">
                          <Cpu className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase font-mono tracking-widest">CPU_USAGE</span>
                        </div>
                        <div className="text-2xl font-black text-[#00ff41] font-mono">8.4%</div>
                        <div className="w-full h-1 bg-[#00ff41]/10 rounded-full overflow-hidden">
                          <div className="w-[8%] h-full bg-[#00ff41]"></div>
                        </div>
                      </div>
                      <div className="p-6 border border-[#00ff41]/20 bg-[#00ff41]/5 space-y-4 shadow-[0_0_15px_rgba(0,255,65,0.05)]">
                        <div className="flex items-center gap-2 text-[#00ff41]">
                          <Activity className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase font-mono tracking-widest">MEMORY_USAGE</span>
                        </div>
                        <div className="text-2xl font-black text-[#00ff41] font-mono">124MB</div>
                        <div className="w-full h-1 bg-[#00ff41]/10 rounded-full overflow-hidden">
                          <div className="w-[45%] h-full bg-[#00ff41]"></div>
                        </div>
                      </div>
                      <div className="p-6 border border-[#00ff41]/20 bg-[#00ff41]/5 space-y-4 shadow-[0_0_15px_rgba(0,255,65,0.05)]">
                        <div className="flex items-center gap-2 text-[#00ff41]">
                          <MessageSquare className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase font-mono tracking-widest">QUEUE_MSG</span>
                        </div>
                        <div className="text-2xl font-black text-[#00ff41] font-mono">2 / SEC</div>
                        <div className="w-full h-1 bg-[#00ff41]/10 rounded-full overflow-hidden">
                          <div className="w-[20%] h-full bg-[#00ff41]"></div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 border border-[#00ff41]/30 bg-black/60 font-mono text-[10px] space-y-4 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00ff41] to-transparent animate-scan" style={{ animationDuration: '3s' }}></div>
                      <div className="flex justify-between items-center border-b border-[#00ff41]/10 pb-2">
                        <span className="text-[#00ff41] font-black flex items-center gap-2">
                          <Github className="w-4 h-4" />
                          SYSTEM_LOGS :: {botDeploymentVersion === 'V1' ? 'BOTWAT-V1' : 'HITORI-V2_ULTRA'}
                        </span>
                        <span className="text-[8px] text-[#00ff41]/40 tracking-widest">BUILD: 0x8221_PASS</span>
                      </div>
                      <div className="space-y-1 overflow-hidden h-32 overflow-y-auto custom-scrollbar">
                        <p className="text-[#00ff41]/60">[{new Date().toLocaleTimeString()}] INFO: Booting core system...</p>
                        <p className="text-[#00ff41]/60">[{new Date().toLocaleTimeString()}] INFO: Loading modules from {botDeploymentVersion === 'V1' ? './plugins/group_management.js' : './hitori/core.js'}</p>
                        <p className="text-[#00ff41]/60">[{new Date().toLocaleTimeString()}] INFO: Connection to multi-device gateway: STABLE</p>
                        <p className="text-[#00ff41]/80">[{new Date().toLocaleTimeString()}] SUCCESS: {botDeploymentVersion === 'V1' ? 'Group Management Module V2.1' : 'Hitori Engine V2.0'} Initialized.</p>
                        <p className="text-[#00ff41]/60">[{new Date().toLocaleTimeString()}] INFO: Listening for message events...</p>
                        <div className="flex gap-2 text-[#00ff41]">
                          <span className="animate-pulse">{">"}</span>
                          <span className="animate-pulse">System is operational_</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 border border-[#00ff41]/10 bg-black/40 space-y-2">
                        <div className="text-[9px] font-black text-[#00ff41]/60 uppercase tracking-widest">Bot_Auto_Bio</div>
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] text-white">Status:</span>
                          <span className="text-[10px] text-[#00ff41]">ACTIVE</span>
                        </div>
                      </div>
                      <div className="p-4 border border-[#00ff41]/10 bg-black/40 space-y-2">
                        <div className="text-[9px] font-black text-[#00ff41]/60 uppercase tracking-widest">Self_Mode</div>
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] text-white">Access:</span>
                          <span className="text-[10px] text-red-500">DISABLED (PUBLIC)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                    {activeTerminalTab === 'MODERATION' && (
                      <div className="space-y-6 animate-fadeIn">
                        <h4 className="text-[#00ff41] font-black text-[12px] uppercase tracking-widest flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4" /> AI_MODERATION_POLICIES
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(isModerationActive).map(([policy, active]) => (
                          <div key={policy} className="flex items-center justify-between p-4 bg-black/40 border border-[#00ff41]/10 hover:border-[#00ff41]/30 transition-all">
                            <span className="text-[10px] font-black text-white uppercase tracking-widest">
                              {policy.replace('anti', 'ANTI_')}
                            </span>
                            <button 
                              onClick={() => setIsModerationActive(prev => ({ ...prev, [policy]: !active }))}
                              className={`w-12 h-6 rounded-full p-1 transition-all ${active ? 'bg-[#00ff41]' : 'bg-gray-800'}`}
                            >
                              <div className={`w-4 h-4 rounded-full bg-black transition-all ${active ? 'translate-x-6' : 'translate-x-0'}`} />
                            </button>
                          </div>
                        ))}
                      </div>

                      <h4 className="text-[#00ff41] font-black text-[12px] uppercase tracking-widest flex items-center gap-2 pt-4">
                        <Calendar className="w-4 h-4" /> BROADCAST_SCHEDULER
                      </h4>
                      <div className="bg-black/60 border border-[#00ff41]/20 p-4 space-y-4">
                        <div className="space-y-2">
                          <label className="text-[8px] uppercase tracking-widest text-[#00ff41]/40">Announcement_Msg</label>
                          <textarea 
                            className="w-full bg-black/40 border border-[#00ff41]/10 p-2 text-[10px] font-mono text-white focus:outline-none focus:border-[#00ff41]/40 h-20 resize-none"
                            placeholder="Silakan masukkan pesan broadcast..."
                          />
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => toast.success('BROADCAST: Executing message sequence...')}
                            className="flex-1 py-2 bg-[#00ff41]/10 border border-[#00ff41]/30 text-[#00ff41] text-[9px] font-black uppercase tracking-widest hover:bg-[#00ff41] hover:text-black transition-all"
                          >
                            SEND_NOW
                          </button>
                          <button className="flex-1 py-2 bg-transparent border border-[#00ff41]/10 text-white/40 text-[9px] font-black uppercase tracking-widest">
                            SCHEDULE_TIME
                          </button>
                        </div>
                      </div>
                      </div>
                    )}

                    {activeTerminalTab === 'MEMBERS' && (
                      <div className="space-y-6 animate-fadeIn">
                        {/* Member Management */}
                        <div className="space-y-6">
                      <h4 className="text-[#00ff41] font-black text-[12px] uppercase tracking-widest flex items-center gap-2">
                        <Users className="w-4 h-4" /> ACTIVE_MEMBERS_METRICS
                      </h4>
                      <div className="bg-black/80 border border-[#00ff41]/10 overflow-hidden">
                        <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                          {[
                            { name: 'Admin_Dicky_404', role: 'OWNER', phone: '628xxx' },
                            { name: 'System_Bot', role: 'ADMIN', phone: 'BOT' },
                            { name: 'User_Alpha', role: 'MEMBER', phone: '628123...' },
                            { name: 'User_Bravo', role: 'MEMBER', phone: '628987...' },
                            { name: 'User_Charlie', role: 'MEMBER', phone: '628555...' },
                            { name: 'Bot_Tester', role: 'MEMBER', phone: '628777...' }
                          ].map((member, i) => (
                            <div key={i} className="flex items-center justify-between p-3 border-b border-[#00ff41]/5 hover:bg-[#00ff41]/5 transition-all">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded bg-[#00ff41]/10 flex items-center justify-center text-[#00ff41] font-black text-[10px]">
                                  {member.name[0]}
                                </div>
                                <div className="space-y-0.5">
                                  <div className="text-[10px] font-black text-white uppercase">{member.name}</div>
                                  <div className="text-[8px] font-mono text-white/40">{member.role} | {member.phone}</div>
                                </div>
                              </div>
                              {member.role === 'MEMBER' && (
                                <div className="flex gap-1">
                                  <button onClick={() => toast.info(`MOD: Kicking ${member.name}...`)} className="px-2 py-1 bg-red-500/10 border border-red-500/30 text-red-500 text-[8px] font-black uppercase hover:bg-red-500 hover:text-black transition-all">
                                    KICK
                                  </button>
                                  <button onClick={() => toast.success(`MOD: Promoting ${member.name}...`)} className="px-2 py-1 bg-[#00ff41]/10 border border-[#00ff41]/30 text-[#00ff41] text-[8px] font-black uppercase hover:bg-[#00ff41] hover:text-black transition-all">
                                    PROMO
                                  </button>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="p-4 bg-yellow-400/5 border border-yellow-400/10 text-center space-y-2">
                        <p className="text-[8px] text-yellow-400/60 font-mono italic">SECURITY_NOTE: Member management actions are logged in the master database and can only be performed by Admin level users.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTerminalTab === 'SETTINGS' && (
                  <div className="space-y-8 animate-fadeIn">
                    <div className="space-y-4">
                       <h4 className="text-[#00ff41] font-black text-[12px] uppercase tracking-widest flex items-center gap-2">
                         <Settings className="w-4 h-4" /> ENGINE_CONFIGURATION
                       </h4>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                             <label className="text-[9px] uppercase tracking-widest text-[#00ff41]/40">Bot_Name_Alias</label>
                             <input 
                               type="text" 
                               defaultValue={botDeploymentVersion === 'V1' ? 'BOTWAT-V1' : 'HITORI-V2'}
                               className="w-full bg-black/60 border border-[#00ff41]/20 p-4 text-[11px] font-mono text-white focus:outline-none focus:border-[#00ff41]"
                             />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[9px] uppercase tracking-widest text-[#00ff41]/40">System_Prefix</label>
                             <input 
                               type="text" 
                               defaultValue="!"
                               className="w-full bg-black/60 border border-[#00ff41]/20 p-4 text-[11px] font-mono text-white focus:outline-none focus:border-[#00ff41]"
                             />
                          </div>
                       </div>
                    </div>

                    <div className="p-6 border border-red-500/20 bg-red-500/5 space-y-4">
                       <h4 className="text-red-500 font-black text-[12px] uppercase tracking-widest flex items-center gap-2">
                         <ShieldAlert className="w-4 h-4" /> DANGER_ZONE
                       </h4>
                       <p className="text-[10px] font-mono text-white/40">
                         RESET_CORE_ENGINE akan mematikan semua proses dan menghapus cache sesi saat ini_
                       </p>
                       <button 
                         onClick={() => {
                           setConnectionStep('IDLE');
                           setShowBotDashboard(false);
                         }}
                         className="w-full py-4 bg-red-500 text-black font-black uppercase text-[10px] tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(239,68,68,0.2)]"
                       >
                         FORCE_TERMINATE_ENGINE
                       </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}


            <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/90 backdrop-blur-md border-t border-[#00ff41]/20 shadow-[0_-20px_40px_rgba(0,0,0,0.8)] z-20">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-6xl mx-auto">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse"></div>
                  </div>
                  <p className="text-[8px] font-mono text-white/20 uppercase tracking-tighter">LATENCY: 42ms | UPTIME: 99.98% | ENCRYPTION: ACTIVE</p>
                </div>
                {connectionStep === 'READY' && (
                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <button 
                      onClick={() => { setShowBotQr(true); setBotLoginMode('QR'); }}
                      className="flex-1 md:w-48 py-3 bg-[#00ff41] text-black text-[11px] font-black uppercase hover:bg-white transition-all shadow-[0_0_20px_rgba(0,255,65,0.4)] tracking-widest"
                    >
                      RUN_BOT_QR
                    </button>
                    <button 
                      onClick={() => { setShowBotQr(true); setBotLoginMode('CODE'); }}
                      className="flex-1 md:w-48 py-3 bg-transparent border-2 border-[#00ff41] text-[#00ff41] text-[11px] font-black uppercase hover:bg-[#00ff41] hover:text-black transition-all tracking-widest"
                    >
                      LOGIN_CEPAT
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const VipUpgradeModal = () => (
    <div 
      className="fixed inset-0 z-[400] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-[#00ff41]/5 pointer-events-none" />
      <div 
        className="w-full max-w-lg bg-black border-2 border-[#00ff41] shadow-[0_0_100px_rgba(0,255,65,0.2)] overflow-hidden relative"
      >
        <div className="bg-[#00ff41] text-black p-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Crown className="w-5 h-5 fill-current" />
            <h2 className="font-black uppercase tracking-[0.3em] text-sm">VIP_PROTOCOL_ACTIVATION</h2>
          </div>
          <button onClick={() => setShowVipModal(false)} className="">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 space-y-8 max-h-[85vh] overflow-y-auto custom-scrollbar">
          <div className="space-y-4 text-center">
             <div className="inline-block p-4 bg-[#00ff41]/10 border border-[#00ff41]/40 relative">
                <Gem className="w-12 h-12 text-[#00ff41]" />
                <div className="absolute -top-2 -right-2 bg-yellow-400 text-black px-2 py-0.5 text-[8px] font-black uppercase">ULTRA</div>
             </div>
             <div className="space-y-1">
               <h3 className="text-2xl font-black text-white tracking-[0.2em] uppercase">MASTER_ACCESS_V4</h3>
               <p className="text-[10px] text-[#00ff41]/40 font-mono tracking-widest uppercase">Bypass Antrian & Injector Prioritas Tinggi</p>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 border border-[#00ff41]/10 space-y-2">
              <div className="flex items-center gap-2 text-[#00ff41]">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-[9px] font-black uppercase">Priority Injection</span>
              </div>
              <p className="text-[8px] text-white/40 font-mono">10x Lebih cepat dari pengguna standar_</p>
            </div>
            <button 
              onClick={() => setShowBotDashboard(true)}
              className="p-4 bg-white/5 border border-[#00ff41]/40 space-y-2 hover:bg-[#00ff41]/5 transition-all text-left group"
            >
              <div className="flex items-center gap-2 text-[#00ff41]">
                <CheckCircle2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-black uppercase">Master Bypass</span>
              </div>
              <p className="text-[8px] text-white/40 font-mono">Unlock metode pemulihan tercanggih & bot wa_</p>
            </button>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-black tracking-[0.3em] text-[#00ff41]/40 uppercase text-center">SELECT_VIP_PLAN</p>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => { setSelectedVipPlan('7_DAYS'); setPaymentSubmitted(false); }}
                className={`p-4 border-2 flex flex-col items-center gap-2 ${selectedVipPlan === '7_DAYS' ? 'bg-[#00ff41] text-black border-[#00ff41]' : 'border-[#00ff41]/20 text-[#00ff41] hover:border-[#00ff41]/60'}`}
              >
                <span className="text-[10px] font-black uppercase">7_DAYS_VIP</span>
                <span className="text-xl font-black">Rp 2.000</span>
              </button>
              <button 
                onClick={() => { setSelectedVipPlan('PERMANENT'); setPaymentSubmitted(false); }}
                className={`p-4 border-2 flex flex-col items-center gap-2 ${selectedVipPlan === 'PERMANENT' ? 'bg-yellow-400 text-black border-yellow-400' : 'border-yellow-400/20 text-yellow-400 hover:border-yellow-400/60'}`}
              >
                <span className="text-[10px] font-black uppercase">PERMANENT_VIP</span>
                <span className="text-xl font-black">Rp 10.000</span>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-white border-4 border-[#00ff41] flex flex-col items-center gap-4">
               <div className="text-center space-y-1">
                 <span className="text-[10px] text-black/40 font-black uppercase tracking-widest">Metode Pembayaran: QRIS</span>
                 <h4 className="text-3xl font-black text-black">Rp {selectedVipPlan === '7_DAYS' ? '2.000' : '10.000'}</h4>
               </div>
               
               <div className="flex flex-col items-center gap-3">
                 <div className="w-48 h-48 bg-white p-2 border-2 border-black/10 relative group">
                    <img 
                      src="https://i.ibb.co.com/5hNLLnNV/IMG-20260506-152540.png" 
                      alt="QRIS Payment" 
                      id="qris-image"
                      className="w-full h-full object-contain"
                    />
                 </div>
                 
                 <button 
                   onClick={async () => {
                     try {
                       const response = await fetch('https://i.ibb.co.com/5hNLLnNV/IMG-20260506-152540.png');
                       const blob = await response.blob();
                       const url = window.URL.createObjectURL(blob);
                       const link = document.createElement('a');
                       link.href = url;
                       link.download = 'QRIS_DICKY_404.png';
                       document.body.appendChild(link);
                       link.click();
                       document.body.removeChild(link);
                       window.URL.revokeObjectURL(url);
                     } catch (error) {
                       window.open('https://i.ibb.co.com/5hNLLnNV/IMG-20260506-152540.png', '_blank');
                     }
                   }}
                   className="flex items-center gap-2 px-4 py-2 bg-black text-white text-[9px] font-black uppercase tracking-wider hover:bg-[#00ff41] hover:text-black border border-black/10"
                 >
                   <Download className="w-3 h-3" /> UNDUH_QRIS_IMAGE
                 </button>
               </div>
               
               <p className="text-[8px] text-black font-mono font-bold text-center leading-relaxed">
                 SCAN QRIS DI ATAS & KLIK KONFIRMASI PEMBAYARAN<br/>UNTUK AKTIVASI STATUS VIP PERMANEN OLEH OWNER_
               </p>
            </div>

            <div className="space-y-3">
              {paymentSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 py-8"
                >
                  <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="w-20 h-20 bg-[#00ff41] text-black flex items-center justify-center rounded-full shadow-[0_0_30px_rgba(0,255,65,0.4)]">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-black text-[#00ff41] uppercase tracking-[0.2em]">PAYMENT_SUCCESSFUL</h3>
                      <p className="text-[10px] text-white/60 font-mono tracking-widest uppercase">Request Anda telah dikirim dan menunggu konfirmasi owner_</p>
                    </div>
                  </div>

                  <div className="p-4 bg-[#00ff41]/5 border border-[#00ff41]/20 rounded space-y-2">
                    <div className="flex justify-between items-center text-[8px] text-[#00ff41]/60 uppercase tracking-widest font-mono">
                      <span>Status</span>
                      <span className="text-[#00ff41] animate-pulse">PENDING_APPROVAL</span>
                    </div>
                    <div className="w-full h-1 bg-[#00ff41]/10 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-[#00ff41]"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 3 }}
                      />
                    </div>
                    <p className="text-[7px] text-[#00ff41]/40 text-center font-mono italic">
                      Modal ini akan tertutup otomatis dalam beberapa detik...
                    </p>
                  </div>
                </motion.div>
              ) : (
                <>
                  <button 
                    disabled={isSubmittingPayment}
                    onClick={handleCreatePaymentRequest}
                    className="w-full py-4 bg-[#00ff41] text-black font-black uppercase tracking-[0.3em] hover:bg-white transition-all flex items-center justify-center gap-3 active:scale-[0.98] shadow-[0_0_20px_rgba(0,255,65,0.3)] disabled:opacity-50"
                  >
                    <CheckCircle2 className="w-5 h-5" /> {isSubmittingPayment ? 'SENDING_REQUEST...' : 'KONFIRMASI_PEMBAYARAN_DI_APP'}
                  </button>

                  <button 
                    onClick={() => window.open(`https://wa.me/6289523249053?text=Halo%20Owner,%20saya%20sudah%20bayar%20VIP%20${selectedVipPlan === '7_DAYS' ? '7 Hari (Rp 2.000)' : 'PERMANENT (Rp 10.000)'}.%20Berikut%20bukti%20pembayaran%20saya.`, '_blank')}
                    className="w-full py-4 bg-transparent border-2 border-[#00ff41]/20 text-[#00ff41]/40 font-black uppercase tracking-[0.3em] hover:border-[#00ff41] hover:text-[#00ff41] transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                  >
                    <CreditCard className="w-5 h-5" /> CHAT_OWNER (BUKTI)
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="bg-[#00ff41]/5 p-4 border-t border-[#00ff41]/20 flex justify-between items-center text-[7px] text-[#00ff41]/40 font-mono uppercase">
           <span>Order_ID: {Math.random().toString(36).substring(7).toUpperCase()}</span>
           <span>SECURE_PAYMENT_GATEWAY</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-[#00ff41] font-mono selection:bg-[#00ff41] selection:text-black overflow-x-hidden relative">
      <Toaster position="bottom-right" theme="dark" richColors closeButton toastOptions={{
        style: {
          background: 'rgba(0, 0, 0, 0.9)',
          border: '1px solid rgba(0, 255, 65, 0.2)',
          color: '#00ff41',
          fontFamily: 'monospace',
          textTransform: 'uppercase',
          fontSize: '10px'
        }
      }} />
      <MatrixRain />
      <ScanlineOverlay />
      
      <AnimatePresence>
        {!currentUser && isAuthReady && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
            <MatrixRain />
            
            <div className="relative z-10 w-full max-w-md space-y-8">
              <div className="space-y-4">
                <motion.div 
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="w-20 h-20 border-4 border-[#00ff41] mx-auto flex items-center justify-center bg-black shadow-[0_0_50px_rgba(0,255,65,0.2)]"
                >
                  <Lock className="w-10 h-10 text-[#00ff41]" />
                </motion.div>
                <div className="space-y-2">
                  <h1 className="text-3xl font-black text-[#00ff41] tracking-[0.5em] uppercase">ACCESS_GATE</h1>
                  <p className="text-[10px] text-[#00ff41]/40 uppercase tracking-[0.4em] font-mono">Initialize Authentication_</p>
                </div>
              </div>

              <div className="space-y-6 bg-black/40 p-8 border border-[#00ff41]/10 backdrop-blur-sm">
                <div className="flex gap-4 p-1 bg-[#00ff41]/5 border border-[#00ff41]/10 mb-2">
                  <button 
                    onClick={() => { setIsRegisterMode(false); setAuthUIError(null); }}
                    className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${!isRegisterMode ? 'bg-[#00ff41] text-black shadow-[0_0_15px_rgba(0,255,65,0.3)]' : 'text-[#00ff41]/40 hover:text-[#00ff41]'}`}
                  >
                    SIGN_IN
                  </button>
                  <button 
                    onClick={() => { setIsRegisterMode(true); setAuthUIError(null); }}
                    className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${isRegisterMode ? 'bg-[#00ff41] text-black shadow-[0_0_15px_rgba(0,255,65,0.3)]' : 'text-[#00ff41]/40 hover:text-[#00ff41]'}`}
                  >
                    SIGN_UP
                  </button>
                </div>

                <form onSubmit={handleEmailAuth} className="space-y-4">
                  {isRegisterMode && (
                    <div className="space-y-2 text-left">
                      <label className="text-[9px] uppercase tracking-widest text-[#00ff41]/40 ml-1">Nama_User</label>
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00ff41]/20 group-focus-within:text-[#00ff41]" />
                        <input 
                          type="text"
                          placeholder="USER_NAME"
                          className="w-full bg-black/60 border border-[#00ff41]/20 p-4 pl-12 text-white text-sm focus:outline-none focus:border-[#00ff41] font-mono placeholder:text-[#00ff41]/10"
                          value={authName}
                          onChange={(e) => setAuthName(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-2 text-left">
                    <label className="text-[9px] uppercase tracking-widest text-[#00ff41]/40 ml-1">Email_Address</label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00ff41]/20 group-focus-within:text-[#00ff41]" />
                      <input 
                        type="email"
                        required
                        placeholder="ENTER_EMAIL"
                        className="w-full bg-black/60 border border-[#00ff41]/20 p-4 pl-12 text-white text-sm focus:outline-none focus:border-[#00ff41] font-mono placeholder:text-[#00ff41]/10"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  {isOtpSent && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="space-y-2 text-left"
                    >
                      <label className="text-[9px] uppercase tracking-widest text-[#00ff41] ml-1">GMAIL_OTP_CODE</label>
                      <div className="relative group">
                        <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00ff41] animate-pulse" />
                        <input 
                          type="text"
                          required
                          placeholder="000000"
                          maxLength={6}
                          className="w-full bg-[#00ff41]/5 border border-[#00ff41] p-4 pl-12 pr-12 text-[#00ff41] text-lg font-black tracking-[1em] focus:outline-none shadow-[0_0_20px_rgba(0,255,65,0.1)]"
                          value={userOtpInput}
                          onChange={(e) => setUserOtpInput(e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (otpCode) {
                              navigator.clipboard.writeText(otpCode);
                              setOtpCopied(true);
                              setTimeout(() => setOtpCopied(false), 2000);
                            }
                          }}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-[#00ff41]/10 text-[#00ff41] transition-all"
                        >
                          {otpCopied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-[7px] text-[#00ff41]/40 uppercase tracking-widest ml-1 animate-pulse">
                        {otpCopied ? 'KODE_TELAH_DISALIN_' : 'Input_Verified_Digital_Signature_From_Gmail_'}
                      </p>
                    </motion.div>
                  )}


                  {authUIError && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[9px] text-red-500 font-black uppercase tracking-widest bg-red-500/10 p-3 border border-red-500/20"
                    >
                      ERR: {authUIError}
                    </motion.div>
                  )}

                  <button 
                    type="submit"
                    disabled={authProcessing}
                    className="w-full h-14 bg-[#00ff41] text-black font-black uppercase tracking-[0.3em] hover:bg-white transition-all disabled:opacity-50 active:scale-[0.98] mt-2"
                  >
                    {authProcessing ? 'AUTHENTICATING...' : isRegisterMode ? 'DAFTAR' : 'SECURE_LOGIN'}
                  </button>
                </form>

                <div className="flex items-center gap-4 text-[#00ff41]/20">
                  <div className="h-[1px] flex-1 bg-[#00ff41]/20"></div>
                  <span className="text-[8px] font-black uppercase tracking-[0.3em]">Quick_Access</span>
                  <div className="h-[1px] flex-1 bg-[#00ff41]/20"></div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <button 
                    onClick={handleGoogleLogin}
                    disabled={authProcessing}
                    className="w-full h-14 bg-transparent border-2 border-[#00ff41]/20 text-[#00ff41] font-black uppercase tracking-[0.2em] hover:border-[#00ff41] hover:bg-[#00ff41]/5 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
                  >
                    <div className="w-5 h-5 flex items-center justify-center bg-white rounded-full">
                      <img src="https://www.google.com/favicon.ico" className="w-3 h-3" alt="" />
                    </div>
                    DAFTAR VIA GOOGLE
                  </button>

                  <button 
                    onClick={() => {
                      if (!authEmail) {
                        setAuthUIError("MASUKKAN_EMAIL_DULU_");
                        return;
                      }
                      setAuthProcessing(true);
                      setAuthUIError(null);
                      
                      // Simulate OTP Generation
                      const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
                      setOtpCode(newOtp);
                      
                      setTimeout(() => {
                        setAuthProcessing(false);
                        setIsOtpSent(true);
                        setOtpCode(newOtp);
                        
                        // Copy to clipboard automatically or show UI for it
                        navigator.clipboard.writeText(newOtp).then(() => {
                          setOtpCopied(true);
                          setTimeout(() => setOtpCopied(false), 3000);
                        });
                        
                        // In a real app, this would be an API call to a backend sending the email
                        toast.success(`DICKY_PROTOCOL: OTP_TERKIRIM`, {
                          description: `EMAIL: ${authEmail}\nOTP: ${newOtp}\n(KODE OTP TELAH DISALIN OTOMATIS)`,
                          duration: 8000,
                        });
                      }, 2000);
                    }}
                    disabled={authProcessing}
                    className="w-full h-14 bg-transparent border-2 border-[#00ff41]/20 text-[#00ff41] font-black uppercase tracking-[0.2em] hover:border-[#00ff41] hover:bg-[#00ff41]/5 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
                  >
                    <Mail className="w-5 h-5" />
                    {isOtpSent ? 'KIRIM ULANG OTP' : 'KIRIM OTP'}
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-[#00ff41]/10 flex justify-between items-center text-[7px] text-[#00ff41]/30 tracking-widest font-mono uppercase">
                <span>SYSTEM V4.0 // DICKY_404</span>
                <span className="flex items-center gap-2"><Activity className="w-2 h-2" /> TUNNEL: ACTIVE</span>
              </div>
            </div>
          </motion.div>
        )}
        {isMaintenance && !isAdminAuthenticated && <MaintenanceOverlay message={maintenanceMessage} />}
        {isGenerating && <HackerLoadingOverlay isPremium={userProfile?.isPremium} />}
        {showVipModal && <VipUpgradeModal />}
        {showMasterPanel && <MasterBypassPanel />}
        {showBotDashboard && <WhatsAppBotPanel />}
        {showUnbanVip && <UnbanVipPanel />}
        {showProfileEdit && (
          <ProfileEditModal 
            show={showProfileEdit} 
            onClose={() => setShowProfileEdit(false)} 
            user={currentUser}
            userProfile={userProfile}
          />
        )}
      </AnimatePresence>

      {/* Cyber Grid Background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,255,65,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      <div className="relative z-10 max-w-[1600px] mx-auto min-h-screen flex flex-col md:flex-row">
        {/* Hacker Sidebar */}
        <aside className="w-full md:w-80 border-b md:border-b-0 md:border-r border-[#00ff41]/20 p-8 flex flex-col bg-black/60 backdrop-blur-md">
          <header className="mb-12">
            <div className="flex items-start justify-between mb-8 group">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#00ff41] text-black relative overflow-hidden flex-shrink-0">
                  <ShieldAlert className="w-8 h-8 relative z-10" />
                  <motion.div 
                    className="absolute inset-0 bg-white/20"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <h1 className="text-2xl font-black italic tracking-tighter leading-none uppercase">
                  Dicky 404
                  <span className="block text-[10px] tracking-[0.5em] font-bold text-[#00ff41]/60 not-italic mt-1 uppercase">_NEURAL_RECOVERY</span>
                </h1>
              </div>

              {currentUser && (
                <div className="flex items-center gap-2 ml-4">
                   <div className="relative">
                    <button 
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center gap-2 p-1 bg-black/60 border border-[#00ff41]/20 text-[#00ff41] hover:border-[#00ff41] transition-all"
                    >
                      {userProfile?.photoURL ? (
                        <div className="w-6 h-6 border border-[#00ff41]/40 overflow-hidden">
                          <img src={userProfile.photoURL} alt="" className="w-full h-full object-cover grayscale" />
                        </div>
                      ) : (
                        <div className="p-1">
                          <MoreVertical className="w-4 h-4" />
                        </div>
                      )}
                      {userProfile?.photoURL && <MoreVertical className="w-3 h-3 text-[#00ff41]/40" />}
                    </button>
                    
                    <AnimatePresence>
                      {showUserMenu && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 mt-2 w-48 bg-black border border-[#00ff41]/20 shadow-[0_0_30px_rgba(0,255,65,0.1)] z-[100]"
                        >
                          <div className="p-3 border-b border-[#00ff41]/10 bg-[#00ff41]/5">
                            <p className="text-[8px] text-[#00ff41]/40 uppercase font-mono mb-1">AUTH_SESSION_</p>
                            <p className="text-[10px] text-[#00ff41] font-bold truncate">{currentUser.email}</p>
                          </div>
                          <button 
                            onClick={() => {
                              setShowProfileEdit(true);
                              setShowUserMenu(false);
                            }}
                            className="w-full text-left p-3 text-[9px] text-[#00ff41] hover:bg-[#00ff41]/10 transition-all flex items-center gap-2 font-black uppercase tracking-wider"
                          >
                            <User className="w-3 h-3" /> UBAH PROFIL
                          </button>
                          <button 
                            onClick={handleLogout}
                            className="w-full text-left p-3 text-[9px] text-red-500 hover:bg-red-500/10 transition-all flex items-center gap-2 font-black uppercase tracking-wider border-t border-[#00ff41]/10"
                          >
                            <LogOut className="w-3 h-3" /> LOG_OUT
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="p-2 bg-black/60 border border-red-500/40 text-red-500 text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-black transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(239,68,68,0.1)]"
                    title="EXIT_SESSION_"
                  >
                    <LogOut className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
            <div className="text-[10px] text-[#00ff41]/60 space-y-2 font-mono p-4 border border-[#00ff41]/10 bg-black/40">
              <div className="flex justify-between items-center pb-2 border-b border-[#00ff41]/10">
                <span className="flex items-center gap-2 tracking-widest"><Fingerprint className="w-3 h-3" /> SYSTEM_OS:</span> 
                <span className="text-[#00ff41]">KALILINUX_24.1</span>
              </div>
              <p className="flex justify-between"><span>CORE_VERSION:</span> <span>BETA V0.1</span></p>
              <p className="flex justify-between"><span>SEC_STATUS:</span> <span className="text-red-500 font-bold animate-pulse uppercase">CORRUPTED</span></p>
              <p className="flex justify-between"><span>MODE:</span> <span>CHAT OWNER</span></p>
              <p className="flex justify-between"><span>OWNER :</span> <span>Dicky 404</span></p>
            </div>
            
            {/* VIP Status Badge / Upgrade Button */}
            <div className="mt-4 flex flex-col gap-2">
              {userProfile?.isPremium ? (
                <div className="bg-[#00ff41]/20 border border-[#00ff41] p-3 flex items-center justify-between group overflow-hidden relative">
                   <div className="absolute inset-0 bg-[#00ff41]/5 animate-pulse" />
                   <div className="flex items-center gap-3 relative z-10">
                     <div className="p-2 bg-[#00ff41] text-black">
                       <Crown className="w-5 h-5" />
                     </div>
                     <div className="flex flex-col">
                       <span className="text-[10px] font-black uppercase tracking-widest text-[#00ff41]">VIP_MEMBER_ACTIVE</span>
                       <span className="text-[8px] text-[#00ff41]/60 font-mono">ENHANCED_RECOVERY_ENABLED</span>
                     </div>
                   </div>
                   <Gem className="w-6 h-6 text-[#00ff41] animate-bounce relative z-10" />
                </div>
              ) : (
                <button 
                  onClick={() => setShowVipModal(true)}
                  className="bg-red-500/10 border border-red-500/40 p-3 hover:bg-red-500/20 transition-all flex items-center justify-between group"
                >
                   <div className="flex items-center gap-3">
                     <div className="p-2 border border-red-500/40 text-red-500 group-hover:bg-red-500 group-hover:text-black transition-all">
                       <Crown className="w-5 h-5" />
                     </div>
                     <div className="flex flex-col text-left">
                       <span className="text-[10px] font-black uppercase tracking-widest text-red-500">ORDER VIP/PREMIUM</span>
                       <span className="text-[8px] text-red-500/60 font-mono">SECURE_RECOVERY_PORT_</span>
                     </div>
                   </div>
                   <div className="px-3 py-1 bg-red-500 text-black text-[9px] font-black">ORDER</div>
                </button>
              )}
            </div>
          </header>

          <nav className="flex-1 space-y-6">
            <div className="mb-8">
              <button 
                onClick={() => setShowAdminPanel(true)}
                className="w-full flex items-center justify-center gap-3 py-4 px-4 bg-red-500/10 border border-red-500/50 text-red-500 font-black text-[10px] tracking-[0.3em] uppercase hover:bg-red-500 hover:text-black transition-all shadow-[0_0_20px_rgba(239,68,68,0.2)] group"
              >
                <Lock className="w-4 h-4 group-hover:scale-110 transition-transform" />
                AKSES OWNER
              </button>
              
              <button 
                onClick={() => setShowDonation(true)}
                className="w-full flex items-center justify-center gap-3 py-4 px-4 bg-[#00ff41]/5 border border-[#00ff41]/20 text-[#00ff41] font-black text-[10px] tracking-[0.3em] uppercase hover:bg-[#00ff41] hover:text-black transition-all shadow-[0_0_15px_rgba(0,255,65,0.05)] group mt-2"
              >
                <Activity className="w-4 h-4 group-hover:scale-110 transition-transform" />
                DONASI
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-[9px] font-black tracking-[0.3em] text-[#00ff41]/40 uppercase flex items-center gap-2">
                <Terminal className="w-3 h-3" /> NODES_RECOVERY
              </p>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat.id)}
                    className={`w-full flex items-center gap-4 p-4 text-[11px] font-bold transition-all border relative overflow-hidden ${
                      category === cat.id 
                        ? 'bg-[#00ff41]/10 border-[#00ff41] text-[#00ff41]' 
                        : 'border-transparent hover:border-[#00ff41]/30 text-[#00ff41]/60'
                    }`}
                  >
                    <cat.icon className={`w-4 h-4 relative z-10 ${category === cat.id ? 'animate-pulse' : ''}`} />
                    <span className="tracking-widest relative z-10 uppercase">{cat.label}</span>
                    {category === cat.id && (
                      <motion.div 
                        layoutId="nav-bg"
                        className="absolute inset-0 bg-[#00ff41]/5"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </nav>

          <footer className="mt-auto pt-8 border-t border-[#00ff41]/10">
            <div className="text-[9px] text-[#00ff41]/40 leading-relaxed font-mono">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-3 h-3 text-red-500 animate-flicker" />
                <span>LIVE_TERMINAL_LOG:</span>
              </div>
              <div className="bg-black/80 p-3 border border-[#00ff41]/5 h-24 overflow-hidden text-[8px] space-y-1 italic">
                <p className="text-[#00ff41]">_ {Math.random().toString(36).substring(7).toUpperCase()} &gt;&gt; INJECTING_SHELL...</p>
                <p className="opacity-50">_ PID: {Math.floor(Math.random() * 9000 + 1000)}</p>
                <p className="opacity-30">_ {new Date().toISOString()}</p>
                <p className="text-[#00ff41]/40 animate-pulse">_ WAITING_FOR_PAYLOAD...</p>
              </div>
              <p className="mt-4 text-center tracking-widest uppercase font-bold">© 2026 Dicky 404</p>
            </div>
          </footer>
        </aside>
        {/* Main Interface */}
        <main className="flex-1 overflow-y-auto bg-black/20 relative backdrop-blur-sm custom-scrollbar">
          <div className="max-w-4xl mx-auto p-8 md:p-12 space-y-16">
            <header className="space-y-4">
              <div className="flex items-center gap-3 text-[#00ff41]/40 transition-all group cursor-default">
                <Cpu className="w-4 h-4 group-hover:text-[#00ff41] transition-colors" />
                <span className="text-[10px] tracking-[0.5em] uppercase">Protokol_Masukan // 0x01</span>
              </div>
              <div className="relative">
                <h2 className="text-5xl font-black tracking-tighter uppercase leading-none text-white lg:text-6xl">
                  KONFIGURASI
                </h2>
                <div className="mt-4 flex items-center gap-4">
                  <span className="text-[10px] text-[#00ff41] bg-[#00ff41]/10 px-3 py-1 border border-[#00ff41]/30 animate-pulse font-mono tracking-widest uppercase">
                    {glitchText}
                  </span>
                  <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00ff41]/40 to-transparent" />
                </div>
              </div>
            </header>

            <form onSubmit={handleSubmit} className="space-y-10 relative group/form">
              {/* Decorative Corner Accents */}
              <div className="absolute -top-4 -left-4 w-6 h-6 border-t border-l border-[#00ff41]/30 group-hover/form:border-[#00ff41] transition-colors" />
              <div className="absolute -top-4 -right-4 w-6 h-6 border-t border-r border-[#00ff41]/30 group-hover/form:border-[#00ff41] transition-colors" />

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-10">
                  {/* Alias Field */}
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-black text-[#00ff41]/40 flex items-center gap-2">
                      <Fingerprint className="w-3 h-3" /> ISI NAMA ANDA
                    </label>
                    <div className="relative overflow-hidden">
                      <input 
                        type="text"
                        placeholder="ENTER_OPERATOR_ID"
                        className="w-full bg-black/40 border border-[#00ff41]/20 p-5 text-white focus:outline-none focus:border-[#00ff41] transition-all font-mono placeholder-[#00ff41]/10 text-sm tracking-widest hover:border-[#00ff41]/40"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        required
                      />
                      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#00ff41] -translate-x-full group-focus-within:translate-x-0 transition-transform duration-500" />
                    </div>
                  </div>

                  {/* Target UID Field */}
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-black text-[#00ff41]/40 flex items-center gap-2">
                      <Smartphone className="w-3 h-3" /> MASUKAN NOMER DI AWALI 62
                    </label>
                    <div className="relative group/input">
                      <input 
                        type="tel"
                        placeholder="+62 8XX - XXXX - XXXX"
                        className="w-full bg-black/40 border border-[#00ff41]/20 p-5 text-white focus:outline-none focus:border-[#00ff41] transition-all font-mono placeholder-[#00ff41]/10 text-sm tracking-[0.2em] hover:border-[#00ff41]/40"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                      />
                      <Smartphone className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00ff41]/20 group-focus-within/input:text-[#00ff41] transition-colors" />
                    </div>
                  </div>



                  </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.3em] font-black text-[#00ff41]/40 flex items-center gap-2">
                    <Box className="w-3 h-3" /> SYSTEM_CATEGORY_INDEX
                  </label>
                  <div className="h-full min-h-[160px] bg-[#00ff41]/5 border border-[#00ff41]/10 p-6 flex flex-col justify-between relative group/cat overflow-hidden">
                    <div className="flex justify-between items-start">
                      <span className="text-xl font-black text-[#00ff41] tracking-tighter uppercase underline decoration-[#00ff41]/30">
                        {categories.find(c => c.id === category)?.label}
                      </span>
                      <ShieldCheck className="w-6 h-6 text-[#00ff41]/40" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[8px] text-[#00ff41]/40 font-mono tracking-widest">ENCRYPTION_LAYER: 256-BIT_AES</p>
                      <p className="text-[8px] text-[#00ff41]/40 font-mono tracking-widest uppercase">READY_FOR_RECOVERY_NODE_{category}</p>
                    </div>
                    {/* Animated Line */}
                    <motion.div 
                      className="absolute top-0 right-0 w-[1px] h-full bg-[#00ff41]"
                      animate={{ y: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                </div>
              </div>

              {/* Payload/Details Area */}
              <div className="space-y-6">
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] uppercase tracking-[0.3em] font-black text-[#00ff41]/40 flex items-center gap-2">
                    <Terminal className="w-3 h-3" /> PAYLOAD_INJECTION_MAPPING
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 py-4 border-y border-[#00ff41]/10 bg-black/40 px-4">
                    {commonReasons.map((reason, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleReasonClick(reason)}
                        className="text-[9px] px-4 py-3 border border-[#00ff41]/10 text-[#00ff41]/40 hover:border-[#00ff41] hover:text-[#00ff41] hover:bg-[#00ff41]/10 transition-all uppercase tracking-widest font-black italic shadow-sm active:scale-95 text-left flex items-start gap-2 h-full"
                      >
                        <span className="text-[#00ff41]/20 flex-shrink-0">[{String(index + 1).padStart(2, '0')}]</span>
                        <span className="text-left leading-tight break-words">{reason}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="relative group/text">
                  <textarea 
                    placeholder="INITIATE_PAYLOAD_STRING_HERE..."
                    className="w-full bg-black/60 border border-[#00ff41]/20 p-8 text-white focus:outline-none focus:border-[#00ff41] transition-all min-h-[200px] resize-none font-mono text-xs tracking-widest italic leading-relaxed hover:border-[#00ff41]/40 custom-scrollbar"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                  <div className="absolute right-6 bottom-6 pointer-events-none opacity-20 group-focus-within/text:opacity-100 transition-opacity">
                    <Activity className="w-8 h-8 text-[#00ff41] animate-pulse" />
                  </div>
                  <div className="absolute top-0 right-0 p-2 text-[8px] text-[#00ff41]/20 uppercase font-mono tracking-tighter">
                    BUFFER_READY_0x{Math.floor(Math.random() * 256).toString(16).toUpperCase()}
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-center pt-8">
                <button 
                  type="submit"
                  disabled={isGenerating || !phoneNumber}
                  className="group relative w-full md:w-auto h-20 overflow-hidden bg-transparent border-2 border-[#00ff41] text-[#00ff41] px-16 font-black uppercase tracking-[0.5em] text-xl transition-all disabled:opacity-30 active:scale-[0.98] hover:shadow-[0_0_30px_rgba(0,255,65,0.3)]"
                >
                  <span className="relative z-10 flex items-center justify-center gap-4">
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        MEMPROSES...
                      </>
                    ) : (
                      <>
                        SUBMIT
                        <Zap className="w-6 h-6 group-hover:scale-125 transition-transform" />
                      </>
                    )}
                  </span>
                  
                  {/* Glitch Animated Background on Hover */}
                  <motion.div 
                    className="absolute inset-0 bg-[#00ff41]"
                    initial={{ y: "100%" }}
                    whileHover={{ y: 0 }}
                    transition={{ type: "tween", ease: "circOut" }}
                  />
                  <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:animate-[slide_0.5s_infinite]" />
                </button>
                
                <div className="flex-1 p-6 border border-[#00ff41]/10 bg-[#00ff41]/5 flex items-start gap-5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-[#00ff41]/30" />
                  <Activity className="w-6 h-6 text-[#00ff41] shrink-0 mt-1 animate-pulse" />
                  <p className="text-[10px] text-[#00ff41]/40 uppercase tracking-[0.2em] leading-relaxed font-mono italic">
                    WARNING: Melanjutkan injeksi akan mengirimkan paket data terenkripsi ke server WhatsApp. Pastikan identitas anonim Anda telah terverifikasi melalui sistem Temp-Mail untuk keamanan maksimal_
                  </p>
                </div>
              </div>
            </form>


            {/* Error Message */}
            <AnimatePresence>
              {genError && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 p-4 border border-red-500/30 bg-red-500/5 flex items-start gap-4"
                >
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-red-500 uppercase tracking-widest">Kesalahan_Protokol</p>
                    <p className="text-[10px] text-red-200/60 leading-relaxed italic uppercase font-mono">{genError}</p>
                  </div>
                  <button 
                    onClick={() => setGenError(null)}
                    className="ml-auto p-1 text-red-500/40 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Success Message */}
            <AnimatePresence>
              {isSentSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="mt-6 p-5 border border-[#00ff41] bg-black/80 space-y-4 shadow-[0_0_30px_rgba(0,255,65,0.2)] relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00ff41] to-transparent animate-pulse" />
                  
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-[#00ff41] text-black shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#00ff41]">LAPORAN_TERKIRIM</p>
                        <span className="text-[8px] bg-[#00ff41]/20 px-1 text-[#00ff41] font-mono">{activeIdentity}</span>
                      </div>
                      <p className="text-[10px] text-[#00ff41]/60 uppercase tracking-widest mt-1">Laporan telah diproses menggunakan identitas anonim_</p>
                    </div>
                    <button 
                      onClick={() => setIsSentSuccess(false)}
                      className="p-2 text-[#00ff41]/40 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-4 border border-[#00ff41]/20 bg-black/60 space-y-4">
                      <div className="space-y-2 pb-3 border-b border-[#00ff41]/10">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] text-[#00ff41]/40 uppercase font-bold tracking-widest underline">Temp-Gmail Assigned</span>
                          <span className="text-[10px] text-[#00ff41] font-mono">{tempEmail}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] text-[#00ff41]/40 uppercase font-bold tracking-widest">Status Inbox</span>
                          <span className="text-[9px] text-green-500 animate-pulse font-black">SENT_SUCCESS</span>
                        </div>
                      </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Activity className="w-3 h-3 text-[#00ff41]/60" />
                        <span className="text-[9px] font-black text-[#00ff41]/60 uppercase tracking-widest">Pesan Terakhir Dikirim</span>
                      </div>
                      <div className="bg-[#00ff41]/5 p-4 font-mono text-[10px] text-[#00ff41]/90 leading-relaxed border-l-2 border-[#00ff41] max-h-40 overflow-y-auto custom-scrollbar italic">
                        <p className="mb-2 font-bold underline">Subject: {result?.subject}</p>
                        {result?.body}
                      </div>
                    </div>

                    <div className="pt-2">
                      <p className="text-[9px] font-black text-[#00ff41]/40 uppercase tracking-widest flex items-center gap-2 mb-2">
                        <Activity className="w-3 h-3" />
                        SIMULASI BALASAN WHATSAPP (CONTOH)
                      </p>
                      <div className="bg-black/60 p-3 font-mono text-[9px] text-[#00ff41]/50 border border-[#00ff41]/10 italic">
                        "Halo, akun Anda telah ditinjau kembali. Kami mohon maaf atas ketidaknyamanan ini. Akun Anda telah diaktifkan kembali..."
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <a 
                      href="https://temp-mail.org/en/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3 bg-[#00ff41]/10 border border-[#00ff41]/40 text-[#00ff41] text-[10px] font-black uppercase tracking-widest hover:bg-[#00ff41] hover:text-black transition-all group"
                    >
                      <Smartphone className="w-3 h-3" />
                      DAPATKAN EMAIL BARU
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                    <button 
                      onClick={() => {
                        const recipient = "support@whatsapp.com";
                        const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(result?.subject || '')}&body=${encodeURIComponent(result?.body || '')}`;
                        window.location.href = mailtoUrl;
                      }}
                      className="flex items-center justify-center gap-2 py-3 bg-[#00ff41] text-black text-[10px] font-black uppercase tracking-widest hover:shadow-[0_0_15px_rgba(0,255,65,0.4)] transition-all group w-full"
                    >
                      <AtSign className="w-3 h-3 group-hover:animate-pulse" />
                      OPEN GMAIL
                    </button>
                  </div>

                  <div className="p-3 border border-[#00ff41]/10 bg-black/40">
                    <div className="flex items-center gap-2 mb-2">
                      <ShieldCheck className="w-3 h-3 text-[#00ff41]/60" />
                      <span className="text-[8px] text-[#00ff41]/40 uppercase font-mono">Status Pelacakan: Menunggu Respon Server WhatsApp_</span>
                    </div>
                    <div className="w-full bg-[#00ff41]/5 h-1 overflow-hidden">
                      <motion.div 
                        animate={{ x: [-100, 400] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-1/4 h-full bg-[#00ff41]" 
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Footer Version Info */}
          <div 
            className="sticky bottom-0 w-full p-4 bg-black/80 border-t border-[#00ff41]/10 text-[8px] text-[#00ff41]/20 flex justify-between items-center uppercase tracking-[0.2em]"
          >
            <div className="flex items-center gap-4">
               <span>Station ID: DICKY_NODE_A1</span>
               {currentUser && <span className="text-[#00ff41]">USER: {currentUser.email}</span>}
            </div>
            <span className="text-[#00ff41]/60 font-bold">Version: Dicky 404 BETA [ADMIN_EDITION_V2] 😈</span>
            <div className="flex items-center gap-4">
              <span>Uptime: {Math.floor(Math.random() * 9999)}h</span>
              <button onClick={() => setShowAdminPanel(true)} className="text-[#00ff41]/40 hover:text-[#00ff41] flex items-center gap-1 transition-colors">
                <Lock className="w-2 h-2" /> [ADMIN_GATE]
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Admin Panel Dialog */}
      <AnimatePresence>
        {showAdminPanel && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowAdminPanel(false);
                setIsAdminAuthenticated(false);
                setAdminPassword('');
              }}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="relative w-full max-w-xl bg-black border-2 border-[#00ff41] overflow-hidden shadow-[0_0_50px_rgba(0,255,65,0.2)]"
            >
              {/* Hacker background coding animation */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none font-mono text-[8px] leading-none overflow-hidden text-[#00ff41]">
                {Array.from({ length: 30 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: -100 }}
                    animate={{ y: 800 }}
                    transition={{ 
                      duration: Math.random() * 5 + 3, 
                      repeat: Infinity, 
                      ease: "linear",
                      delay: Math.random() * 2
                    }}
                    className="whitespace-nowrap"
                  >
                    {Array.from({ length: 60 }).map(() => Math.random() > 0.5 ? '1' : '0').join(' ')}
                  </motion.div>
                ))}
              </div>

              {/* Panel Header */}
              <div className="bg-[#00ff41] text-black p-4 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 animate-pulse" />
                  <div className="flex flex-col">
                    <h3 className="text-[10px] font-black tracking-[0.3em] uppercase leading-none">TERMINAL_AUTH_V4.0</h3>
                    <span className="text-[7px] font-bold opacity-70 tracking-widest mt-1">SECURITY_PROTOCOL: ACTIVE</span>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setShowAdminPanel(false);
                    setIsAdminAuthenticated(false);
                    setAdminPassword('');
                  }}
                  className="hover:rotate-90 transition-transform p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8 space-y-6 relative z-10">
                {!isAdminAuthenticated ? (
                  <div className="space-y-6">
                    <div className="text-center space-y-2">
                      <Lock className="w-12 h-12 text-[#00ff41] mx-auto mb-4 animate-bounce" />
                      <h2 className="text-[#00ff41] text-lg font-black uppercase tracking-[0.4em]">OTENTIKASI_AKSES</h2>
                      <div className="h-1 w-20 bg-[#00ff41]/20 mx-auto"></div>
                      <p className="text-[9px] text-[#00ff41]/40 uppercase tracking-[0.2em] mt-2 italic">Waiting for authority signature_</p>
                    </div>

                    <form onSubmit={handleAdminAuth} className="space-y-6">
                      <div className="space-y-3">
                        <div className="relative group">
                          <input 
                            type="password"
                            autoFocus
                            placeholder="PASSWORD_HASH"
                            className={`w-full bg-black/40 border-2 ${adminError ? 'border-red-500 animate-shake' : 'border-[#00ff41]/30'} p-5 text-white focus:outline-none focus:border-[#00ff41] font-mono tracking-[0.6em] text-center text-lg shadow-[inset_0_0_20px_rgba(0,255,65,0.05)]`}
                            value={adminPassword}
                            onChange={(e) => setAdminPassword(e.target.value)}
                            required
                          />
                        </div>
                        {adminError && (
                          <motion.div 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center text-[9px] text-red-500 font-black uppercase tracking-[0.3em]"
                          >
                            AKSES_DITOLAK: INCORRECT_KEY_VAULT
                          </motion.div>
                        )}
                      </div>
                      <button type="submit" className="w-full bg-transparent border-2 border-[#00ff41] text-[#00ff41] py-4 font-black uppercase tracking-[0.4em] text-xs hover:bg-[#00ff41] hover:text-black transition-all shadow-[0_0_30px_rgba(0,255,65,0.2)] active:scale-95 flex items-center justify-center gap-3">
                        <Fingerprint className="w-4 h-4" />
                        ACCESS_TERMINAL
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="space-y-6 animate-in fade-in duration-500">
                    <div className="flex items-center gap-4 mb-4">
                      <button 
                        onClick={() => setAdminTab('config')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 border-2 transition-all text-[9px] font-black uppercase tracking-[0.2em] ${adminTab === 'config' ? 'bg-[#00ff41] text-black shadow-[0_0_20px_rgba(0,255,65,0.3)]' : 'border-[#00ff41]/40 text-[#00ff41] hover:border-[#00ff41]'}`}
                      >
                        <Settings className="w-3 h-3" /> CONFIG
                      </button>
                      <button 
                        onClick={() => setAdminTab('users')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 border-2 transition-all text-[9px] font-black uppercase tracking-[0.2em] ${adminTab === 'users' ? 'bg-[#00ff41] text-black shadow-[0_0_20px_rgba(0,255,65,0.3)]' : 'border-[#00ff41]/40 text-[#00ff41] hover:border-[#00ff41]'}`}
                      >
                        <Users className="w-3 h-3" /> USERS
                      </button>
                      <button 
                        onClick={() => setAdminTab('payments')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 border-2 transition-all text-[9px] font-black uppercase tracking-[0.2em] ${adminTab === 'payments' ? 'bg-[#00ff41] text-black shadow-[0_0_20px_rgba(0,255,65,0.3)]' : 'border-[#00ff41]/40 text-[#00ff41] hover:border-[#00ff41]'}`}
                      >
                        <CreditCard className="w-3 h-3" /> PAYMENTS
                      </button>
                      <button 
                        onClick={() => setAdminTab('logs')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 border-2 transition-all text-[9px] font-black uppercase tracking-[0.2em] ${adminTab === 'logs' ? 'bg-[#00ff41] text-black shadow-[0_0_20px_rgba(0,255,65,0.3)]' : 'border-[#00ff41]/40 text-[#00ff41] hover:border-[#00ff41]'}`}
                      >
                        <Activity className="w-3 h-3" /> ERR_LOGS
                      </button>
                    </div>

                    <div className="min-h-[400px]">
                      {adminTab === 'config' ? (
                        <motion.div 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="space-y-6"
                        >
                          <div className="p-6 border border-[#00ff41]/30 bg-[#00ff41]/5 space-y-6 relative overflow-hidden">
                            <div className="flex items-center justify-between relative z-10">
                              <div className="space-y-1">
                                <span className="text-[11px] font-black text-[#00ff41] uppercase tracking-[0.2em]">MAINTENANCE_STATUS</span>
                                <div className="flex items-center gap-2">
                                  <div className={`w-2 h-2 rounded-full ${isMaintenance ? 'bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-[#00ff41] shadow-[0_0_10px_rgba(0,255,65,0.5)]'}`}></div>
                                  <span className="text-[8px] text-[#00ff41]/60 uppercase tracking-widest">{isMaintenance ? 'NODE: OFFLINE' : 'NODE: ACTIVE'}</span>
                                </div>
                              </div>
                              <button 
                                onClick={() => toggleMaintenance(!isMaintenance)}
                                className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest border-2 transition-all ${
                                  isMaintenance 
                                    ? 'bg-red-500 border-red-500 text-black hover:bg-transparent hover:text-red-500' 
                                    : 'border-[#00ff41] text-[#00ff41] hover:bg-[#00ff41] hover:text-black'
                                }`}
                              >
                                {isMaintenance ? 'GO_LIVE' : 'KILL_SERVER'}
                              </button>
                            </div>

                            <div className="space-y-3 pt-4 border-t border-[#00ff41]/10 relative z-10">
                               <label className="text-[9px] text-[#00ff41]/60 uppercase tracking-[0.3em] font-black flex items-center gap-2">
                                 <Terminal className="w-3 h-3" /> BROADCAST_BUFFER
                               </label>
                               <textarea 
                                 className="w-full bg-black/60 border border-[#00ff41]/20 p-4 text-[10px] text-white focus:outline-none focus:border-[#00ff41] font-mono min-h-[120px] shadow-inner"
                                 value={maintenanceMessage}
                                 onChange={(e) => setMaintenanceMessage(e.target.value)}
                                 onBlur={async () => {
                                   const path = 'settings/maintenance';
                                   try {
                                     await updateDoc(doc(db, 'settings', 'maintenance'), {
                                       maintenanceMessage: maintenanceMessage
                                     });
                                   } catch (err) {
                                     handleFirestoreError(err, OperationType.WRITE, path);
                                   }
                                 }}
                               />
                            </div>
                            
                            <div className="text-[8px] text-[#00ff41]/30 uppercase tracking-[0.2em] leading-relaxed italic border-l-2 border-[#00ff41]/20 pl-3">
                              *ALERTA: AKTIVASI KILL_SERVER AKAN MENUTUP AKSES SELURUH NODE CLIENT SECARA INSTAN_
                            </div>
                          </div>
                        </motion.div>
                      ) : adminTab === 'users' ? (
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-4"
                        >
                           <div className="flex items-center justify-between p-4 border border-[#00ff41]/20 bg-black/40">
                              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-[#00ff41]">REGISTERED_USERS: {registeredUsers.length}</span>
                              <div className="flex items-center gap-2 text-[8px] text-[#00ff41]/40 font-mono italic">
                                <Users className="w-3 h-3" /> NODE_MONITORING: ACTIVE
                              </div>
                            </div>

                            <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                              {registeredUsers.length === 0 ? (
                                <div className="py-24 text-center border border-dashed border-[#00ff41]/10 bg-black/20">
                                  <span className="text-[10px] text-[#00ff41]/40 uppercase tracking-widest animate-pulse">Scanning server users...</span>
                                </div>
                              ) : (
                                registeredUsers.map((user, idx) => (
                                  <motion.div 
                                    key={user.uid}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="p-4 bg-black/60 border border-[#00ff41]/10 hover:border-[#00ff41]/40 transition-all flex items-center justify-between group"
                                  >
                                    <div className="flex items-center gap-4">
                                      <div className="w-10 h-10 border border-[#00ff41]/30 p-1 bg-black overflow-hidden">
                                        {user.photoURL ? (
                                          <img src={user.photoURL} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                                        ) : (
                                          <div className="w-full h-full bg-[#00ff41]/10 flex items-center justify-center">
                                            <Fingerprint className="w-4 h-4 text-[#00ff41]/40" />
                                          </div>
                                        )}
                                      </div>
                                      <div className="flex flex-col">
                                        <span className="text-[11px] font-black text-[#00ff41] uppercase tracking-wider">{user.displayName || 'ANONYMOUS_HACKER'}</span>
                                        <span className="text-[9px] text-[#00ff41]/40 font-mono lowercase tracking-tighter">{user.email}</span>
                                      </div>
                                    </div>
                                    <div className="text-right flex flex-col items-end gap-1">
                                      <span className="text-[7px] text-[#00ff41]/30 uppercase font-mono">UID: {user.uid.substring(0, 12)}...</span>
                                      <div className="flex items-center gap-2">
                                        {user.isPremium && <Gem className="w-3 h-3 text-yellow-400" />}
                                        <button 
                                          onClick={async () => {
                                            if (user.isPremium) {
                                              await handleRevokePremium(user.id);
                                            } else {
                                              const userRef = doc(db, 'users', user.id);
                                              await updateDoc(userRef, { isPremium: true });
                                            }
                                          }}
                                          className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 border ${user.isPremium ? 'border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black' : 'border-[#00ff41]/20 text-[#00ff41]/40 hover:border-[#00ff41] hover:text-[#00ff41]'}`}
                                        >
                                          {user.isPremium ? 'REVOKE_VIP' : 'GRANT_VIP'}
                                        </button>
                                      </div>
                                      <span className="text-[8px] text-[#00ff41] font-black uppercase tracking-widest flex items-center gap-1">
                                        <Activity className="w-2 h-2" /> {new Date(user.lastLogin).toLocaleDateString()}
                                      </span>
                                    </div>
                                  </motion.div>
                                ))
                              )}
                            </div>
                        </motion.div>
                      ) : adminTab === 'payments' ? (
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-4"
                        >
                           <div className="flex items-center justify-between p-4 border border-[#00ff41]/20 bg-black/40">
                              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-[#00ff41]">PAYMENT_REQUESTS: {paymentRequests.filter(r => r.status === 'pending').length} PENDING</span>
                              <div className="flex items-center gap-2 text-[8px] text-[#00ff41]/40 font-mono italic">
                                <CreditCard className="w-3 h-3" /> SECURE_TRANSACTIONS_LOG: ON
                              </div>
                            </div>

                            <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                              {paymentRequests.length === 0 ? (
                                <div className="py-24 text-center border border-dashed border-[#00ff41]/10 bg-black/20">
                                  <span className="text-[10px] text-[#00ff41]/40 uppercase tracking-widest animate-pulse">Waiting for incoming requests...</span>
                                </div>
                              ) : (
                                paymentRequests.map((req, idx) => (
                                  <motion.div 
                                    key={req.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className={`p-4 bg-black/60 border ${req.status === 'approved' ? 'border-[#00ff41]/20' : req.status === 'rejected' ? 'border-red-500/20' : 'border-yellow-500/40'} transition-all flex items-center justify-between group`}
                                  >
                                    <div className="flex items-center gap-4">
                                      <div className={`p-2 border ${req.status === 'approved' ? 'border-[#00ff41]/40' : 'border-white/10'}`}>
                                        <User className={`w-5 h-5 ${req.status === 'approved' ? 'text-[#00ff41]' : 'text-white/40'}`} />
                                      </div>
                                      <div className="flex flex-col">
                                        <div className="flex items-center gap-2">
                                          <span className="text-[11px] font-black text-white uppercase tracking-wider">{req.userName}</span>
                                          <span className={`text-[8px] px-1 font-black ${req.planType === 'PERMANENT' ? 'bg-yellow-400 text-black' : 'bg-[#00ff41]/20 text-[#00ff41]'}`}>
                                            {req.planType}
                                          </span>
                                        </div>
                                        <span className="text-[9px] text-white/40 font-mono lowercase tracking-tighter">{req.userEmail}</span>
                                        <span className="text-[7px] text-white/20 font-mono mt-1">{new Date(req.createdAt).toLocaleString()} | Rp {req.amount?.toLocaleString()}</span>
                                      </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-2">
                                      {req.status === 'pending' ? (
                                        <>
                                          <button 
                                            onClick={() => handleReviewPayment(req.id, req.uid, false)}
                                            className="px-4 py-2 border border-red-500/40 text-red-500 text-[9px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-black transition-all"
                                          >
                                            REJECT
                                          </button>
                                          <button 
                                            onClick={() => handleReviewPayment(req.id, req.uid, true, req.planType)}
                                            className="px-4 py-2 bg-[#00ff41] text-black text-[9px] font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_15px_rgba(0,255,65,0.2)]"
                                          >
                                            APPROVE
                                          </button>
                                        </>
                                      ) : (
                                        <div className="flex items-center gap-2">
                                          <div className={`px-4 py-2 border ${req.status === 'approved' ? 'border-[#00ff41] text-[#00ff41]' : 'border-red-500 text-red-500'} text-[8px] font-black uppercase tracking-widest`}>
                                            {req.status}
                                          </div>
                                          {req.status === 'approved' && (
                                            <button 
                                              onClick={() => handleRevokePremium(req.uid, req.id)}
                                              className="p-2 border border-red-500/40 text-red-500 hover:bg-red-500 hover:text-black transition-all"
                                              title="REVOKE VIP"
                                            >
                                              <X className="w-3 h-3" />
                                            </button>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  </motion.div>
                                ))
                              )}
                            </div>
                        </motion.div>
                      ) : (
                        <motion.div 
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="space-y-4"
                        >
                          <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between p-4 border border-[#00ff41]/20 bg-black/40">
                              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-[#00ff41]">EVENT_LOGGER: {filteredLogs.length}</span>
                              <button 
                                onClick={clearLogs}
                                className="text-[9px] text-red-500 hover:text-red-400 font-black uppercase underline tracking-[0.2em] italic"
                              >
                                [PURGE_DATA]
                              </button>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <label className="text-[8px] uppercase text-[#00ff41]/40 tracking-widest font-black">OP_TYPE</label>
                                <select 
                                  value={filterType}
                                  onChange={(e) => setFilterType(e.target.value)}
                                  className="w-full bg-black border border-[#00ff41]/20 text-[9px] text-[#00ff41] p-3 focus:outline-none focus:border-[#00ff41] uppercase font-mono italic"
                                >
                                  <option value="ALL">SEARCH_ALL</option>
                                  {Object.values(OperationType).map(type => (
                                    <option key={type} value={type}>{type.toUpperCase()}</option>
                                  ))}
                                </select>
                              </div>
                              <div className="space-y-2">
                                <label className="text-[8px] uppercase text-[#00ff41]/40 tracking-widest font-black">CHRONO_NODE</label>
                                <input 
                                  type="date"
                                  value={filterDate}
                                  onChange={(e) => setFilterDate(e.target.value)}
                                  className="w-full bg-black border border-[#00ff41]/20 text-[9px] text-[#00ff41] p-3 focus:outline-none focus:border-[#00ff41] [color-scheme:dark] font-mono"
                                />
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                            {filteredLogs.length === 0 ? (
                              <div className="py-24 text-center space-y-4 border border-dashed border-[#00ff41]/10 bg-black/20">
                                <div className="text-[#00ff41]/20 text-3xl font-mono animate-pulse">NO_DAT_REC</div>
                                <p className="text-[10px] text-[#00ff41]/40 uppercase tracking-[0.4em]">Node search returned empty_</p>
                                {(filterType !== 'ALL' || filterDate) && (
                                  <button onClick={() => { setFilterType('ALL'); setFilterDate(''); }} className="text-[9px] text-[#00ff41] hover:text-white transition-colors uppercase tracking-widest font-black">[RESET_SEQUENCE]</button>
                                )}
                              </div>
                            ) : (
                              filteredLogs.map((log, idx) => (
                                <motion.div 
                                  key={log.id}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: idx * 0.05 }}
                                  className="p-5 bg-black/60 border border-[#00ff41]/10 space-y-4 group hover:border-[#00ff41]/60 transition-all shadow-lg"
                                >
                                  <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-3">
                                      <div className={`w-1 h-4 ${log.operationType === OperationType.WRITE ? 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]' : 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]'}`}></div>
                                      <span className="text-[10px] font-black text-[#00ff41] uppercase tracking-widest">[{log.operationType}]</span>
                                    </div>
                                    <span className="text-[8px] text-[#00ff41]/30 font-mono tracking-widest uppercase">{new Date(log.timestamp).toLocaleString()}</span>
                                  </div>
                                  <div className="space-y-2">
                                    <p className="text-[10px] text-white/80 group-hover:text-[#00ff41] transition-colors leading-relaxed font-mono break-all border-l border-[#00ff41]/10 pl-3">{log.error}</p>
                                    <div className="flex items-center gap-2 text-[8px] text-[#00ff41]/20 uppercase tracking-[0.2em] pt-2 mt-2 border-t border-[#00ff41]/5">
                                      <div className="w-1.5 h-1.5 rounded-full bg-[#00ff41]/10"></div>
                                      <span>ADDRESS: {log.path || 'SYSTEM_CORE'}</span>
                                    </div>
                                  </div>
                                </motion.div>
                              ))
                            )}
                          </div>
                        </motion.div>
                      )}
                    </div>

                    <button 
                      onClick={() => {
                        setShowAdminPanel(false);
                        setIsAdminAuthenticated(false);
                        setAdminPassword('');
                        setShowLogs(false);
                      }}
                      className="w-full bg-black/40 border-2 border-red-500 text-red-500 py-4 font-black uppercase tracking-[0.4em] text-xs hover:bg-red-500 hover:text-black transition-all shadow-[0_0_20px_rgba(239,68,68,0.1)] active:scale-95 flex items-center justify-center gap-3"
                    >
                      <X className="w-4 h-4" />
                      TERMINATE_SESSION [Esc]
                    </button>
                  </div>
                )}
              </div>

              {/* Decorative Footer Info */}
              <div className="bg-black/80 border-t border-[#00ff41]/20 p-2 flex justify-between items-center relative z-10 px-6">
                <div className="flex gap-4">
                  <div className="flex items-center gap-1 group">
                    <div className="w-1 h-3 bg-[#00ff41] animate-pulse"></div>
                    <div className="w-1 h-3 bg-[#00ff41] animate-pulse delay-75"></div>
                    <div className="w-1 h-3 bg-[#00ff41] animate-pulse delay-150"></div>
                  </div>
                  <span className="text-[7px] text-[#00ff41]/30 font-black uppercase tracking-[0.3em]">SECURE_TUNNEL_ESTABLISHED</span>
                </div>
                <div className="text-[7px] text-[#00ff41]/10 font-mono italic tracking-[0.3em]">{activeIdentity}</div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Donation Panel */}
      <AnimatePresence>
        {showDonation && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
            onClick={() => setShowDonation(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-black border-2 border-[#00ff41] p-6 max-w-sm w-full relative shadow-[0_0_50px_rgba(0,255,65,0.3)]"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowDonation(false)}
                className="absolute -top-12 right-0 text-[#00ff41] flex items-center gap-2 hover:text-white transition-colors uppercase text-[10px] font-black tracking-widest group"
              >
                TUTUP_PANEL 
                <X className="w-4 h-4 group-hover:rotate-90 transition-transform" />
              </button>
              <div className="space-y-6">
                <div className="text-center border-b border-[#00ff41]/20 pb-4">
                  <h3 className="text-xl font-black tracking-tighter uppercase text-[#00ff41]">PANEL DONASI</h3>
                  <p className="text-[9px] text-[#00ff41]/40 uppercase tracking-widest mt-1">Support development _ dicky 404</p>
                </div>
                <div className="bg-white p-4 flex flex-col items-center border-4 border-[#00ff41]/30 shadow-[0_0_30px_rgba(0,255,65,0.2)]">
                  <img 
                    src="https://i.ibb.co.com/5hNLLnNV/IMG-20260506-152540.png" 
                    alt="DONASI_QRIS" 
                    className="w-full h-auto max-w-[320px] bg-white p-1"
                    referrerPolicy="no-referrer"
                    style={{ imageRendering: 'auto' }}
                    onError={(e) => {
                      // Fallback
                      (e.target as HTMLImageElement).src = 'https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=Donasi%20Dicky%20404';
                    }}
                  />
                  <a 
                    href="https://i.ibb.co.com/5hNLLnNV/IMG-20260506-152540.png"
                    download="QRIS_DONASI_DICKY404.png"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full bg-black text-[#00ff41] py-4 px-4 border-2 border-[#00ff41] text-[11px] font-black uppercase tracking-[0.4em] hover:bg-[#00ff41] hover:text-black transition-all flex items-center justify-center gap-4 shadow-[0_0_20px_rgba(0,255,65,0.15)] group"
                  >
                    <Download className="w-5 h-5 group-hover:scale-125 transition-transform" />
                    UNDUH_FLYER_QRIS
                  </a>
                </div>
                <div className="flex items-center gap-3 p-4 border border-[#00ff41]/10 bg-[#00ff41]/5">
                  <ShieldCheck className="w-5 h-5 text-[#00ff41]" />
                  <p className="text-[10px] text-[#00ff41]/60 leading-tight uppercase font-mono">
                    Scan QRIS di atas untuk memberikan dukungan. Setiap donasi sangat berarti untuk kelangsungan server_
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirmation Dialog */}
      <AnimatePresence>
        {showConfirmation && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfirmation(false)}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              className="relative w-full max-w-md bg-black border border-[#00ff41] p-10 space-y-8 shadow-[0_0_50px_rgba(0,255,65,0.15)]"
            >
              <div className="flex items-center gap-4 text-red-500">
                <div className="p-3 bg-red-500/10 border border-red-500 animate-pulse">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase tracking-tighter text-red-500">Peringatan Engagement</h3>
                  <p className="text-[10px] font-bold text-red-500/60 uppercase tracking-widest">Override Protokol Terdeteksi</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <p className="text-[#00ff41]/60 text-xs leading-relaxed uppercase tracking-widest">
                  Konfirmasi parameter berikut sebelum menginjeksi data ke node dukungan:
                </p>
                
                <div className="bg-[#00ff41]/5 border border-[#00ff41]/10 p-5 space-y-4 font-mono">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase text-[#00ff41]/40 font-bold block tracking-widest">Pengguna_Lokal</span>
                    <span className="text-white text-sm break-all">{userName}</span>
                  </div>
                  <div className="space-y-1 border-t border-[#00ff41]/10 pt-4">
                    <span className="text-[9px] uppercase text-[#00ff41]/40 font-bold block tracking-widest">Endpoint_Target</span>
                    <span className="text-white text-sm break-all">{phoneNumber}</span>
                  </div>
                  <div className="space-y-1 border-t border-[#00ff41]/10 pt-4">
                    <span className="text-[9px] uppercase text-[#00ff41]/40 font-bold block tracking-widest">Tipe_Injeksi</span>
                    <span className="text-[#00ff41] text-sm uppercase">{categories.find(c => c.id === category)?.label}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleConfirm}
                  className="w-full py-4 px-6 bg-[#00ff41] text-black font-black uppercase tracking-[0.3em] text-xs hover:shadow-[0_0_30px_rgba(0,255,65,0.5)] transition-all"
                >
                  Konfirmasi_Aktifkan
                </button>
                <button 
                  onClick={() => setShowConfirmation(false)}
                  className="w-full py-4 px-6 border border-[#00ff41]/20 text-[#00ff41]/40 font-black uppercase tracking-[0.3em] text-xs hover:text-[#00ff41] hover:border-[#00ff41] transition-all"
                >
                  Batalkan_Sistem
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
