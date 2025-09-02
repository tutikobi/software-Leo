# Portal Adm Imóveis Compliance

Sistema de gestão de compliance para administração de imóveis, extraído e recriado a partir do projeto hospedado em https://rozlxvbw.manus.space/#/

## 🚀 Tecnologias Utilizadas

- **React 18.3.1** - Biblioteca para construção da interface
- **Vite** - Build tool e servidor de desenvolvimento
- **Tailwind CSS** - Framework CSS utilitário
- **React Router DOM** - Roteamento da aplicação
- **Recharts** - Biblioteca para gráficos e visualizações
- **Lucide React** - Ícones SVG

## 📁 Estrutura do Projeto

```
compliance-portal/
├── public/                 # Arquivos públicos
├── src/
│   ├── components/         # Componentes reutilizáveis
│   │   ├── Sidebar.jsx    # Barra lateral de navegação
│   │   ├── MetricCard.jsx # Cards de métricas
│   │   ├── ProgressChart.jsx # Gráfico de progresso
│   │   ├── PieChart.jsx   # Gráfico de pizza
│   │   ├── BarChart.jsx   # Gráfico de barras
│   │   └── ActivityList.jsx # Lista de atividades
│   ├── pages/             # Páginas da aplicação
│   │   ├── Dashboard.jsx  # Página principal
│   │   ├── PlanoAcao.jsx  # Plano de ação
│   │   ├── Verificacoes.jsx # Verificações
│   │   ├── Documentos.jsx # Documentos
│   │   ├── Treinamentos.jsx # Treinamentos
│   │   ├── ReputacaoOnline.jsx # Reputação online
│   │   ├── Comunicacao.jsx # Comunicação
│   │   └── Configuracoes.jsx # Configurações
│   ├── hooks/             # Custom hooks (futuro)
│   ├── utils/             # Utilitários (futuro)
│   ├── data/              # Dados mockados (futuro)
│   ├── App.jsx            # Componente principal
│   ├── main.jsx           # Ponto de entrada
│   └── index.css          # Estilos globais
├── assets/                # Assets extraídos do projeto original
│   ├── index-CfJY1Rk3.css # CSS original (minificado)
│   └── index-CDJRxaNi.js  # JavaScript original (minificado)
├── index.html             # HTML principal
├── package.json           # Dependências e scripts
├── vite.config.js         # Configuração do Vite
├── tailwind.config.js     # Configuração do Tailwind
├── postcss.config.js      # Configuração do PostCSS
└── README.md              # Este arquivo
```

## 🎯 Funcionalidades Implementadas

### Dashboard Principal
- **Métricas de Compliance**: Cards com indicadores principais
  - Atividades Concluídas (42/78)
  - Não Conformidades (7)
  - Avaliação Média Google (2.8/5.0)
  - Treinamentos Concluídos (85%)

- **Gráficos e Visualizações**:
  - Progresso do Plano de Ação (gráfico de barras)
  - Distribuição de Avaliações (gráfico de pizza)
  - Não Conformidades por Mês (gráfico de barras)
  - Lista de Atividades Recentes

- **Interface**:
  - Barra de pesquisa
  - Filtro por período
  - Notificações
  - Botão de exportar
  - Perfil do usuário

### Navegação
- Sidebar fixa com menu de navegação
- Roteamento entre diferentes seções
- Badges de notificação nos itens do menu

## 🛠️ Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação
```bash
# Clone ou baixe o projeto
cd compliance-portal

# Instale as dependências
npm install

# Execute o servidor de desenvolvimento
npm run dev

# Acesse http://localhost:3000
```

### Scripts Disponíveis
```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview do build
npm run lint     # Verificação de código
```

## 🎨 Design System

### Cores Principais
- **Cinza 800**: `#1f2937` - Sidebar
- **Cinza 700**: `#374151` - Hover states
- **Cinza 400**: `#9ca3af` - Texto secundário
- **Azul 600**: `#2563eb` - Botões primários
- **Verde**: Métricas positivas
- **Vermelho**: Alertas e não conformidades
- **Amarelo**: Avaliações médias

### Componentes
- Cards responsivos com shadow
- Gráficos interativos com Recharts
- Ícones consistentes com Lucide React
- Layout flexível com Tailwind CSS

## 📊 Dados Mockados

O projeto utiliza dados mockados para demonstração:
- Métricas de compliance simuladas
- Atividades recentes fictícias
- Dados de gráficos para visualização

## 🔮 Próximos Passos

1. **Integração com API**: Conectar com backend real
2. **Autenticação**: Sistema de login e permissões
3. **CRUD Completo**: Operações de criar, editar, deletar
4. **Relatórios**: Geração de relatórios em PDF
5. **Notificações**: Sistema de notificações em tempo real
6. **Responsividade**: Melhorar experiência mobile
7. **Testes**: Implementar testes unitários e e2e

## 📝 Observações

Este projeto foi extraído e recriado a partir da análise do sistema original hospedado em https://rozlxvbw.manus.space/#/. A estrutura foi reorganizada seguindo as melhores práticas de desenvolvimento React moderno, mantendo a fidelidade visual e funcional do projeto original.

