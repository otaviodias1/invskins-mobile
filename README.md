# Frontend — React Native
# invskins mobile

Esta pasta está reservada para o aplicativo mobile. O projeto React Native ainda
não foi inicializado; portanto, ainda não há comandos de instalação ou execução.
O aplicativo consome a API do Spring Boot em `../backend/`.
O banco de dados usado eh o MySQL com configuracoes em `backend/src/main/application.properties`

O aplicativo consumirá a API HTTP/JSON do Spring Boot em `../backend/`.
O acesso ao banco de dados fica sob responsabilidade do backend.
FrontEnd com React Nativo e Expo

Ao implementar o app, organize o código em `src/screens/` (telas),
`src/components/` (componentes compartilhados) e `src/services/` (chamadas à API).
Execucao do projeto segue com o backend:
mvn spring-boot:run

Para o front:
npx expo start

As páginas HTML/Thymeleaf existentes pertencem ao backend e precisarão ser
implementadas como telas React Native para uso no aplicativo.

