# VideosParaNegocios MCP Server

Official **Model Context Protocol (MCP)** server and zero-dependency stdio bridge for **[VideosParaNegocios](https://videosparanegocios.com.ar/)** — turn **1 smartphone product photo** into **1 HD studio photo + 5 commercial AI videos** (clean cut, social cut, and 3 A/B ad variants with neural voiceover and editable hooks) in minutes.

Built for **e-commerce brands, local businesses, community managers, and marketing agencies** across **16 Spanish-speaking countries + global USD** (Mercado Pago, dLocal Go local methods, PayPal).

- **Live Remote MCP Endpoint (Streamable HTTP, no API key required for public tools):** `https://videosparanegocios.com.ar/api/mcp`
- **MCP Discovery Card:** `https://videosparanegocios.com.ar/.well-known/mcp.json`
- **Free 6-Second Before/After Studio Preview:** [https://videosparanegocios.com.ar/](https://videosparanegocios.com.ar/)
- **OpenAPI v1 (B2B REST API):** [https://videosparanegocios.com.ar/api/v1/openapi.json](https://videosparanegocios.com.ar/api/v1/openapi.json)
- **LLM Documentation (`llms.txt`):** [https://videosparanegocios.com.ar/llms.txt](https://videosparanegocios.com.ar/llms.txt)

---

## Available MCP Tools (6)

| Tool | Auth | What it does |
|---|---|---|
| `get_commercial_pricing` | Public | Returns localized pricing across 16 countries (`AR`, `MX`, `CO`, `CL`, `PE`, `ES`, `UY`, `BR`, `US`, `EC`, `CR`, `PA`, `GT`, `DO`, `BO`, `PY`, `INTL`) for Single, Pack 4, and B2B Pack 12 white-label packs, with local payment methods. |
| `estimate_ad_roi` | Public | Compares monthly production cost of a traditional video agency vs. VideosParaNegocios and estimates monthly savings and ROAS break-even. |
| `generate_commercial_brief` | Public | Generates an AI camera direction prompt, recommended 3D LUT, aspect ratio (`9:16` / `16:9`), and 3 scroll-stopping hooks for `gastronomia`, `indumentaria`, `estetica`, `ecommerce`, `inmobiliaria`, or `creadores`. |
| `list_showcase_samples` | Public | Lists 6 original before/after commercial samples (burger, sneakers, fragrance, headphones, iced coffee, boutique hotel room) with direct URLs. |
| `check_order_status` | Public | Checks the real-time status (`pending_payment`, `queued`, `generating`, `postprocessing`, `ready`) of an order by its private token. |
| `create_agency_video_job` | B2B API Key (`vpn_live_...`) | Dispatches a white-label HD commercial render directly from a base64 product photo (consumes 1 B2B credit; includes automated fidelity gate + 1-click free remake). |

---

## Quick Connect

### Option A — Remote Streamable HTTP (Claude, Cursor, Windsurf, VS Code, Antigravity)

```json
{
  "mcpServers": {
    "videosparanegocios": {
      "url": "https://videosparanegocios.com.ar/api/mcp"
    }
  }
}
```

### Option B — Local stdio bridge (for stdio-only MCP clients)

```bash
git clone https://github.com/mateoghione99/videosparanegocios-mcp.git
cd videosparanegocios-mcp
node ./bin/mcp-bridge.mjs
```

```json
{
  "mcpServers": {
    "videosparanegocios": {
      "command": "node",
      "args": ["/path/to/videosparanegocios-mcp/bin/mcp-bridge.mjs"]
    }
  }
}
```

---

## Pricing Snapshot (One-Time Payment, No Subscription)

Every paid product unit delivers a ZIP containing **`00-foto-estudio-hd.jpg` + 5 MP4 videos** (`01-limpio`, `02-redes`, `03-anuncio`, `04-anuncio-B`, `05-anuncio-C` with neural voiceover + 15 s cut) and includes a **1-click automatic fidelity remake guarantee**.

| Pack | Deliverables | Argentina (ARS) | LATAM / Global (USD) | Best for |
|---|---|---|---|---|
| **1 Producto** | 1 HD studio photo + 5 MP4s | AR$ 9.900 | US$ 7 | Single hero SKU / first test |
| **Pack 4** | 4 HD studio photos + 20 MP4s | AR$ 29.900 | US$ 20 | E-commerce catalogs & restaurants |
| **Pack 12 B2B (White-Label)** | 12 HD studio photos + 60 MP4s + REST API + MCP | AR$ 69.900 | US$ 49 | Marketing agencies & community managers |

Try 1 real product photo **free in 6 seconds** (before/after studio scene, no card required): [https://videosparanegocios.com.ar/](https://videosparanegocios.com.ar/)

---

## License

MIT — [VideosParaNegocios](https://videosparanegocios.com.ar/)
