# AppsTestaveisNode

Projeto de treino e aprendizado dos princípios **SOLID** e práticas de **testes automatizados** com Node.js e TypeScript.

## 📋 O que é o projeto?

Uma aplicação simples de **gerenciamento de agendamentos** (appointments) que demonstra boas práticas de desenvolvimento, como:
- Separação de responsabilidades
- Injeção de dependências
- Validações de domínio
- Testes unitários

## 🏗️ Estrutura do Projeto

```
src/
├── entities/          # Modelos de domínio com validações
├── repositories/      # Abstrações de persistência de dados
├── use-cases/         # Lógica de negócio isolada
└── tests/             # Testes e utilitários auxiliares
```

### Componentes Principais

- **Entities**: Classe `Appointment` que valida e encapsula dados de agendamentos
- **Repositories**: Interface abstrata e implementação em memória para armazenamento
- **Use Cases**: `CreateAppointment` que orquestra a criação com detecção de conflitos
- **Testes**: Especificações com Vitest para validar comportamentos

## 🚀 Como executar

```bash
# Instalar dependências
npm install

# Rodar testes
npm test
```

## 📚 Princípios Praticados

- **SOLID**: Separação de conceitos, injeção de dependências, interfaces bem definidas
- **TDD**: Desenvolvimento orientado por testes
- **Domain-Driven Design**: Lógica de negócio encapsulada nas entidades

## 🛠️ Tecnologias

- **TypeScript**: Tipagem estática
- **Vitest**: Framework de testes
- **date-fns**: Manipulação de datas
