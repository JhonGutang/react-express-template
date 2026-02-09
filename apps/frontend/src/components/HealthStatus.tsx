import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from './ui/badge';
import { Activity, Database, Clock, Server } from 'lucide-react';

interface HealthInfo {
  status: 'up' | 'down' | 'loading';
  timestamp: string;
  uptime: number;
  db: 'connected' | 'disconnected';
  environment: string;
}

export const HealthStatus = () => {
  const [health, setHealth] = useState<HealthInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const checkHealth = async () => {
    try {
      setLoading(true);
      const response = await api.get('/health');
      setHealth({ ...response.data, status: 'up' });
      setError(null);
    } catch (err: unknown) {
      let errorData = {};
      if (err && typeof err === 'object' && 'response' in err) {
        const response = (err as { response: { data?: unknown } }).response;
        if (response.data && typeof response.data === 'object') {
          errorData = response.data;
        }
      }
      setHealth({ ...errorData, status: 'down' } as HealthInfo);
      setError('System degraded or unreachable');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / (3600 * 24));
    const hours = Math.floor((seconds % (3600 * 24)) / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${days}d ${hours}h ${mins}m ${secs}s`;
  };

  return (
    <Card className="w-full max-w-md mx-auto mt-8 border-t-4 border-t-primary shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
      <CardHeader className="bg-secondary/30 pb-4">
        <CardTitle className="flex items-center justify-between text-xl font-bold tracking-tight">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary animate-pulse" />
            System Health
          </div>
          {loading ? (
            <Badge variant="outline" className="animate-pulse bg-muted">Checking...</Badge>
          ) : health?.status === 'up' ? (
            <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-3">Operational</Badge>
          ) : (
            <Badge variant="destructive" className="px-3">Issues Detected</Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-5">
        <div className="flex items-center justify-between group">
          <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
            <Database className="h-4 w-4 text-primary/70" />
            Database
          </div>
          <Badge variant={health?.db === 'connected' ? "outline" : "destructive"} className={health?.db === 'connected' ? "text-emerald-500 border-emerald-500/30" : ""}>
            {health?.db || 'Unknown'}
          </Badge>
        </div>

        <div className="flex items-center justify-between group">
          <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
            <Clock className="h-4 w-4 text-primary/70" />
            Uptime
          </div>
          <span className="text-sm font-mono bg-secondary/50 px-2 py-0.5 rounded">
            {health?.uptime ? formatUptime(health.uptime) : 'N/A'}
          </span>
        </div>

        <div className="flex items-center justify-between group">
          <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
            <Server className="h-4 w-4 text-primary/70" />
            Environment
          </div>
          <Badge variant="secondary" className="capitalize">
            {health?.environment || 'Unknown'}
          </Badge>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium flex items-start gap-2 animate-in fade-in slide-in-from-top-2">
            <div className="h-1.5 w-1.5 rounded-full bg-destructive mt-1.5 shrink-0" />
            {error}
          </div>
        )}

        <div className="pt-2 text-[10px] text-center text-muted-foreground/60 italic">
          Last updated: {health?.timestamp ? new Date(health.timestamp).toLocaleTimeString() : 'Never'}
        </div>
      </CardContent>
    </Card>
  );
};
