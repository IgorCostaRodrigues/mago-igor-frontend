import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Slider } from '@/components/ui/slider.jsx'
import { Switch } from '@/components/ui/switch.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Shield, 
  Calculator,
  AlertTriangle,
  Settings,
  BarChart3,
  PieChart,
  Target,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Cell } from 'recharts'

const BankrollView = () => {
  const [bankrollData, setBankrollData] = useState({
    initialBankroll: 1000.00,
    currentBankroll: 1250.00,
    strategy: 'flat_stake',
    flatStakePercentage: 2.0,
    kellyFraction: 0.25,
    maxBetPercentage: 5.0,
    dailyLossLimit: 10.0,
    weeklyLossLimit: 20.0,
    monthlyLossLimit: 30.0,
    dailyBetLimit: 10,
    sessionTimeLimit: 120,
    totalBets: 127,
    winningBets: 87,
    totalStaked: 2540.00,
    totalProfit: 185.50,
    roi: 7.3
  })

  const [suggestedStake, setSuggestedStake] = useState({
    probability: 0.65,
    odds: 2.10,
    calculatedStake: 0,
    strategy: 'flat_stake'
  })

  // Dados históricos da banca (mock)
  const bankrollHistory = [
    { date: '01/12', value: 1000 },
    { date: '05/12', value: 1050 },
    { date: '10/12', value: 980 },
    { date: '15/12', value: 1120 },
    { date: '20/12', value: 1180 },
    { date: '25/12', value: 1150 },
    { date: '30/12', value: 1200 },
    { date: '05/01', value: 1250 }
  ]

  // Distribuição de apostas por resultado
  const betDistribution = [
    { name: 'Vitórias', value: bankrollData.winningBets, color: '#10B981' },
    { name: 'Derrotas', value: bankrollData.totalBets - bankrollData.winningBets, color: '#EF4444' }
  ]

  const calculateSuggestedStake = () => {
    const { probability, odds, strategy } = suggestedStake
    let calculatedStake = 0

    if (strategy === 'flat_stake') {
      calculatedStake = bankrollData.currentBankroll * (bankrollData.flatStakePercentage / 100)
    } else if (strategy === 'kelly_criterion') {
      const b = odds - 1
      const p = probability
      const q = 1 - p
      
      if (b > 0 && p > 0) {
        let kellyFraction = (b * p - q) / b
        kellyFraction = kellyFraction * bankrollData.kellyFraction
        const maxFraction = bankrollData.maxBetPercentage / 100
        kellyFraction = Math.min(Math.max(kellyFraction, 0), maxFraction)
        calculatedStake = bankrollData.currentBankroll * kellyFraction
      }
    }

    setSuggestedStake(prev => ({ ...prev, calculatedStake }))
  }

  useEffect(() => {
    calculateSuggestedStake()
  }, [suggestedStake.probability, suggestedStake.odds, suggestedStake.strategy, bankrollData])

  const updateBankrollSettings = (field, value) => {
    setBankrollData(prev => ({ ...prev, [field]: value }))
  }

  const getWinRate = () => {
    return bankrollData.totalBets > 0 ? (bankrollData.winningBets / bankrollData.totalBets) * 100 : 0
  }

  const getRiskLevel = () => {
    const roi = bankrollData.roi
    if (roi > 10) return { level: 'Baixo', color: 'text-green-600', bg: 'bg-green-100' }
    if (roi > 0) return { level: 'Médio', color: 'text-yellow-600', bg: 'bg-yellow-100' }
    return { level: 'Alto', color: 'text-red-600', bg: 'bg-red-100' }
  }

  const riskLevel = getRiskLevel()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold flex items-center space-x-2">
            <DollarSign className="w-6 h-6 text-green-600" />
            <span>Gestão de Banca</span>
          </h2>
          <p className="text-muted-foreground">
            Controle inteligente da sua estratégia de apostas
          </p>
        </div>
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${riskLevel.bg} ${riskLevel.color}`}>
          Risco: {riskLevel.level}
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Banca Atual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              R$ {bankrollData.currentBankroll.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground">
              {bankrollData.currentBankroll > bankrollData.initialBankroll ? '+' : ''}
              {((bankrollData.currentBankroll - bankrollData.initialBankroll) / bankrollData.initialBankroll * 100).toFixed(1)}% 
              do inicial
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">ROI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${bankrollData.roi > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {bankrollData.roi.toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground">
              Lucro: R$ {bankrollData.totalProfit.toFixed(2)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Acerto</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {getWinRate().toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground">
              {bankrollData.winningBets}/{bankrollData.totalBets} apostas
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Apostado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              R$ {bankrollData.totalStaked.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground">
              Média: R$ {(bankrollData.totalStaked / bankrollData.totalBets).toFixed(2)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="calculator">Calculadora</TabsTrigger>
          <TabsTrigger value="settings">Configurações</TabsTrigger>
          <TabsTrigger value="limits">Limites</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Gráfico de Evolução da Banca */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Evolução da Banca</span>
                </CardTitle>
                <CardDescription>Últimos 30 dias</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={bankrollHistory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`R$ ${value}`, 'Banca']} />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#10B981" 
                      strokeWidth={2}
                      dot={{ fill: '#10B981' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Distribuição de Resultados */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <PieChart className="w-5 h-5" />
                  <span>Distribuição de Resultados</span>
                </CardTitle>
                <CardDescription>Vitórias vs Derrotas</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <RechartsPieChart>
                    <Pie
                      data={betDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {betDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
                <div className="flex justify-center space-x-4 mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Vitórias ({bankrollData.winningBets})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm">Derrotas ({bankrollData.totalBets - bankrollData.winningBets})</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="calculator" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calculator className="w-5 h-5" />
                <span>Calculadora de Stake</span>
              </CardTitle>
              <CardDescription>
                Calcule o valor ideal para sua próxima aposta
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="probability">Probabilidade (%)</Label>
                  <Input
                    id="probability"
                    type="number"
                    min="0"
                    max="100"
                    value={(suggestedStake.probability * 100).toFixed(0)}
                    onChange={(e) => setSuggestedStake(prev => ({ 
                      ...prev, 
                      probability: parseFloat(e.target.value) / 100 
                    }))}
                  />
                </div>
                <div>
                  <Label htmlFor="odds">Odds</Label>
                  <Input
                    id="odds"
                    type="number"
                    min="1"
                    step="0.01"
                    value={suggestedStake.odds}
                    onChange={(e) => setSuggestedStake(prev => ({ 
                      ...prev, 
                      odds: parseFloat(e.target.value) 
                    }))}
                  />
                </div>
                <div>
                  <Label htmlFor="strategy">Estratégia</Label>
                  <Select 
                    value={suggestedStake.strategy} 
                    onValueChange={(value) => setSuggestedStake(prev => ({ ...prev, strategy: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="flat_stake">Flat Stake</SelectItem>
                      <SelectItem value="kelly_criterion">Kelly Criterion</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Valor Sugerido</div>
                  <div className="text-3xl font-bold text-green-600">
                    R$ {suggestedStake.calculatedStake.toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {((suggestedStake.calculatedStake / bankrollData.currentBankroll) * 100).toFixed(1)}% da banca
                  </div>
                </div>
              </div>

              <div className="text-sm text-muted-foreground">
                <p>
                  <strong>Flat Stake:</strong> Percentual fixo da banca ({bankrollData.flatStakePercentage}%)
                </p>
                <p>
                  <strong>Kelly Criterion:</strong> Baseado na probabilidade e odds, com fração de segurança ({(bankrollData.kellyFraction * 100).toFixed(0)}%)
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Configurações de Estratégia</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Estratégia Principal</Label>
                <Select 
                  value={bankrollData.strategy} 
                  onValueChange={(value) => updateBankrollSettings('strategy', value)}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="flat_stake">Flat Stake</SelectItem>
                    <SelectItem value="kelly_criterion">Kelly Criterion</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Percentual Flat Stake: {bankrollData.flatStakePercentage}%</Label>
                <Slider
                  value={[bankrollData.flatStakePercentage]}
                  onValueChange={(value) => updateBankrollSettings('flatStakePercentage', value[0])}
                  max={10}
                  min={0.5}
                  step={0.1}
                  className="mt-2"
                />
              </div>

              <div>
                <Label>Fração Kelly: {(bankrollData.kellyFraction * 100).toFixed(0)}%</Label>
                <Slider
                  value={[bankrollData.kellyFraction * 100]}
                  onValueChange={(value) => updateBankrollSettings('kellyFraction', value[0] / 100)}
                  max={100}
                  min={10}
                  step={5}
                  className="mt-2"
                />
              </div>

              <div>
                <Label>Máximo por Aposta: {bankrollData.maxBetPercentage}%</Label>
                <Slider
                  value={[bankrollData.maxBetPercentage]}
                  onValueChange={(value) => updateBankrollSettings('maxBetPercentage', value[0])}
                  max={20}
                  min={1}
                  step={0.5}
                  className="mt-2"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="limits" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Limites de Segurança</span>
              </CardTitle>
              <CardDescription>
                Configure limites para apostar com responsabilidade
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="dailyLoss">Limite Perda Diária (%)</Label>
                  <Input
                    id="dailyLoss"
                    type="number"
                    value={bankrollData.dailyLossLimit}
                    onChange={(e) => updateBankrollSettings('dailyLossLimit', parseFloat(e.target.value))}
                  />
                </div>
                <div>
                  <Label htmlFor="weeklyLoss">Limite Perda Semanal (%)</Label>
                  <Input
                    id="weeklyLoss"
                    type="number"
                    value={bankrollData.weeklyLossLimit}
                    onChange={(e) => updateBankrollSettings('weeklyLossLimit', parseFloat(e.target.value))}
                  />
                </div>
                <div>
                  <Label htmlFor="monthlyLoss">Limite Perda Mensal (%)</Label>
                  <Input
                    id="monthlyLoss"
                    type="number"
                    value={bankrollData.monthlyLossLimit}
                    onChange={(e) => updateBankrollSettings('monthlyLossLimit', parseFloat(e.target.value))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dailyBets">Limite Apostas Diárias</Label>
                  <Input
                    id="dailyBets"
                    type="number"
                    value={bankrollData.dailyBetLimit}
                    onChange={(e) => updateBankrollSettings('dailyBetLimit', parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label htmlFor="sessionTime">Tempo Limite Sessão (min)</Label>
                  <Input
                    id="sessionTime"
                    type="number"
                    value={bankrollData.sessionTimeLimit}
                    onChange={(e) => updateBankrollSettings('sessionTimeLimit', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 p-4 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-800 dark:text-yellow-200">
                      Lembre-se
                    </h4>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                      Estes limites são para sua proteção. Aposte sempre com responsabilidade e dentro de suas possibilidades financeiras.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default BankrollView

