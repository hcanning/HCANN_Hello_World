import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useTheme } from "@/hooks/use-theme"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Moon, Sun, Code, Server, Rocket, RefreshCw, Play, Terminal, Settings, Heart, Github, Book, Bug, Check, Dock } from "lucide-react"
import { apiRequest } from "@/lib/queryClient"

interface GreetingResponse {
  message: string
  timestamp: string
}

export default function Home() {
  const { theme, setTheme } = useTheme()
  const queryClient = useQueryClient()
  const [serverConnected, setServerConnected] = useState(true)

  // Query to fetch greeting from API
  const { data: greeting, isLoading, error } = useQuery<GreetingResponse>({
    queryKey: ['/api/greeting'],
    refetchInterval: false,
  })

  // Mutation to refresh greeting
  const refreshGreetingMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('GET', '/api/greeting')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/greeting'] })
    },
  })

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  const handleRefreshGreeting = () => {
    refreshGreetingMutation.mutate()
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Code className="text-primary-foreground text-sm" />
            </div>
            <h1 className="text-lg font-semibold text-foreground">Hello World App</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div 
                className={`w-2 h-2 rounded-full ${serverConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}
                data-testid="server-status-indicator"
              />
              <span className="text-sm text-muted-foreground" data-testid="server-status-text">
                {serverConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="p-2 rounded-md hover:bg-accent text-muted-foreground hover:text-accent-foreground"
              data-testid="theme-toggle"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto mb-16">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-6" data-testid="tech-stack-badge">
              <Rocket className="mr-2 h-3 w-3 text-primary" />
              TypeScript + React + Node.js
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent" data-testid="hero-title">
              Hello World
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed" data-testid="hero-description">
              A minimal TypeScript application demonstrating React frontend with Express backend integration, 
              complete with hot reloading and proper type safety.
            </p>
          </div>

          {/* API Greeting */}
          <Card className="p-8 mb-8 shadow-sm" data-testid="api-greeting-card">
            <CardContent className="p-0">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <Server className="text-primary text-xl" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-card-foreground">API Response</h3>
                  <p className="text-sm text-muted-foreground">Live data from Express server</p>
                </div>
              </div>
              <div className="bg-muted rounded-md p-4 font-mono text-sm">
                <span className="text-muted-foreground">GET /api/greeting</span>
                <div className="mt-2 text-card-foreground" data-testid="api-response">
                  {isLoading ? (
                    "Loading..."
                  ) : error ? (
                    `Error: ${error.message}`
                  ) : (
                    `"${greeting?.message || 'Hello from TypeScript Express server! 🚀'}"`
                  )}
                </div>
              </div>
              <Button 
                onClick={handleRefreshGreeting}
                disabled={refreshGreetingMutation.isPending}
                className="mt-4"
                data-testid="refresh-greeting-button"
              >
                <RefreshCw className={`mr-2 h-4 w-4 ${refreshGreetingMutation.isPending ? 'animate-spin' : ''}`} />
                Refresh Greeting
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Technology Stack */}
        <section className="max-w-6xl mx-auto mb-16">
          <h2 className="text-2xl font-semibold text-center mb-8 text-foreground" data-testid="tech-stack-title">
            Technology Stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Frontend Card */}
            <Card className="p-6 hover:shadow-md transition-shadow" data-testid="frontend-card">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center mr-3">
                    <Code className="text-blue-500 text-xl" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">Frontend</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    React 18 with TypeScript
                  </li>
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    Component-based architecture
                  </li>
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    Hot module reloading
                  </li>
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    Responsive design
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Backend Card */}
            <Card className="p-6 hover:shadow-md transition-shadow" data-testid="backend-card">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center mr-3">
                    <Server className="text-green-500 text-xl" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">Backend</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    Express.js with TypeScript
                  </li>
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    RESTful API endpoints
                  </li>
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    Error handling & logging
                  </li>
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    CORS configuration
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Development Card */}
            <Card className="p-6 hover:shadow-md transition-shadow" data-testid="development-card">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center mr-3">
                    <Settings className="text-purple-500 text-xl" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">Development</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    TypeScript compilation
                  </li>
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    Concurrent dev servers
                  </li>
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    Type safety enforcement
                  </li>
                  <li className="flex items-center">
                    <Check className="text-accent mr-2 h-3 w-3" />
                    Source maps & debugging
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Quick Start */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-2xl font-semibold text-center mb-8 text-foreground" data-testid="quickstart-title">
            Quick Start
          </h2>
          <Card className="p-6" data-testid="quickstart-card">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-4 text-card-foreground flex items-center">
                    <Terminal className="mr-2 text-primary h-4 w-4" />
                    Installation
                  </h3>
                  <div className="bg-muted rounded-md p-4 font-mono text-sm space-y-2">
                    <div className="text-muted-foreground"># Clone repository</div>
                    <div className="text-card-foreground">git clone &lt;repo-url&gt;</div>
                    <div className="text-muted-foreground"># Install dependencies</div>
                    <div className="text-card-foreground">npm install</div>
                    <div className="text-muted-foreground"># Start development</div>
                    <div className="text-card-foreground">npm run dev</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-4 text-card-foreground flex items-center">
                    <Play className="mr-2 text-primary h-4 w-4" />
                    Development
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center p-3 bg-muted rounded-md">
                      <Dock className="mr-3 text-blue-500 h-4 w-4" />
                      <div>
                        <div className="font-medium text-card-foreground">Frontend</div>
                        <div className="text-muted-foreground">http://localhost:5000</div>
                      </div>
                    </div>
                    <div className="flex items-center p-3 bg-muted rounded-md">
                      <Server className="mr-3 text-green-500 h-4 w-4" />
                      <div>
                        <div className="font-medium text-card-foreground">Backend API</div>
                        <div className="text-muted-foreground">http://localhost:5000/api</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Status Panel */}
        <section className="max-w-2xl mx-auto" data-testid="status-panel">
          <Card className="p-6">
            <CardContent className="p-0">
              <h3 className="font-semibold mb-4 text-card-foreground flex items-center">
                <Heart className="mr-2 text-primary h-4 w-4" />
                Application Status
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-500/10 rounded-lg border border-green-200 dark:border-green-500/20">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400" data-testid="build-status">
                    ✓
                  </div>
                  <div className="text-sm text-green-700 dark:text-green-300 font-medium">TypeScript Build</div>
                  <div className="text-xs text-green-600 dark:text-green-400">Compiled successfully</div>
                </div>
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-500/10 rounded-lg border border-blue-200 dark:border-blue-500/20">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400" data-testid="server-status">
                    ●
                  </div>
                  <div className="text-sm text-blue-700 dark:text-blue-300 font-medium">Dev Server</div>
                  <div className="text-xs text-blue-600 dark:text-blue-400">Running on port 5000</div>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Last updated:</span>
                <span className="font-mono text-card-foreground" data-testid="last-updated">
                  {new Date().toLocaleString()}
                </span>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-muted-foreground text-sm">
              Built with TypeScript, React, and Express.js
            </p>
            <div className="flex justify-center space-x-6 mt-4">
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm flex items-center"
                data-testid="github-link"
              >
                <Github className="mr-1 h-3 w-3" />
                GitHub
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm flex items-center"
                data-testid="docs-link"
              >
                <Book className="mr-1 h-3 w-3" />
                Documentation
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm flex items-center"
                data-testid="issues-link"
              >
                <Bug className="mr-1 h-3 w-3" />
                Issues
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
