"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { ArrowUpRight, Search } from "lucide-react"

import { Command, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { searchProducts, type ProductSearchEntry } from "@/lib/product-search"

export function ProductSearch({ products, onOpen }: {
  products: ProductSearchEntry[]
  onOpen: () => void
}) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const results = searchProducts(products, query)

  function changeOpen(nextOpen: boolean) {
    setOpen(nextOpen)
    if (nextOpen) {
      setQuery("")
      onOpen()
    }
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Search products"
          className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <Search className="h-5 w-5" aria-hidden="true" />
        </button>
      </DialogTrigger>
      <DialogContent className="top-[8vh] max-h-[84dvh] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-2xl">
        <div className="px-5 pb-4 pt-6 pr-12">
          <DialogTitle>Search products</DialogTitle>
          <DialogDescription className="mt-2">
            Find a product by name, model number, or keyword.
          </DialogDescription>
        </div>
        <Command shouldFilter={false} className="min-h-0 rounded-none border-t [&_[data-slot=command-input-wrapper]]:h-14">
          <CommandInput
            autoFocus
            aria-label="Product name, model number, or keyword"
            placeholder="Try CM-1222, stethoscope, or blood pressure…"
            value={query}
            onValueChange={setQuery}
            className="h-12 text-base sm:text-sm"
          />
          <div className="px-5 py-3 text-xs text-muted-foreground" role="status" aria-live="polite" aria-atomic="true">
            {query.trim()
              ? `${results.length} ${results.length === 1 ? "product" : "products"} found`
              : "Search across the complete Caremate product catalogue."}
          </div>
          <CommandList className="max-h-[min(50dvh,420px)] px-2 pb-2" aria-label="Product search results">
            {!query.trim() ? (
              <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                Enter a product name or model number to get started.
              </p>
            ) : results.length === 0 ? (
              <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                No matching products. Try a different name, a shorter keyword, or check the model number.
              </p>
            ) : results.map((product) => (
              <CommandItem
                key={product.id}
                value={product.id}
                onSelect={() => {
                  setOpen(false)
                  const { pathname, hash } = new URL(product.href, window.location.origin)
                  if (pathname === window.location.pathname && hash) {
                    window.location.hash = hash
                  } else {
                    router.push(product.href)
                  }
                }}
                className="cursor-pointer gap-4 p-3 data-[selected=true]:bg-primary/5"
              >
                <div className="relative h-14 w-14 shrink-0 bg-muted/30">
                  {product.image && (
                    <Image src={product.image} alt="" fill sizes="56px" className="object-contain p-1" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground">{product.category}</p>
                  <p className="mt-1 font-medium">{product.name}</p>
                  <p className="mt-1 line-clamp-2 break-words text-xs text-muted-foreground">{product.skus.join(" · ")}</p>
                </div>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </CommandItem>
            ))}
          </CommandList>
        </Command>
        <div className="flex items-center justify-between gap-3 border-t px-5 py-3 text-xs text-muted-foreground">
          <span>↑ ↓ to navigate · Enter to open</span>
          <Link href="/products" onClick={() => setOpen(false)} className="font-medium text-primary hover:underline">
            Browse all products
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  )
}
