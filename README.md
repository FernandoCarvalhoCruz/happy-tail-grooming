# Happy Tail Grooming

Site institucional responsivo de pet grooming e spa em Brookvale, Austrália.

## Executar localmente

Abra `dist/index.html` ou execute `npm run preview` e acesse `http://localhost:4173`.

## Estrutura

- `dist/`: site pronto para hospedagem, incluindo HTML, CSS, JavaScript e todas as imagens.
- `content-source.md`: conteúdo completo fornecido pelo cliente.
- `content-template.html`: base de layout utilizada na geração do conteúdo.
- `scripts/complete-content.py`: geração de conteúdo e conferência das 69 linhas originais. Atualize o template antes de gerar novamente para preservar alterações futuras de layout.
- `CONTENT-AUDIT.md`: registro da conferência dos textos e preços.

## Cloudflare Pages

O site é estático e não depende de servidor, banco de dados ou variáveis secretas.

- Branch de produção: `main`.
- Diretório raiz do projeto: raiz deste repositório.
- Comando de build: `npm run build` (verificação de sintaxe, sem dependências).
- Diretório de saída: `dist`.

Todas as imagens estão incluídas no repositório. `npm run build` não regenera conteúdo nem modifica os arquivos publicados.

## Funcionalidades e limites

- Galeria com foto em destaque, miniaturas e ampliação.
- Avaliações reais selecionadas em carrossel automático; novas avaliações não são importadas automaticamente do Google.
- Bolhas animadas, com pausa e respeito à preferência por movimento reduzido.
- Serviços e preços completos, incluindo duração e condições.
- O formulário de agendamento prepara uma solicitação para baixar; não envia nem confirma reservas.
- Algumas fotos foram extraídas das referências do cliente; podem ser substituídas pelos originais em maior resolução.
