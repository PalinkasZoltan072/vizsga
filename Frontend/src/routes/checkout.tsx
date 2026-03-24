import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useCart } from '../context/cartContext'
import {  useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CreditCard, Truck } from 'lucide-react'

export const Route = createFileRoute('/checkout')({
  component: CheckoutPage,
})

function CheckoutPage() {

  const { cart, totalSum } = useCart() // Feltételezzük, hogy a totalSum-ot is kivehetjük a contextből
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card')
  const navigate = useNavigate()

  // Ide jönne egy check: ha nincs user (auth), navigate({ to: '/login' })

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-12">
      <h1 className="text-3xl font-black mb-10 uppercase tracking-tighter">Pénztár</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* BAL OLDAL: ADATOK (2/3 rész) */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* 1. Szállítási cím (Amit kitaláltunk, hogy itt kérünk be) */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <span className="bg-black text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
              Szállítási adatok
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">Város</Label>
                <Input id="city" placeholder="Budapest" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="zip">Irányítószám</Label>
                <Input id="zip" placeholder="1051" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="address">Utca, házszám</Label>
                <Input id="address" placeholder="Kossuth Lajos utca 1." />
              </div>
            </div>
          </section>

          {/* 2. Fizetési mód választó */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <span className="bg-black text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
              Fizetési mód
            </h2>
            <RadioGroup 
              defaultValue="card" 
              onValueChange={(v) => setPaymentMethod(v as 'card' | 'cod')}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem value="card" id="card" className="peer sr-only" />
                <Label
                  htmlFor="card"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-blue-600 [&:has([data-state=checked])]:border-blue-600 cursor-pointer transition-all"
                >
                  <CreditCard className="mb-3 h-6 w-6" />
                  <span className="font-bold">Bankkártya</span>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="cod" id="cod" className="peer sr-only" />
                <Label
                  htmlFor="cod"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-blue-600 [&:has([data-state=checked])]:border-blue-600 cursor-pointer transition-all"
                >
                  <Truck className="mb-3 h-6 w-6" />
                  <span className="font-bold">Utánvét</span>
                </Label>
              </div>
            </RadioGroup>
          </section>

          {/* 3. Kártya adatok (Csak ha card van kiválasztva) */}
          {paymentMethod === 'card' && (
            <section className="animate-in fade-in slide-in-from-top-4 duration-300">
              <Card className="border-gray-100 shadow-sm bg-gray-50/50">
                <CardHeader>
                  <CardTitle className="text-sm uppercase tracking-wider text-gray-500 font-bold">Kártya adatok</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Kártyaszám</Label>
                    <Input placeholder="0000 0000 0000 0000" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Lejárat</Label>
                      <Input placeholder="MM/YY" />
                    </div>
                    <div className="space-y-2">
                      <Label>CVC</Label>
                      <Input placeholder="123" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          )}
        </div>

        {/* JOBB OLDAL: ÖSSZEGZÉS (1/3 rész) */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-6">
            <h3 className="text-lg font-bold">Rendelésed</h3>
            
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={`${item.id}-${item.meret}`} className="flex gap-3 text-sm">
                  <img 
                    src={`/kepek/${item.nev}/${item.kep}`} 
                    className="w-12 h-12 rounded object-cover border" 
                    alt={item.nev} 
                  />
                  <div className="flex-1">
                    <p className="font-bold line-clamp-1">{item.nev}</p>
                    <p className="text-gray-400">{item.meret} EU x {item.mennyiseg}</p>
                  </div>
                  <p className="font-bold">{(item.ar * item.mennyiseg).toLocaleString()} Ft</p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t space-y-2">
              <div className="flex justify-between text-gray-500">
                <span>Szállítás</span>
                <span className="text-green-600 font-bold uppercase text-xs">Ingyenes</span>
              </div>
              <div className="flex justify-between text-xl font-black pt-2">
                <span>Összesen</span>
                <span>{totalSum ? totalSum.toLocaleString() : "0"} Ft</span>
              </div>
            </div>

            <Button className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-lg font-bold rounded-xl shadow-lg">
              Rendelés befejezése
            </Button>
          </div>
        </div>

      </div>
    </div>
  )
}