import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, UserCheck, Info, ArrowRight, LogOut } from 'lucide-react';
import { useAuth, type DemoRole } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Badge, Button, Card, Input } from '../components/ui';

export function LoginPage() {
  const { user, signInDemo, signOutDemo } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || 'InteractUp Member');
  const [email, setEmail] = useState(user?.email || 'member@college.edu');
  const [campus, setCampus] = useState(user?.campus || 'Delhi NCR Chapter');

  const handleEnter = (role: Exclude<DemoRole, 'guest'>) => {
    signInDemo({
      name: name.trim() || (role === 'admin' ? 'Ecosystem Admin' : 'InteractUp Member'),
      email: email.trim() || 'member@college.edu',
      campus: campus.trim() || 'Pan-India',
      role,
    });
    showToast(
      role === 'admin' ? 'Entered Admin Demo' : 'Entered Member Portal Demo',
      'Local preview session active in this browser.',
      'info'
    );
    navigate(role === 'admin' ? '/admin' : '/portal');
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
      <div className="text-center space-y-3">
        <Badge tone="violet">Local Preview Sign-In</Badge>
        <h1 className="text-3xl sm:text-4xl font-black text-[var(--text-primary)]">
          Member &amp; Admin Access
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Preview the Member Portal and Admin Console using a local demo session stored only in your browser.
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
        <Info className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
        <span>
          Production authentication (Firebase / Supabase) is not connected yet. No real passwords are requested or transmitted here.
        </span>
      </div>

      {user ? (
        <Card className="p-6 sm:p-8 space-y-5 text-center">
          <Badge tone={user.role === 'admin' ? 'amber' : 'emerald'}>
            Signed in as {user.role.toUpperCase()} (Demo)
          </Badge>
          <div>
            <h2 className="text-xl font-black text-[var(--text-primary)]">{user.name}</h2>
            <p className="text-xs text-[var(--text-muted)] mt-1">{user.email} • {user.campus}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button to="/portal">
              <UserCheck className="w-4 h-4" /> Open Member Portal
            </Button>
            {user.role === 'admin' && (
              <Button variant="neon" to="/admin">
                <ShieldCheck className="w-4 h-4" /> Open Admin Console
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => {
                signOutDemo();
                showToast('Signed out', 'Demo session cleared.', 'info');
              }}
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="p-6 sm:p-8 space-y-5">
          <div className="space-y-3.5">
            <Input id="login-name" label="Display Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input id="login-email" label="Email (Preview Only)" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input id="login-campus" label="Campus / City" value={campus} onChange={(e) => setCampus(e.target.value)} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <Button size="lg" onClick={() => handleEnter('member')}>
              <UserCheck className="w-4 h-4" /> Member Demo <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => handleEnter('admin')}>
              <ShieldCheck className="w-4 h-4" /> Admin Demo
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
