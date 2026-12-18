# ARA 1805 · Bike Commute Planner

[English](README.md) · **Português** · [Español](README.es.md)

![ARA 1805 Bike Commute Planner demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1805 logo" width="96" align="left">

**Seu pedal até o trabalho como uma faixa verde: ritmo ajustado, hora de sair, calorias e o equipamento que o tempo pede.**

<br clear="left">

![ARA 1805 page](assets/print.png)

## O que faz

- **Tempo de pedal ajustado** — sua velocidade de cruzeiro corrigida por subida, vento contra e chuva, mais uma folga para paradas, para a estimativa não ser o melhor caso.
- **Hora de sair** — calculada de trás para frente a partir do horário de chegada, com 10 minutos de folga; parciais a cada quarto mostram onde você deveria estar.
- **Equipamento conforme o tempo** — luzes à noite ou na chuva, capa de chuva, água em pedais longos ou quentes, luvas no frio, kit de reparo acima de 10 km.
- **Página de ciclofaixa trilíngue** — interface completa em inglês, português e espanhol, com a escolha salva nesta máquina.

## Demo

Demo determinística offline (dados fictícios fixos). Rode com:

```sh
./bin/ara1805 demo
```

```text
ARA 1805 Bike Commute Planner — demo (8.5 km, arrive 08:30)
leave by 07:45, ride 35 min at 16.8 km/h adjusted
calories 267 kcal, effort moderate
gear: helmet, lock, water
```

Gráfico gerado pela própria ferramenta (comando `grafico`, determinístico byte a byte):

![ARA 1805 chart](assets/grafico.svg)

## Como rodar

Zero dependências — só a biblioteca padrão de TypeScript. A página serve apenas em `127.0.0.1:18050`:

```sh
./bin/ara1805 serve   # http://127.0.0.1:18050
```

CLI: `demo`, `plan exemplo/ride.json`, `grafico [caminho]`, `serve`, `--version`. A `demo` aceita `--lang en|pt|es` no cabeçalho.

## API

`GET /api/health` → JSON de saúde · `GET /api/demo` → resultado da demo · `POST /api/plan` com corpo JSON como `exemplo/ride.json` → JSON de resultado.

## Testes

```sh
make check
```

Os testes cobrem a matemática do domínio, a API HTTP e os três idiomas (mesmo conjunto de chaves i18n em EN/PT/ES, seletor de idioma, três READMEs linkados).

## Privacidade

Tudo roda na sua máquina. Sem conta, sem telemetria, sem rede externa, sem CDN. A única preferência salva é o idioma, no localStorage do navegador.

## Limites honestos

Limites honestos: este planejador não conhece suas ruas, semáforos, obras nem o tempo real — ele ajusta os números que você digita com fatores fixos. A lista de equipamento é um lembrete, não garantia de segurança; siga as regras locais de trânsito e use luzes e capacete como sua cidade exige.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
