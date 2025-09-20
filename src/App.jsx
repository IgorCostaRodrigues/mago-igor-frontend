import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  BarChart3, 
  TrendingUp, 
  Target, 
  DollarSign, 
  Calendar, 
  Trophy,
  Brain,
  Shield,
  BookOpen,
  Settings,
  Home,
  LineChart,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react'
import PredictionsView from './components/PredictionsView.jsx'
import BankrollView from './components/BankrollView.jsx'
import EducationView from './components/EducationView.jsx'
import './App.css'

// Componente de Layout Principal
const Layout = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">MAGO IGOR</h1>
              </div>
              <Badge variant="secondary" className="hidden sm:inline-flex">
                Previsão Inteligente
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Configurações
              </Button>
              <div className="w-8 h-8 bg-slate-300 dark:bg-slate-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white dark:bg-slate-800 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:grid-cols-none lg:flex">
              <TabsTrigger value="dashboard" className="flex items-center space-x-2">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="predictions" className="flex items-center space-x-2">
                <Brain className="w-4 h-4" />
                <span className="hidden sm:inline">Previsões</span>
              </TabsTrigger>
              <TabsTrigger value="bankroll" className="flex items-center space-x-2">
                <DollarSign className="w-4 h-4" />
                <span className="hidden sm:inline">Banca</span>
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex items-center space-x-2">
                <LineChart className="w-4 h-4" />
                <span className="hidden sm:inline">Análises</span>
              </TabsTrigger>
              <TabsTrigger value="education" className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Educação</span>
              </TabsTrigger>
              <TabsTrigger value="alerts" className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4" />
                <span className="hidden sm:inline">Alertas</span>
              </TabsTrigger>
            </TabsList>
            
            <div className="mt-6">
              {children}
            </div>
          </Tabs>
        </div>
      </nav>
    </div>
  )
}

// Componente Dashboard
const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBankroll: 1250.00,
    monthlyProfit: 185.50,
    winRate: 68.5,
    totalBets: 127,
    activePredictions: 8
  })

  const recentMatches = [
    {
      id: 1,
      homeTeam: 'Manchester City',
      awayTeam: 'Arsenal',
      league: 'Premier League',
      date: '2024-01-15T15:00:00Z',
      prediction: { home: 0.45, draw: 0.25, away: 0.30 },
      bestBet: 'home',
      confidence: 0.78,
      odds: { home: 2.10, draw: 3.40, away: 3.20 }
    },
    {
      id: 2,
      homeTeam: 'Real Madrid',
      awayTeam: 'Barcelona',
      league: 'La Liga',
      date: '2024-01-16T20:00:00Z',
      prediction: { home: 0.40, draw: 0.30, away: 0.30 },
      bestBet: 'draw',
      confidence: 0.65,
      odds: { home: 2.25, draw: 3.10, away: 3.00 }
    }
  ]

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Banca Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {stats.totalBankroll.toFixed(2)}</div>
            <div className="text-xs opacity-80">+12.5% este mês</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Lucro Mensal</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {stats.monthlyProfit.toFixed(2)}</div>
            <div className="text-xs opacity-80">ROI: 17.4%</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Acerto</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.winRate}%</div>
            <div className="text-xs opacity-80">{stats.totalBets} apostas</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Previsões Ativas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activePredictions}</div>
            <div className="text-xs text-muted-foreground">Próximas 24h</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Value Bets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">3</div>
            <div className="text-xs text-muted-foreground">Oportunidades</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Predictions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="w-5 h-5" />
            <span>Previsões Recentes</span>
          </CardTitle>
          <CardDescription>
            Jogos com maior potencial de value betting
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentMatches.map((match) => (
              <div key={match.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center space-x-4">
                    <div className="text-sm font-medium">
                      {match.homeTeam} vs {match.awayTeam}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {match.league}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {new Date(match.date).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">Melhor Aposta</div>
                    <Badge variant={match.bestBet === 'home' ? 'default' : match.bestBet === 'draw' ? 'secondary' : 'outline'}>
                      {match.bestBet === 'home' ? 'Casa' : match.bestBet === 'draw' ? 'Empate' : 'Fora'}
                    </Badge>
                  </div>

                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">Confiança</div>
                    <div className="text-sm font-medium">
                      {(match.confidence * 100).toFixed(0)}%
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">Odds</div>
                    <div className="text-sm font-medium">
                      {match.odds[match.bestBet].toFixed(2)}
                    </div>
                  </div>

                  <Button size="sm" variant="outline">
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Brain className="w-5 h-5 text-blue-600" />
              <span>Gerar Previsões</span>
            </CardTitle>
            <CardDescription>
              Analise jogos futuros com IA
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <DollarSign className="w-5 h-5 text-green-600" />
              <span>Gestão de Banca</span>
            </CardTitle>
            <CardDescription>
              Configure sua estratégia de apostas
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <BookOpen className="w-5 h-5 text-purple-600" />
              <span>Modo Educativo</span>
            </CardTitle>
            <CardDescription>
              Aprenda estratégias de apostas
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}

// Componente Principal da App
function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'predictions':
        return <PredictionsView />
      case 'bankroll':
        return <BankrollView />
      case 'analytics':
        return (
          <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Análises Avançadas</h3>
            <p className="text-muted-foreground">Em desenvolvimento...</p>
          </div>
        )
      case 'education':
        return <EducationView />
      case 'alerts':
        return (
          <div className="text-center py-12">
            <AlertTriangle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Alertas Inteligentes</h3>
            <p className="text-muted-foreground">Em desenvolvimento...</p>
          </div>
        )
      default:
        return <Dashboard />
    }
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  )
}

export default App

