import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import { BottomNav } from '@/widgets/bottom-nav/ui/bottom-nav'
import { SiteHeader } from '@/widgets/header/ui/site-header'

/**
 * Layout raiz: header + conteúdo rolável + navegação inferior no mobile.
 *
 * A casca tem exatamente a altura do viewport (`h-dvh`) e só o miolo rola.
 * Header e bottom nav são irmãos fora do container de rolagem, então estão
 * sempre visíveis — sem depender de `position: fixed`, que em navegador
 * mobile é ancorado no layout viewport e fica escondido atrás da barra de
 * URL até a rolagem chegar ao fim.
 */
export function AppShell() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

  // Trocar de rota volta ao topo: com rolagem interna, o window.scrollTo
  // do <ScrollRestoration /> do React Router não alcança este container.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background">
      <SiteHeader />

      {/* overflow-x-hidden é trava estrutural: a casca nunca deve arrastar para
          o lado. Quem precisa de rolagem horizontal (faixa de categorias) opta
          explicitamente com overflow-x-auto no próprio bloco. Sem isto, um
          `overflow-y: auto` sozinho faz o eixo X virar `auto` por especificação. */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
        <main className="container pb-8 pt-5">
          <Outlet />
        </main>

        <footer className="hidden border-t border-border py-6 md:block">
          <div className="container text-xs text-muted-foreground">
            iCare · Farmácia delivery · Este é um projeto de demonstração — não realiza vendas
            reais.
          </div>
        </footer>
      </div>

      <BottomNav />
    </div>
  )
}
