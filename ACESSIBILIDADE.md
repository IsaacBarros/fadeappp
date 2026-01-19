# 👁️ Modo Alto Contraste - Guia de Implementação

## 📋 O que foi implementado

Um recurso de acessibilidade que permite aos usuários alternar entre o tema padrão e um tema de alto contraste para melhor legibilidade e acessibilidade visual.

## 🎨 Características

### Tema Padrão
- Verde limão neon (#B4FF39)
- Fundo escuro (#2b2b2b)
- Textos em branco/cinza

### Tema Alto Contraste
- Amarelo puro (#FFFF00) / Branco (#FFFFFF) para elementos principais
- Fundo preto puro (#000000)
- Textos em branco puro (#FFFFFF)
- Bordas brancas para máximo contraste
- Cores de estado puras (verde/vermelho/amarelo puros)

## 📁 Arquivos Criados/Modificados

### 1. **contexts/AccessibilityContext.tsx** (NOVO)
Context que gerencia o estado do modo alto contraste:
- `isHighContrast`: Estado booleano
- `toggleHighContrast()`: Função para alternar o modo
- Persiste preferência usando AsyncStorage

### 2. **hooks/useTheme.ts** (NOVO)
Hook customizado para facilitar o uso do tema:
```typescript
import { useTheme } from '@/hooks/useTheme';

const { colors, isHighContrast } = useTheme();
```

### 3. **constants/theme.ts** (MODIFICADO)
- Adicionado `HighContrastColors` com cores de alto contraste
- Adicionado função `getColors(isHighContrast)` para retornar o tema correto

### 4. **app/_layout.tsx** (MODIFICADO)
- Envolvido com `AccessibilityProvider` para disponibilizar o contexto globalmente

### 5. **app/(tabs)/menu.tsx** (MODIFICADO)
- Adicionada seção "Acessibilidade" com switch para ativar/desativar alto contraste
- Aplicado tema dinâmico em todos os elementos

### 6. **componets/EstablishmentCard.tsx** (MODIFICADO)
- Exemplo de como aplicar o tema em componentes existentes

## 🚀 Como usar em outros componentes

### Método 1: Usando o hook useTheme (RECOMENDADO)

```typescript
import { useTheme } from '@/hooks/useTheme';

function MeuComponente() {
  const { colors } = useTheme();
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.text, { color: colors.textPrimary }]}>
        Olá
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  text: {
    fontSize: 16,
  },
});
```

### Método 2: Usando diretamente o Context

```typescript
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { getColors } from '@/constants/theme';

function MeuComponente() {
  const { isHighContrast } = useAccessibility();
  const Colors = getColors(isHighContrast);
  
  // Use Colors normalmente
}
```

## 📝 Checklist para aplicar em novos componentes

Para cada componente que usa cores:

1. ✅ Importe o hook: `import { useTheme } from '@/hooks/useTheme';`
2. ✅ Use o hook: `const { colors } = useTheme();`
3. ✅ Remova cores estáticas dos StyleSheet
4. ✅ Aplique cores dinamicamente via inline styles:
   ```typescript
   <View style={[styles.container, { backgroundColor: colors.background }]} />
   ```

## 🎯 Componentes que precisam ser atualizados

Para aplicar o tema de alto contraste em todo o app, os seguintes componentes precisam ser atualizados:

- [ ] app/(tabs)/index.tsx
- [ ] app/(tabs)/agendamento.tsx
- [ ] app/(tabs)/buscar.tsx
- [ ] app/profile/index.tsx
- [ ] app/booking/*.tsx (todos)
- [ ] componets/SearchBar.tsx
- [ ] componets/FilterButtons.tsx
- [ ] componets/ProfessionalCard.tsx
- [ ] componets/EmptyState.tsx

## 🔧 Testando

1. Execute o app: `npm start`
2. Navegue até a aba "Menu"
3. Role até a seção "Acessibilidade"
4. Ative o switch "Modo Alto Contraste"
5. Navegue pelo app para ver as mudanças
6. A preferência é salva e persiste entre sessões

## 💡 Benefícios

- ✅ Melhora acessibilidade para usuários com deficiência visual
- ✅ Ajuda usuários com sensibilidade à luz
- ✅ Atende requisitos WCAG (Web Content Accessibility Guidelines)
- ✅ Preferência persistente (salva no dispositivo)
- ✅ Alternância instantânea sem necessidade de reiniciar o app

## 🔮 Melhorias Futuras Possíveis

- [ ] Adicionar mais opções de temas (escuro/claro)
- [ ] Controle de tamanho de fonte
- [ ] Modo de leitura simplificado
- [ ] Redução de animações
- [ ] Feedback tátil configurável
