# 🚀 Guia Rápido - Rastreador de Investimentos

## ✅ Tudo Pronto!

Sua aplicação está rodando em: **http://localhost:3000**

## 📖 Como Usar

### 1️⃣ Adicionar uma Entrada
- Preencha a data, valor e origem (ex: Nubank, Rico)
- Clique em "Adicionar Entrada"
- Repita para adicionar mais entradas

### 2️⃣ Ver os Gráficos
- Os gráficos são atualizados automaticamente
- Você verá a evolução do seu patrimônio ao longo do tempo
- E também a distribuição por origem

### 3️⃣ Exportar Dados
- Clique em "Exportar para JSON" na seção de gerenciamento
- Salve o arquivo em um local seguro
- Use este arquivo para backup

### 4️⃣ Importar Dados
- Clique em "Importar de JSON"
- Selecione um arquivo exportado anteriormente
- Os dados serão carregados

### 5️⃣ Testar com Dados de Exemplo
- Use o arquivo `exemplo-dados.json` incluído no projeto
- Importe-o para ver como a aplicação funciona com vários dados

## 🎯 Dicas Importantes

✅ Os dados são salvos automaticamente no navegador
✅ Exporte regularmente para não perder seus dados
✅ Use nomes consistentes para as origens (sempre "Nubank" e não "nubank" ou "Nu")
✅ A aplicação funciona offline após o primeiro carregamento

## 🛠️ Comandos Úteis

### Parar o servidor:
Pressione `Ctrl + C` no terminal

### Iniciar novamente:
```bash
npm run dev
```

### Criar versão de produção:
```bash
npm run build
npm start
```

## 📂 Estrutura de Pastas

```
investor/
├── app/                    # Páginas e layout do Next.js
│   ├── page.tsx           # Página principal
│   ├── layout.tsx         # Layout da aplicação
│   └── globals.css        # Estilos globais
├── components/            # Componentes React
│   ├── InvestmentForm.tsx # Formulário de entrada
│   ├── InvestmentList.tsx # Lista de entradas
│   ├── InvestmentChart.tsx # Gráficos
│   └── DataManager.tsx    # Importar/Exportar
├── types/                 # Definições TypeScript
│   └── index.ts          # Tipos da aplicação
├── exemplo-dados.json    # Dados de exemplo
└── README.md             # Documentação completa
```

## ❓ Problemas Comuns

### Porta 3000 já em uso?
```bash
# No Windows, encontre o processo:
netstat -ano | findstr :3000
# Mate o processo com o PID encontrado:
taskkill /PID [PID] /F

# Ou use outra porta:
# Edite package.json, script dev: "next dev -p 3001"
```

### Navegador não abre automaticamente?
Abra manualmente: http://localhost:3000

### Dados não aparecem após atualizar a página?
- Dados estão salvos no localStorage
- Se usar outro navegador, precisará importar os dados exportados

## 🎉 Pronto para Usar!

Comece adicionando suas primeiras entradas e acompanhe seus investimentos! 💰📈
