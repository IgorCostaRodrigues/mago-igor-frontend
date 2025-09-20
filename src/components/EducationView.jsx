import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  BookOpen, 
  GraduationCap,
  Target,
  Shield,
  TrendingUp,
  Calculator,
  Brain,
  AlertTriangle,
  CheckCircle,
  Play,
  Pause,
  RotateCcw,
  Award,
  Clock,
  Users
} from 'lucide-react'

const EducationView = () => {
  const [currentLesson, setCurrentLesson] = useState(null)
  const [userProgress, setUserProgress] = useState({
    completedLessons: [],
    totalPoints: 0,
    currentStreak: 0,
    achievements: []
  })
  const [simulatorState, setSimulatorState] = useState({
    bankroll: 1000,
    betsPlaced: 0,
    winRate: 0,
    roi: 0,
    isRunning: false
  })

  // Conteúdo educativo baseado em especialistas
  const educationalContent = {
    fundamentals: [
      {
        id: 'intro-value-betting',
        title: 'Introdução ao Value Betting',
        author: 'Baseado em Joseph Buchdahl',
        duration: '15 min',
        difficulty: 'Iniciante',
        points: 100,
        description: 'Aprenda os conceitos fundamentais do value betting e como identificar apostas com valor esperado positivo.',
        content: `
          <h3>O que é Value Betting?</h3>
          <p>Value betting é a estratégia fundamental para apostas lucrativas a longo prazo. Segundo Joseph Buchdahl, autor de "Fixed Odds Sports Betting", uma aposta tem valor quando a probabilidade real de um evento é maior que a probabilidade implícita nas odds oferecidas.</p>
          
          <h4>Fórmula do Value</h4>
          <p><strong>Value = (Probabilidade Real × Odds) - 1</strong></p>
          
          <h4>Exemplo Prático</h4>
          <p>Se você acredita que uma equipe tem 60% de chance de vencer (0.6), mas as odds são 2.00 (probabilidade implícita de 50%), então:</p>
          <p>Value = (0.6 × 2.00) - 1 = 0.20 ou 20%</p>
          
          <h4>Princípios Fundamentais</h4>
          <ul>
            <li>Foque no valor, não no resultado individual</li>
            <li>Mantenha registros detalhados de todas as apostas</li>
            <li>Seja paciente - o value betting é uma estratégia de longo prazo</li>
            <li>Nunca aposte sem calcular o valor esperado</li>
          </ul>
        `,
        quiz: [
          {
            question: 'Uma aposta tem valor quando:',
            options: [
              'As odds são altas',
              'A probabilidade real é maior que a implícita nas odds',
              'A equipe é favorita',
              'O jogo é importante'
            ],
            correct: 1
          }
        ]
      },
      {
        id: 'bankroll-management',
        title: 'Gestão de Banca Profissional',
        author: 'Baseado em Bruce House',
        duration: '20 min',
        difficulty: 'Intermediário',
        points: 150,
        description: 'Domine as técnicas de gestão de banca para proteger seu capital e maximizar crescimento.',
        content: `
          <h3>A Importância da Gestão de Banca</h3>
          <p>Bruce House, em "Professional Gambling", enfatiza que a gestão de banca é mais importante que a seleção de apostas. Mesmo com 60% de acerto, você pode quebrar com má gestão.</p>
          
          <h4>Estratégias de Stake</h4>
          
          <h5>1. Flat Stake (Stake Fixo)</h5>
          <p>Aposte sempre o mesmo percentual da banca (1-3%).</p>
          <p><strong>Vantagens:</strong> Simples, controla risco</p>
          <p><strong>Desvantagens:</strong> Crescimento mais lento</p>
          
          <h5>2. Kelly Criterion</h5>
          <p>Fórmula: f = (bp - q) / b</p>
          <p>Onde: f = fração da banca, b = odds - 1, p = probabilidade de ganhar, q = probabilidade de perder</p>
          
          <h4>Regras de Ouro</h4>
          <ul>
            <li>Nunca aposte mais de 5% da banca em uma única aposta</li>
            <li>Defina limites de perda diária (10%) e semanal (20%)</li>
            <li>Reavalie sua banca semanalmente</li>
            <li>Pare de apostar após atingir limites de perda</li>
          </ul>
        `,
        quiz: [
          {
            question: 'Qual o percentual máximo recomendado por aposta?',
            options: ['10%', '5%', '15%', '1%'],
            correct: 1
          }
        ]
      },
      {
        id: 'psychology-betting',
        title: 'Psicologia das Apostas',
        author: 'Baseado em Adam Kucharski',
        duration: '18 min',
        difficulty: 'Intermediário',
        points: 120,
        description: 'Entenda os vieses cognitivos que afetam apostadores e como superá-los.',
        content: `
          <h3>A Mente do Apostador</h3>
          <p>Adam Kucharski, em "The Perfect Bet", explora como nossa psicologia pode sabotar estratégias racionais de apostas.</p>
          
          <h4>Principais Vieses Cognitivos</h4>
          
          <h5>1. Falácia do Apostador</h5>
          <p>Acreditar que resultados passados afetam probabilidades futuras independentes.</p>
          <p><strong>Exemplo:</strong> "Saiu cara 5 vezes, agora vai sair coroa"</p>
          
          <h5>2. Overconfidence Bias</h5>
          <p>Superestimar nossa capacidade de prever resultados.</p>
          <p><strong>Solução:</strong> Mantenha registros e analise sua taxa de acerto real</p>
          
          <h5>3. Loss Aversion</h5>
          <p>Sentir perdas mais intensamente que ganhos equivalentes.</p>
          <p><strong>Impacto:</strong> Pode levar a apostas de recuperação perigosas</p>
          
          <h4>Estratégias de Controle Mental</h4>
          <ul>
            <li>Mantenha um diário de apostas com emoções</li>
            <li>Defina regras rígidas e siga-as sempre</li>
            <li>Faça pausas regulares</li>
            <li>Nunca aposte sob influência emocional</li>
            <li>Celebre o processo, não apenas resultados</li>
          </ul>
        `,
        quiz: [
          {
            question: 'A falácia do apostador é:',
            options: [
              'Apostar muito dinheiro',
              'Acreditar que resultados passados afetam eventos independentes',
              'Não calcular probabilidades',
              'Apostar em muitos jogos'
            ],
            correct: 1
          }
        ]
      }
    ],
    advanced: [
      {
        id: 'statistical-models',
        title: 'Modelos Estatísticos Avançados',
        author: 'Baseado em análise quantitativa',
        duration: '25 min',
        difficulty: 'Avançado',
        points: 200,
        description: 'Aprenda sobre modelos Poisson, regressão logística e análise bayesiana.',
        content: `
          <h3>Modelos Matemáticos para Apostas</h3>
          
          <h4>1. Distribuição de Poisson</h4>
          <p>Ideal para prever número de gols em partidas de futebol.</p>
          <p><strong>Fórmula:</strong> P(x) = (λ^x × e^-λ) / x!</p>
          <p>Onde λ é a média de gols esperados</p>
          
          <h4>2. Regressão Logística</h4>
          <p>Usado para prever probabilidades de vitória/derrota.</p>
          <p>Considera múltiplas variáveis: forma recente, confrontos diretos, local do jogo</p>
          
          <h4>3. Análise Bayesiana</h4>
          <p>Atualiza probabilidades com novas informações.</p>
          <p>P(A|B) = P(B|A) × P(A) / P(B)</p>
          
          <h4>Implementação Prática</h4>
          <ul>
            <li>Colete dados históricos consistentes</li>
            <li>Teste modelos com dados passados (backtesting)</li>
            <li>Combine múltiplos modelos para maior precisão</li>
            <li>Ajuste parâmetros regularmente</li>
          </ul>
        `,
        quiz: [
          {
            question: 'A distribuição de Poisson é mais adequada para:',
            options: [
              'Prever vencedor da partida',
              'Calcular número de gols',
              'Analisar odds',
              'Gestão de banca'
            ],
            correct: 1
          }
        ]
      }
    ],
    responsible: [
      {
        id: 'responsible-gambling',
        title: 'Apostas Responsáveis',
        author: 'Diretrizes de Jogo Responsável',
        duration: '12 min',
        difficulty: 'Essencial',
        points: 80,
        description: 'Aprenda a apostar de forma saudável e responsável.',
        content: `
          <h3>Princípios do Jogo Responsável</h3>
          
          <h4>Sinais de Alerta</h4>
          <ul>
            <li>Apostar mais do que pode perder</li>
            <li>Perseguir perdas com apostas maiores</li>
            <li>Mentir sobre apostas para família/amigos</li>
            <li>Apostar para escapar de problemas</li>
            <li>Negligenciar responsabilidades por apostas</li>
          </ul>
          
          <h4>Ferramentas de Proteção</h4>
          <ul>
            <li><strong>Limites de Depósito:</strong> Máximo por dia/semana/mês</li>
            <li><strong>Limites de Tempo:</strong> Máximo de horas por sessão</li>
            <li><strong>Limites de Perda:</strong> Pare ao atingir limite</li>
            <li><strong>Auto-exclusão:</strong> Bloqueio temporário ou permanente</li>
          </ul>
          
          <h4>Dicas Práticas</h4>
          <ul>
            <li>Aposte apenas dinheiro que pode perder</li>
            <li>Veja apostas como entretenimento, não investimento</li>
            <li>Mantenha hobbies e atividades fora das apostas</li>
            <li>Procure ajuda se perder controle</li>
          </ul>
          
          <h4>Recursos de Ajuda</h4>
          <p><strong>Jogadores Anônimos:</strong> www.jogadoresanonimos.org.br</p>
          <p><strong>CVV:</strong> 188 (24h gratuito)</p>
        `,
        quiz: [
          {
            question: 'Um sinal de problema com apostas é:',
            options: [
              'Apostar 1% da renda',
              'Manter registros de apostas',
              'Perseguir perdas com apostas maiores',
              'Definir limites'
            ],
            correct: 2
          }
        ]
      }
    ]
  }

  const achievements = [
    { id: 'first_lesson', name: 'Primeiro Passo', description: 'Complete sua primeira lição', icon: '🎓' },
    { id: 'value_master', name: 'Mestre do Value', description: 'Complete todas as lições de value betting', icon: '💎' },
    { id: 'responsible_player', name: 'Jogador Responsável', description: 'Complete lições de jogo responsável', icon: '🛡️' },
    { id: 'streak_7', name: 'Dedicado', description: 'Estude por 7 dias consecutivos', icon: '🔥' },
    { id: 'quiz_master', name: 'Expert em Quizzes', description: 'Acerte 90% dos quizzes', icon: '🧠' }
  ]

  const startLesson = (lesson) => {
    setCurrentLesson(lesson)
  }

  const completeLesson = (lessonId) => {
    if (!userProgress.completedLessons.includes(lessonId)) {
      const lesson = findLessonById(lessonId)
      setUserProgress(prev => ({
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        totalPoints: prev.totalPoints + lesson.points
      }))
    }
  }

  const findLessonById = (id) => {
    const allLessons = [
      ...educationalContent.fundamentals,
      ...educationalContent.advanced,
      ...educationalContent.responsible
    ]
    return allLessons.find(lesson => lesson.id === id)
  }

  const startSimulator = () => {
    setSimulatorState(prev => ({ ...prev, isRunning: true }))
    // Simular apostas
    const interval = setInterval(() => {
      setSimulatorState(prev => {
        if (!prev.isRunning) {
          clearInterval(interval)
          return prev
        }
        
        const newBet = Math.random() > 0.4 // 60% win rate
        const stake = prev.bankroll * 0.02 // 2% stake
        const newBankroll = newBet ? prev.bankroll + stake : prev.bankroll - stake
        const newBetsPlaced = prev.betsPlaced + 1
        const newWinRate = newBet ? 
          ((prev.winRate * prev.betsPlaced) + 1) / newBetsPlaced :
          (prev.winRate * prev.betsPlaced) / newBetsPlaced
        
        return {
          ...prev,
          bankroll: Math.max(0, newBankroll),
          betsPlaced: newBetsPlaced,
          winRate: newWinRate,
          roi: ((newBankroll - 1000) / 1000) * 100
        }
      })
    }, 1000)
  }

  const stopSimulator = () => {
    setSimulatorState(prev => ({ ...prev, isRunning: false }))
  }

  const resetSimulator = () => {
    setSimulatorState({
      bankroll: 1000,
      betsPlaced: 0,
      winRate: 0,
      roi: 0,
      isRunning: false
    })
  }

  const LessonCard = ({ lesson, category }) => (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="text-lg">{lesson.title}</CardTitle>
            <CardDescription className="mt-1">
              {lesson.author} • {lesson.duration}
            </CardDescription>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <Badge variant={lesson.difficulty === 'Iniciante' ? 'default' : 
                           lesson.difficulty === 'Intermediário' ? 'secondary' : 'outline'}>
              {lesson.difficulty}
            </Badge>
            <div className="text-sm text-muted-foreground">
              {lesson.points} pts
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          {lesson.description}
        </p>
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            {userProgress.completedLessons.includes(lesson.id) ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <Clock className="w-5 h-5 text-muted-foreground" />
            )}
            <span className="text-sm">
              {userProgress.completedLessons.includes(lesson.id) ? 'Concluída' : 'Não iniciada'}
            </span>
          </div>
          <Button 
            size="sm" 
            onClick={() => startLesson(lesson)}
            variant={userProgress.completedLessons.includes(lesson.id) ? 'outline' : 'default'}
          >
            {userProgress.completedLessons.includes(lesson.id) ? 'Revisar' : 'Iniciar'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold flex items-center space-x-2">
            <GraduationCap className="w-6 h-6 text-blue-600" />
            <span>Modo Educativo</span>
          </h2>
          <p className="text-muted-foreground">
            Aprenda estratégias profissionais de apostas esportivas
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{userProgress.totalPoints}</div>
            <div className="text-xs text-muted-foreground">Pontos</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{userProgress.completedLessons.length}</div>
            <div className="text-xs text-muted-foreground">Lições</div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="lessons" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="lessons">Lições</TabsTrigger>
          <TabsTrigger value="simulator">Simulador</TabsTrigger>
          <TabsTrigger value="progress">Progresso</TabsTrigger>
        </TabsList>

        <TabsContent value="lessons" className="space-y-6">
          {/* Fundamentals */}
          <div>
            <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
              <BookOpen className="w-5 h-5" />
              <span>Fundamentos</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {educationalContent.fundamentals.map(lesson => (
                <LessonCard key={lesson.id} lesson={lesson} category="fundamentals" />
              ))}
            </div>
          </div>

          {/* Advanced */}
          <div>
            <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
              <Brain className="w-5 h-5" />
              <span>Avançado</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {educationalContent.advanced.map(lesson => (
                <LessonCard key={lesson.id} lesson={lesson} category="advanced" />
              ))}
            </div>
          </div>

          {/* Responsible Gaming */}
          <div>
            <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
              <Shield className="w-5 h-5" />
              <span>Jogo Responsável</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {educationalContent.responsible.map(lesson => (
                <LessonCard key={lesson.id} lesson={lesson} category="responsible" />
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="simulator" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5" />
                <span>Simulador de Apostas</span>
              </CardTitle>
              <CardDescription>
                Pratique estratégias sem risco financeiro
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">R$ {simulatorState.bankroll.toFixed(2)}</div>
                  <div className="text-sm text-muted-foreground">Banca</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{simulatorState.betsPlaced}</div>
                  <div className="text-sm text-muted-foreground">Apostas</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{(simulatorState.winRate * 100).toFixed(1)}%</div>
                  <div className="text-sm text-muted-foreground">Taxa Acerto</div>
                </div>
                <div className="text-center">
                  <div className={`text-2xl font-bold ${simulatorState.roi >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {simulatorState.roi.toFixed(1)}%
                  </div>
                  <div className="text-sm text-muted-foreground">ROI</div>
                </div>
              </div>

              <div className="flex justify-center space-x-2">
                <Button 
                  onClick={startSimulator} 
                  disabled={simulatorState.isRunning}
                  className="flex items-center space-x-2"
                >
                  <Play className="w-4 h-4" />
                  <span>Iniciar</span>
                </Button>
                <Button 
                  onClick={stopSimulator} 
                  disabled={!simulatorState.isRunning}
                  variant="outline"
                  className="flex items-center space-x-2"
                >
                  <Pause className="w-4 h-4" />
                  <span>Parar</span>
                </Button>
                <Button 
                  onClick={resetSimulator}
                  variant="outline"
                  className="flex items-center space-x-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </Button>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 p-4 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-800 dark:text-yellow-200">
                      Simulação Educativa
                    </h4>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                      Este simulador usa dados fictícios para fins educacionais. Resultados reais podem variar significativamente.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="progress" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Progress Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Seu Progresso</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Lições Concluídas</span>
                    <span>{userProgress.completedLessons.length}/6</span>
                  </div>
                  <Progress value={(userProgress.completedLessons.length / 6) * 100} />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{userProgress.totalPoints}</div>
                    <div className="text-sm text-muted-foreground">Total de Pontos</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{userProgress.currentStreak}</div>
                    <div className="text-sm text-muted-foreground">Dias Consecutivos</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5" />
                  <span>Conquistas</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map(achievement => (
                    <div key={achievement.id} className="flex items-center space-x-3 p-2 rounded-lg bg-slate-50 dark:bg-slate-800">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <div className="font-medium">{achievement.name}</div>
                        <div className="text-sm text-muted-foreground">{achievement.description}</div>
                      </div>
                      {userProgress.achievements.includes(achievement.id) ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <div className="w-5 h-5 border-2 border-muted-foreground rounded-full" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Lesson Modal */}
      {currentLesson && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold">{currentLesson.title}</h2>
                  <p className="text-muted-foreground">{currentLesson.author}</p>
                </div>
                <Button variant="outline" onClick={() => setCurrentLesson(null)}>
                  Fechar
                </Button>
              </div>
              
              <div className="prose dark:prose-invert max-w-none">
                <div dangerouslySetInnerHTML={{ __html: currentLesson.content }} />
              </div>

              <div className="mt-6 pt-6 border-t">
                <Button 
                  onClick={() => {
                    completeLesson(currentLesson.id)
                    setCurrentLesson(null)
                  }}
                  className="w-full"
                >
                  Marcar como Concluída (+{currentLesson.points} pontos)
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default EducationView

