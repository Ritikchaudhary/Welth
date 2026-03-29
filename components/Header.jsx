import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Button } from './ui/button'
import { LayoutDashboard, PenBox } from 'lucide-react'

const Header = () => {
  return (
    <div className="fixed mt-0 w-full p-2 border-b-2 bg-white/70 backdrop-blur-md z-50">

      <nav className="container px-4 flex items-center justify-between">
        <Link href="/">
          <Image 
            src="/logo.png"
            alt="Welth logo"
            height={60}
            width = {200}
            className="h-12 w-auto object-contain"
          />
        </Link>

        <div className="flex gap-3">
          <Show when="signed-in">
            <Link href="/dashboard" >
              <Button variant="outline" className="flex items-center gap-2 cursor-pointer">
                <LayoutDashboard/>
                <span className="hidden md:inline">Dashboard</span>
              </Button>
            </Link>

            <Link href="/transactions/create" >
              <Button className="flex items-center gap-2 cursor-pointer">
                <PenBox/>
                <span className="hidden md:inline">Transaction</span>
              </Button>
            </Link>
          </Show>


          <Show when="signed-out">
            <div className="flex items-center gap-4">
              <SignInButton forceRedirectUrl={"/dashboard"}>
                <Button variant="outline" className="cursor-pointer">Login</Button>
              </SignInButton>

              <SignUpButton>
                <Button className="cursor-pointer">Signup</Button>
              </SignUpButton>
            </div>
          </Show>

          <Show when="signed-in">
            <UserButton 
              appearance={{
                elements: {
                  avatarBox: {
                    width: "32px",
                    height: "32px"
                  }
                }
              }}
            />
          </Show>
        </div>
        </nav>
    </div>
  )
}

export default Header