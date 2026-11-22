# App RGO HJ — versão 1.1 (Entrega 2)

Aplicativo web (PWA) de apoio ao atendimento da Residência Médica em Ginecologia e Obstetrícia do Hospital Jaraguá. Funciona no navegador do computador (Chrome/Edge) e do celular, pode ser instalado como app e funciona sem internet depois do primeiro acesso. Não armazena dados de pacientes.

## Arquivos
| Arquivo | O que é |
|---|---|
| `index.html` | telas e visual |
| `app.js` | cálculos |
| `data.js` | tabelas de referência (AU CLAP e INTERGROWTH, Doppler FMF, uterinas Gómez), Edimburgo, lista de CIDs — **edite aqui para revisar CIDs** |
| `manifest.json`, `sw.js` | instalação e funcionamento offline |
| `icons/` | logo (positivo e negativo) e ícones do app |
| `fonts/` | fontes Inter e Outfit (licença SIL Open Font License), embutidas para funcionar offline |
| `docs/` | coloque aqui o PDF do Manual de Gestação de Alto Risco (`manual-gestacao-alto-risco-ms-2022.pdf`) |

## Publicar no GitHub Pages (gratuito)
1. Crie uma conta em github.com (se ainda não tiver).
2. Clique em **New repository** → nome, por exemplo, `rgo-hj` → **Public** → **Create repository**.
3. Na página do repositório: **Add file → Upload files** → arraste **todo o conteúdo** desta pasta (incluindo `icons/` e `docs/`) → **Commit changes**.
4. **Settings → Pages** → em *Branch*, escolha `main` e pasta `/ (root)` → **Save**.
5. Em 1–2 minutos o app estará em `https://SEU-USUARIO.github.io/rgo-hj/`.

## Atualizar
Suba os arquivos alterados da mesma forma. Em `sw.js`, aumente o número de `VERSION` (ex.: `rgo-hj-v1.0.1`) para que todos recebam a versão nova.

## Se a TI bloquear
Peça a liberação do endereço `*.github.io` (ou do endereço específico do app) na rede do hospital.
