# Repository Structures
The IAS ecosystem

## BRANDFORGE - IAS Tool Application Architecture  
A brand context generator that turns identity, voice, typography, colors, UI standards, and visual rules into structured instructions that Claude Code, Skills, MCP servers, and AI agents can consistently use.

```js
brandforge/
└── app/                                               # Next.js App Router root — routes, API handlers, layout, global styles

    ├── api/                                           # Server-side route handlers that proxy to cloud-hosted n8n
        └── generate/                                  # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
            ├── route.ts                               # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── d/                                             # Short signed-download dispatch route — the link recipients actually click from email
        ├── [token]/                                   # Dynamic signed-token segment — one opaque token per issued download link
            ├── route.ts                               # Verifies the signed token + 24h TTL, streams the asset or 410s if the link is stale
    ├── privacy/                                       # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
        ├── page.tsx                                   # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── security/                                      # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
        ├── page.tsx                                   # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── terms/                                         # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
        ├── page.tsx                                   # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── layout.tsx                                     # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── page.tsx                                       # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── globals.css                                    # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
└── components/                                        # Reusable client components
    ├── BrandForm.tsx                                  # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── BrandLogo.tsx                                  # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── LegalPage.tsx                                  # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── SiteFooter.tsx                                 # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── SiteHeader.tsx                                 # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
└── lib/                                               # Framework-agnostic config + helpers
    ├── brand-logic.ts                                 # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── deliveryEmail.ts                               # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]t
    ├── generate-claude-md.ts                          # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── generate-html-guide.ts                         # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── integration.ts                                 # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── signedLinks.ts                                 # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    ├── site.config.ts                                 # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
└── public/                                            # Static assets served as-is at the site root
    └── brand/                                         # Raster image assets (PNG)
        ├── brandforge.png                             # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
    └── svgs/                                          # Vector logo assets (SVG)
        ├── dark.mode__stacked.svg                     # Stacked IAS wordmark logo — dark-mode variant
        ├── light.mode__stacked.svg                    # Stacked IAS wordmark logo — light-mode variant
├── .env.example                                       # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
├── build.config.ts                                    # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
├── next-env.d.ts                                      # Next.js TypeScript ambient types (generated)
├── next.config.mjs                                    # Next config; no static export (server API routes proxy to n8n) + /ics/:id.ics rewrite
├── package.json                                       # Dependencies + scripts (dev / build / start / lint)
├── postcss.config.mjs                                 # PostCSS pipeline for Tailwind + autoprefixer
├── tailwind.config.ts                                 # Brand design tokens: Deep Slate Teal, Kinetic Emerald (live only), type scale
├── tsconfig.json                                      # TypeScript compiler config + path aliases (@/*)
├── vercel.json                                        # [ INSERT 100 CHARACTER PLAIN ENGLISH DESCRIPTION ]
├── .env.example                                       # Documents FUNNEL_MODE + n8n webhook envs; copy to .env.local to run
├── .gitignore                                         # Ignored paths (node_modules, .next, .env*, build artifacts)
└── README.md                                          # Project documentation
```
