# 📊 Rastreador de Investimentos

Aplicação Next.js para rastrear e visualizar a evolução dos seus investimentos diariamente.

## 🚀 Funcionalidades

- ➕ **Adicionar entradas diárias** de investimentos com valor e origem
- 📈 **Gráficos interativos** mostrando a evolução do patrimônio
- 📊 **Visualização por origem** com totais e distribuição
- 💾 **Exportar dados** para arquivo JSON
- 📤 **Importar dados** de arquivo JSON
- 🗑️ **Limpar dados** quando necessário
- 💡 **Persistência automática** usando localStorage

## 🛠️ Tecnologias Utilizadas

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Chart.js** - Gráficos interativos
- **date-fns** - Manipulação de datas

## 📦 Instalação

1. Instale as dependências:

```bash
npm install
```

2. Execute o servidor de desenvolvimento:

```bash
npm run dev
```

3. Abra [http://localhost:3000](http://localhost:3000) no seu navegador

## 📝 Como Usar

### Adicionar uma Entrada

1. Selecione a data (padrão: hoje)
2. Insira o valor em Reais (ex: 1000.00)
3. Digite a origem (ex: Nubank, Rico, Tesouro Direto)
4. Clique em "Adicionar Entrada"

### Visualizar Gráficos

Os gráficos são atualizados automaticamente:
- **Evolução do Patrimônio Acumulado**: mostra como seu patrimônio total cresceu ao longo do tempo
- **Distribuição por Origem**: mostra quanto você tem em cada instituição

### Gerenciar Dados

#### Exportar Dados
- Clique em "Exportar para JSON" para baixar um arquivo com todos os seus dados
- O arquivo será salvo como `investimentos-YYYY-MM-DD.json`

#### Importar Dados
- Clique em "Importar de JSON"
- Selecione um arquivo JSON exportado anteriormente
- Os dados serão carregados na aplicação

#### Limpar Dados
- Clique em "Limpar Todos os Dados" para remover todas as entradas
- ⚠️ Esta ação não pode ser desfeita! Exporte seus dados antes se necessário

## 💡 Dicas

- Os dados são salvos automaticamente no navegador (localStorage)
- Exporte seus dados regularmente para não perder informações
- Você pode usar a aplicação offline após o primeiro carregamento
- Use origens consistentes para melhor visualização (ex: sempre "Nubank" ao invés de "nubank" ou "Nu bank")

## 📄 Estrutura do JSON

```json
{
  "entries": [
    {
      "id": "1234567890",
      "date": "2026-02-11",
      "amount": 1000.00,
      "source": "Nubank",
      "timestamp": 1234567890123
    }
  ]
}
```

## 🔧 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter

## 📱 Responsivo

A aplicação é totalmente responsiva e funciona em:
- 💻 Desktop
- 📱 Tablet
- 📱 Mobile

## 🌙 Dark Mode

A aplicação suporta modo escuro automaticamente baseado nas preferências do sistema.

## 📞 Suporte

Para dúvidas ou sugestões, abra uma issue no repositório.

---

Feito com ❤️ para ajudar você a acompanhar seus investimentos!
