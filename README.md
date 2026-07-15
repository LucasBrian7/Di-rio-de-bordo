# Diário de Bordo - PWA

## Descrição

O Diário de Bordo é uma aplicação web desenvolvida como Progressive Web App (PWA), permitindo ao usuário registrar entradas com título, descrição e data. As informações são armazenadas no Local Storage e o aplicativo pode ser instalado no dispositivo para utilização offline.

## Análise Inicial

Foi realizada uma análise utilizando o Lighthouse do Google Chrome para identificar possíveis gargalos de desempenho, acessibilidade, SEO e boas práticas.

### Resultados iniciais

- Performance: 100
- Acessibilidade: 92
- Práticas recomendadas: 96
- SEO: 90

![Relatório inicial do Lighthouse](antes.png)

## Gargalos identificados

Durante a análise inicial foram encontrados os seguintes pontos de melhoria:

- Ausência de labels associadas aos campos do formulário.
- Falta de meta description para melhorar o SEO.
- Estrutura HTML com poucas tags semânticas.
- Utilização de eventos inline no JavaScript.
- Melhorias possíveis no Service Worker para gerenciamento do cache.
- Ausência de algumas meta tags recomendadas.

## Melhorias aplicadas

Foram realizadas as seguintes otimizações:

- Inclusão de labels em todos os campos do formulário.
- Inclusão de meta description, author e robots.
- Utilização da tag `<main>` para melhorar a semântica.
- Inclusão de favicon.
- Utilização do atributo `defer` no carregamento do JavaScript.
- Remoção do evento inline `onclick`, utilizando `addEventListener`.
- Reescrita da criação dos elementos utilizando `createElement()`.
- Melhoria no gerenciamento do cache do Service Worker.
- Inclusão de estilos para foco dos elementos, melhorando a acessibilidade.
- Organização e limpeza do código.

## Resultados após as otimizações

Após aplicar as melhorias, um novo relatório foi gerado utilizando o Lighthouse.

### Resultados finais

- Performance: 100
- Acessibilidade: 100
- Práticas recomendadas: 100
- SEO: 100

![Relatório final do Lighthouse](depois.png)

## Comparação

| Métrica | Antes | Depois |
|----------|:------:|:------:|
| Performance | 100 | 100 |
| Acessibilidade | 92 | 100 |
| Práticas recomendadas | 96 | 100 |
| SEO | 90 | 100 |



## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- PWA
- Service Worker
- Local Storage
- Lighthouse