import { Routes, Route, Link } from 'react-router-dom';
import { UserList } from './components/UserList';
import { HealthStatus } from './components/HealthStatus';
import { Button } from './components/ui/button';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            React Express Template
          </Link>
          <nav className="flex gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm">Users</Button>
            </Link>
            <Link to="/health">
              <Button variant="ghost" size="sm">System Health</Button>
            </Link>
          </nav>
        </div>
      </header>
      
      <main className="container mx-auto py-8">
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/health" element={<HealthStatus />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
