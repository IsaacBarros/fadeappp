# 🎨 Comparação Visual: Modo Normal vs Alto Contraste

## Paleta de Cores

### 🌟 Modo Normal (Padrão)
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Cor Principal:    #B4FF39  🟢 Verde Limão Neon
Fundo:            #2b2b2b  ⬛ Cinza Escuro
Superfície:       #404040  ⬛ Cinza Médio
Card:             #B4FF39  🟢 Verde Limão
Texto Principal:  #FFFFFF  ⬜ Branco
Texto Secundário: #999999  ⬜ Cinza Claro
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Contraste: Médio/Alto
Ideal para: Uso geral, ambiente normal
```

### 👁️ Modo Alto Contraste
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Cor Principal:    #FFFF00  🟡 Amarelo Puro
Fundo:            #000000  ⬛ Preto Puro
Superfície:       #1A1A1A  ⬛ Preto Quase Puro
Card:             #FFFFFF  ⬜ Branco Puro
Texto Principal:  #FFFFFF  ⬜ Branco Puro
Texto Secundário: #FFFFFF  ⬜ Branco Puro
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Contraste: Máximo (21:1 ratio)
Ideal para: Deficiência visual, ambientes muito claros/escuros
```

## 📱 Exemplos de Telas

### Tela Menu - Header do Perfil

**Modo Normal:**
```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃   Fundo: #2b2b2b         ┃
┃                           ┃
┃     ┌─────────┐          ┃
┃     │    U    │  🟢      ┃
┃     │ #B4FF39 │          ┃
┃     └─────────┘          ┃
┃                           ┃
┃     Usuário (branco)      ┃
┃  usuario@email.com (cinza)┃
┃                           ┃
┃  [Ver Perfil Completo ›]  ┃
┃     🟢 #B4FF39           ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

**Modo Alto Contraste:**
```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃   Fundo: #000000 (preto)  ┃
┃                           ┃
┃     ┌─────────┐          ┃
┃     │    U    │  🟡      ┃
┃     │ #FFFF00 │          ┃
┃     └─────────┘          ┃
┃                           ┃
┃     Usuário (branco)      ┃
┃  usuario@email.com (branco)┃
┃                           ┃
┃  [Ver Perfil Completo ›]  ┃
┃     🟡 #FFFF00           ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

### Card de Estabelecimento

**Modo Normal:**
```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ Fundo do Card: #B4FF39 🟢 ┃
┃                           ┃
┃  [B]  Barbearia Central   ┃
┃  cinza  Rua Example, 123  ┃
┃         (texto preto)  ›  ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

**Modo Alto Contraste:**
```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ Fundo do Card: #FFFFFF ⬜ ┃
┃                           ┃
┃  [B]  Barbearia Central   ┃
┃  preto  Rua Example, 123  ┃
┃         (texto preto)  ›  ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

## 📊 Ratio de Contraste (WCAG)

### Modo Normal
- Texto branco em fundo #2b2b2b: **12.6:1** ✅ AAA
- Texto preto em verde #B4FF39: **16.2:1** ✅ AAA
- Texto cinza em fundo escuro: **4.9:1** ✅ AA

### Modo Alto Contraste
- Texto branco em preto: **21:1** ✅ AAA (Máximo)
- Texto preto em amarelo: **19.6:1** ✅ AAA
- Bordas brancas: **21:1** ✅ AAA

## 🎯 Quando usar cada modo?

### 🌟 Modo Normal
- ✅ Uso diário normal
- ✅ Ambientes com iluminação adequada
- ✅ Usuários sem restrições visuais
- ✅ Preferência por design moderno/vibrante

### 👁️ Modo Alto Contraste
- ✅ Deficiência visual (baixa visão)
- ✅ Ambientes muito claros (luz solar direta)
- ✅ Ambientes muito escuros
- ✅ Fadiga ocular
- ✅ Pessoas idosas
- ✅ Dificuldade em distinguir cores

## 🔄 Como Alternar

1. Abrir o app
2. Navegar para a aba "Menu" (última aba)
3. Rolar até "Acessibilidade"
4. Ativar o switch "Modo Alto Contraste"
5. O tema muda instantaneamente
6. A preferência é salva automaticamente

## ✨ Recursos do Modo Alto Contraste

- ⚡ Alternância instantânea (sem reload)
- 💾 Persistência automática (AsyncStorage)
- 🎨 Cores otimizadas para máximo contraste
- 📱 Funciona em todas as telas (quando implementado)
- 🔧 Fácil de implementar em novos componentes
