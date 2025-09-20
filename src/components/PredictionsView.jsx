import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { 
  Brain, 
  TrendingUp, 
  Target, 
  Calendar,
  Filter,
  Search,
  Star,
  AlertCircle,
  CheckCircle
} from 'lucide-react'

const PredictionsView = () => {
  const [predictions, setPredictions] = useState([])
  const [filteredPredictions, setFilteredPredictions] = useState([])
  const [filters, setFilters] = useState({
    league: 'all',
    confidence: 'all',
    search: ''
  })
  const [loading, setLoading] = useState(true)

  // Mock data - em produção viria da API
  const mockPredictions = [
    {
      id: 1,
      homeTeam: 'Manchester City',
      awayTeam: 'Arsenal',
      league: 'Premier League',
      date: '2024-01-15T15:00:00Z',
      prediction: { home: 0.45, draw: 0.25, away: 0.30 },
      bestBet: 'home',
      confidence: 0.78,
      odds: { home: 2.10, draw: 3.40, away: 3.20 },
      expectedValue: 0.145,
      suggestedStake: 25.50,
      modelUsed: 'Poisson + Logística',
      status: 'active'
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
      odds: { home: 2.25, draw: 3.10, away: 3.00 },
      expectedValue: 0.093,
      suggestedStake: 18.75,
      modelUsed: 'Ensemble',
      status: 'active'
    },
    {
      id: 3,
      homeTeam: 'Bayern Munich',
      awayTeam: 'Borussia Dortmund',
      league: 'Bundesliga',
      date: '2024-01-17T18:30:00Z',
      prediction: { home: 0.55, draw: 0.25, away: 0.20 },
      bestBet: 'home',
      confidence: 0.82,
      odds: { home: 1.85, draw: 3.50, away: 4.20 },
      expectedValue: 0.018,
      suggestedStake: 0,
      modelUsed: 'Bayesiano',
      status: 'low_value'
    },
    {
      id: 4,
      homeTeam: 'Juventus',
      awayTeam: 'Inter Milan',
      league: 'Serie A',
      date: '2024-01-18T19:45:00Z',
      prediction: { home: 0.35, draw: 0.35, away: 0.30 },
      bestBet: 'away',
      confidence: 0.72,
      odds: { home: 2.80, draw: 2.90, away: 2.60 },
      expectedValue: 0.078,
      suggestedStake: 15.25,
      modelUsed: 'Poisson',
      status: 'active'
    }
  ]

  useEffect(() => {
    // Simular carregamento de dados
    setTimeout(() => {
      setPredictions(mockPredictions)
      setFilteredPredictions(mockPredictions)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    // Aplicar filtros
    let filtered = predictions

    if (filters.league !== 'all') {
      filtered = filtered.filter(p => p.league === filters.league)
    }

    if (filters.confidence !== 'all') {
      const minConfidence = parseFloat(filters.confidence)
      filtered = filtered.filter(p => p.confidence >= minConfidence)
    }

    if (filters.search) {
      filtered = filtered.filter(p => 
        p.homeTeam.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.awayTeam.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.league.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    setFilteredPredictions(filtered)
  }, [filters, predictions])

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return 'text-green-600'
    if (confidence >= 0.7) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getStatusBadge = (status, expectedValue) => {
    if (status === 'active' && expectedValue > 0.1) {
      return <Badge className="bg-green-500 text-white">Alto Value</Badge>
    }
    if (status === 'active' && expectedValue > 0.05) {
      return <Badge className="bg-blue-500 text-white">Value</Badge>
    }
    if (status === 'low_value') {
      return <Badge variant="outline">Baixo Value</Badge>
    }
    return <Badge variant="secondary">Ativo</Badge>
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <Brain className="w-12 h-12 text-blue-600 animate-pulse mx-auto mb-4" />
            <p className="text-muted-foreground">Carregando previsões...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold flex items-center space-x-2">
            <Brain className="w-6 h-6 text-blue-600" />
            <span>Previsões Inteligentes</span>
          </h2>
          <p className="text-muted-foreground">
            Análises baseadas em modelos de machine learning
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Target className="w-4 h-4 mr-2" />
          Gerar Novas Previsões
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="w-5 h-5" />
            <span>Filtros</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
              <Input
                placeholder="Buscar equipes..."
                value={filters.search}
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                className="pl-10"
              />
            </div>
            
            <Select value={filters.league} onValueChange={(value) => setFilters({...filters, league: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Liga" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Ligas</SelectItem>
                <SelectItem value="Premier League">Premier League</SelectItem>
                <SelectItem value="La Liga">La Liga</SelectItem>
                <SelectItem value="Bundesliga">Bundesliga</SelectItem>
                <SelectItem value="Serie A">Serie A</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filters.confidence} onValueChange={(value) => setFilters({...filters, confidence: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Confiança" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="0.8">Alta (80%+)</SelectItem>
                <SelectItem value="0.7">Média (70%+)</SelectItem>
                <SelectItem value="0.6">Baixa (60%+)</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={() => setFilters({league: 'all', confidence: 'all', search: ''})}>
              Limpar Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Predictions List */}
      <div className="space-y-4">
        {filteredPredictions.map((prediction) => (
          <Card key={prediction.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                {/* Match Info */}
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h3 className="text-lg font-semibold">
                      {prediction.homeTeam} vs {prediction.awayTeam}
                    </h3>
                    <Badge variant="outline">{prediction.league}</Badge>
                    {getStatusBadge(prediction.status, prediction.expectedValue)}
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(prediction.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Brain className="w-4 h-4" />
                      <span>{prediction.modelUsed}</span>
                    </div>
                  </div>
                </div>

                {/* Prediction Details */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                  {/* Probabilities */}
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-2">Probabilidades</div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>Casa:</span>
                        <span className="font-medium">{(prediction.prediction.home * 100).toFixed(0)}%</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span>Empate:</span>
                        <span className="font-medium">{(prediction.prediction.draw * 100).toFixed(0)}%</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span>Fora:</span>
                        <span className="font-medium">{(prediction.prediction.away * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Best Bet */}
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-2">Melhor Aposta</div>
                    <Badge variant={prediction.bestBet === 'home' ? 'default' : prediction.bestBet === 'draw' ? 'secondary' : 'outline'} className="mb-1">
                      {prediction.bestBet === 'home' ? 'Casa' : prediction.bestBet === 'draw' ? 'Empate' : 'Fora'}
                    </Badge>
                    <div className="text-sm font-medium">
                      {prediction.odds[prediction.bestBet].toFixed(2)}
                    </div>
                  </div>

                  {/* Confidence */}
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-2">Confiança</div>
                    <div className={`text-lg font-bold ${getConfidenceColor(prediction.confidence)}`}>
                      {(prediction.confidence * 100).toFixed(0)}%
                    </div>
                    <Progress value={prediction.confidence * 100} className="h-2 mt-1" />
                  </div>

                  {/* Expected Value */}
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-2">Value</div>
                    <div className={`text-lg font-bold ${prediction.expectedValue > 0.05 ? 'text-green-600' : 'text-red-600'}`}>
                      {(prediction.expectedValue * 100).toFixed(1)}%
                    </div>
                    {prediction.suggestedStake > 0 && (
                      <div className="text-xs text-muted-foreground mt-1">
                        Sugestão: R$ {prediction.suggestedStake.toFixed(2)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col space-y-2 lg:ml-4">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Ver Análise
                  </Button>
                  {prediction.suggestedStake > 0 && (
                    <Button size="sm" variant="outline" className="text-green-600 border-green-600 hover:bg-green-50">
                      <Star className="w-4 h-4 mr-1" />
                      Apostar
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPredictions.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Nenhuma previsão encontrada</h3>
            <p className="text-muted-foreground">
              Tente ajustar os filtros ou gerar novas previsões
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default PredictionsView

