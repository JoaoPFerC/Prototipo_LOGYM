# Logym - Localizador de Academias

Um site responsivo para localizar academias com funcionalidades completas para usuários e administradores.

## Tecnologias Utilizadas

- **Frontend**: React com Vite
- **Roteamento**: react-router-dom
- **Estilização**: Tailwind CSS
- **Ícones**: react-icons
- **HTTP Client**: axios

## Funcionalidades

### Área do Usuário
- Busca de academias por nome, localização ou modalidade
- Visualização de detalhes das academias
- Sistema de avaliações e comentários
- Mapa interativo (simulação)
- Autenticação de usuários

### Área Administrativa
- Dashboard com estatísticas
- Cadastro e remoção de academias
- Análise de feedbacks dos usuários
- Gerenciamento de serviços
- Autenticação administrativa

## Estrutura de Páginas

1. **Home** (`/`) - Página inicial com busca e academias em destaque
2. **Search** (`/search`) - Busca avançada com filtros e mapa
3. **AcademyDetails** (`/academy/:id`) - Detalhes da academia e avaliações
4. **Auth** (`/auth`) - Autenticação para usuários e administradores
5. **Admin** (`/admin`) - Painel administrativo (protegido)

## Como Executar

1. Instale as dependências:
```bash
npm install
```

2. Execute o projeto:
```bash
npm run dev
```

3. Acesse http://localhost:5173

## Credenciais de Teste

**Administrador:**
- Email: admin@logym.com
- Senha: admin123

**Usuário:** Qualquer email válido com qualquer senha

## Características Técnicas

- Design responsivo para todos os dispositivos
- Gerenciamento de estado com Context API
- Rotas protegidas para área administrativa
- Dados simulados com arrays locais
- Interface intuitiva e moderna