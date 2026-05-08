'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type NavLink = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Loja', href: '/' },
  { label: 'Blog', href: '/' },
  {
    label: 'Produtos',
    href: '/',
    dropdown: [
      { label: 'Pães', href: '/paes' },
      { label: 'Doces', href: '/doces' },
      { label: 'Bebidas', href: '/bebidas' },
    ],
  },
  { label: 'Fale Conosco', href: '/' },
];

export default function BottomNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>(
    {},
  );
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (label: string) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setOpenDropdowns({});
  };

  return (
    <div
      className={`w-full bg-white py-5 shadow-sm transition-all duration-500 ${
        isFixed ? 'fixed-nav fixed left-0 top-0 z-[99999]' : ''
      }`}
    >
      <div className='flex w-full items-center justify-between px-[8%] text-gray-700 lg:px-[16%]'>

        {/* Logo mobile */}
        <Link
          href='/'
          className='font-audiowide text-3xl font-bold text-black lg:hidden'
        >
          Granovic<span className='text-[var(--second)]'>Padaria</span>
        </Link>

   {/* Logo desktop quando fixar */}
<Link
  href='/'
  className={`flex items-center font-lufga text-[2rem] font-bold tracking-[-1px] text-[var(--black)] transition-all duration-300 ${
    isFixed ? 'hidden lg:flex' : 'hidden'
  }`}
>
  <span>Granovic</span>

  <span className='ml-2 font-golos text-xl font-medium uppercase tracking-[3px] text-[var(--second)]'>
    Padaria
  </span>
</Link>

        {/* Menu desktop */}
        <div className='hidden justify-center lg:flex'>
          <nav className='flex items-center gap-8'>

            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label} className='group relative'>

                  <Link
                    href={link.href}
                    className='font-golos flex items-center gap-1 font-bold text-[var(--black)] transition-all duration-300 hover:text-[var(--second)]'
                  >
                    {link.label}

                    <Image
                      src='/Menu-dot.svg'
                      alt='ícone do menu'
                      width={10}
                      height={10}
                    />
                  </Link>

                  {/* DROPDOWN */}
                  <div className='absolute left-0 top-full z-[99999] hidden min-w-[190px] rounded-xl border border-[#f3e6a4] bg-white p-2 shadow-xl group-hover:block'>

                    {link.dropdown.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className='font-golos block rounded-lg px-4 py-3 text-[var(--black)] transition-all duration-300 hover:text-[#c79b00]'
                      >
                        {item.label}
                      </Link>
                    ))}

                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className='font-golos flex items-center gap-1 font-bold text-[var(--black)] transition-all duration-300 hover:text-[var(--second)]'
                >
                  {link.label}

                  <Image
                    src='/Menu-dot.svg'
                    alt='ícone do menu'
                    width={10}
                    height={10}
                  />
                </Link>
              ),
            )}

          </nav>
        </div>

        {/* Direita desktop */}
        <div className='hidden items-center gap-6 lg:flex'>

          <Link
            href='/login'
            className='font-golos border-b border-gray-400 font-semibold text-[var(--black)] transition-all duration-300 hover:border-[var(--second)] hover:text-[var(--second)]'
          >
            Login / Cadastro
          </Link>

          <Link
            href='/carrinho'
            className='relative text-3xl text-[var(--black)] transition-all duration-300 hover:scale-110 hover:text-[var(--second)]'
            aria-label='Carrinho'
          >
            <i className='bi bi-cart3'></i>

            <span className='absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white'>
              2
            </span>
          </Link>

        </div>

        {/* Mobile */}
        <div className='flex items-center justify-end gap-4 lg:hidden'>

          <Link
            href='/carrinho'
            className='relative text-2xl text-[var(--black)]'
            aria-label='Carrinho'
          >
            <i className='bi bi-cart3'></i>

            <span className='absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white'>
              2
            </span>
          </Link>

          <button
            type='button'
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className='text-2xl text-[var(--black)] transition-all duration-300 hover:text-[var(--second)]'
            aria-label='Abrir menu'
          >
            <i
              className={mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'}
            ></i>
          </button>

        </div>
      </div>

      {/* Menu mobile */}
      {mobileMenuOpen && (
        <div className='relative z-[99999] mt-3 border-t border-gray-200 bg-white lg:hidden'>

          <nav className='flex flex-col px-[6%] py-4'>

            <Link
              href='/'
              onClick={closeMobileMenu}
              className='font-golos border-b border-gray-100 px-2 py-3 font-semibold text-[var(--black)] transition-all duration-300 hover:text-[var(--second)]'
            >
              Login / Register
            </Link>

            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label} className='border-b border-gray-100 py-1'>

                  <button
                    type='button'
                    onClick={() => toggleDropdown(link.label)}
                    className='font-golos flex w-full items-center justify-between rounded-md px-2 py-3 text-left font-semibold text-[var(--black)] transition-all duration-300 hover:text-[var(--second)]'
                  >
                    {link.label}

                    <i
                      className={`ri-arrow-down-s-line transition-transform duration-300 ${
                        openDropdowns[link.label] ? 'rotate-180' : ''
                      }`}
                    ></i>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openDropdowns[link.label] ? 'max-h-60' : 'max-h-0'
                    }`}
                  >
                    <div className='flex flex-col gap-2 bg-[#fff8dc] p-2'>

                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={closeMobileMenu}
                          className='font-golos rounded-lg bg-white px-3 py-2 text-sm text-[var(--black)] transition-all duration-300 hover:text-[#c79b00]'
                        >
                          {item.label}
                        </Link>
                      ))}

                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className='font-golos border-b border-gray-100 px-2 py-3 font-semibold text-[var(--black)] transition-all duration-300 hover:text-[var(--second)]'
                >
                  {link.label}
                </Link>
              ),
            )}

            {/* Redes sociais */}
            <div className='mt-4 flex items-center gap-4 px-2 text-2xl text-[var(--black)]'>

              <Link href='https://instagram.com' aria-label='Instagram'>
                <i className='bi bi-instagram transition-all duration-300 hover:text-[var(--second)]'></i>
              </Link>

              <Link href='https://facebook.com' aria-label='Facebook'>
                <i className='bi bi-facebook transition-all duration-300 hover:text-[var(--second)]'></i>
              </Link>

              <Link href='https://wa.me/5512999995555' aria-label='WhatsApp'>
                <i className='bi bi-whatsapp transition-all duration-300 hover:text-[var(--second)]'></i>
              </Link>

            </div>

          </nav>
        </div>
      )}
    </div>
  );
}