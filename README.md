# Diário de Bordo PWA

Aplicação Web Progressiva (PWA) desenvolvida com **HTML, CSS e JavaScript** que permite registrar atividades diárias, armazenando os dados localmente no navegador. A aplicação pode ser instalada como um aplicativo e continua funcionando mesmo sem conexão com a internet.

##  Funcionalidades

* Adicionar novas entradas com:

  * Título
  * Descrição
  * Data
* Listar todas as entradas cadastradas.
* Remover entradas.
* Persistência dos dados utilizando **Local Storage**.
* Funcionamento offline por meio de **Service Worker**.
* Instalação como aplicativo (PWA).
* Interface responsiva para computadores e dispositivos móveis.

##  Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript (ES6)
* Local Storage
* Service Worker
* Web App Manifest

##  Estrutura do Projeto

```text
diario-de-bordo-pwa/
│
├── index.html
├── style.css
├── script.js
├── manifest.json
├── service-worker.js
├── README.md
└── icons/
    ├── icon-192.png
    └── icon-512.png
```


##  Recursos de PWA

A aplicação possui:

* Manifest configurado.
* Ícones para instalação.
* Service Worker para cache dos arquivos.
* Funcionamento offline.
* Instalação na tela inicial em dispositivos compatíveis.

##  Armazenamento de Dados

Todas as entradas são armazenadas utilizando o **Local Storage**, permitindo que permaneçam disponíveis mesmo após fechar o navegador.

