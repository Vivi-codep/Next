'use client'

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import ProductData from '@/app/JsonData/ProductsData.json';

import { ToastContainer, toast } from 'react-toastify';

import Image from 'next/image';
import Link from 'next/link';

export default function Trending() {

    const addToWishlist = (product: any) => {
        const stored = localStorage.getItem('wishlist');
        let wishlist = stored ? JSON.parse(stored) : [];

        wishlist.push(product);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));

        toast.success('Adicionado aos favoritos');
    };

    const addCart = (product: any) => {
        const stored = localStorage.getItem('cart');
        let cart = stored ? JSON.parse(stored) : [];

        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));

        toast.success('Adicionado ao carrinho');
    };

    return (
        <>
            <div className="px-[8%] py-20 lg:px-[16%]">

                {/* TOPO */}
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

                    <div>

                        <span className='font-mono text-sm uppercase tracking-[3px] text-[var(--second)]'>
                            Produtos fresquinhos
                        </span>

                        <h2 className="font-lufga mt-3 text-5xl font-medium leading-tight text-[var(--black)]">
                            Os queridinhos da nossa padaria
                        </h2>

                        <p className="font-golos mt-3 max-w-[600px] text-lg text-gray-500">
                            Pães artesanais, doces especiais e sabores preparados
                            diariamente com carinho para deixar seu café ainda
                            mais gostoso.
                        </p>

                    </div>

                    <div>
                        <button className="font-golos cursor-pointer rounded-xl bg-[#E8E4D8] px-7 py-3 text-lg font-semibold text-[#4B4B4B] transition-all duration-300 hover:bg-[var(--second)] hover:text-black hover:scale-105 hover:shadow-lg">
                            Ver cardápio
                        </button>
                    </div>

                </div>

                {/* SWIPER */}
                <div className='trending-swiper mt-16'>

                    <Swiper
                        slidesPerView={4}
                        spaceBetween={20}
                        loop={true}
                        modules={[Autoplay]}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            1200: { slidesPerView: 4 },
                            991: { slidesPerView: 3 },
                            575: { slidesPerView: 1 },
                            0: { slidesPerView: 1 },
                        }}
                    >

                        {ProductData.slice(0, 5).map((item, index) => (

                            <SwiperSlide key={index}>

                                <div className='product-card cursor-pointer'>

                                    <div className='product-image relative overflow-hidden rounded-2xl'>

                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            width={500}
                                            height={500}
                                            className='h-full w-full rounded-2xl object-cover transition duration-300 hover:scale-105'
                                        />

                                        <span className='absolute left-3 top-3 rounded-full bg-white px-4 py-1 font-mono text-sm shadow'>
                                            {item.off}
                                        </span>

                                        <div className='absolute right-5 top-5 flex flex-col gap-2'>

                                            <i
                                                onClick={() => addToWishlist(item)}
                                                className='bi bi-balloon-heart product-icon flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#E8E4D8]/95 text-[#4B4B4B] shadow-md backdrop-blur-sm transition-all duration-300 hover:bg-[var(--second)] hover:text-black hover:scale-110'
                                            ></i>

                                            <i
                                                onClick={() => addCart(item)}
                                                className='bi bi-cart3 product-icon flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#E8E4D8]/95 text-[#4B4B4B] shadow-md backdrop-blur-sm transition-all duration-300 hover:bg-[var(--second)] hover:text-black hover:scale-110'
                                            ></i>

                                        </div>

                                        <div className='product-btn absolute bottom-5 left-1/2 -translate-x-1/2'>

                                            <Link href={`/UI-Components/Shop/${item.id}`}>

                                                <button className='font-golos w-full cursor-pointer rounded-full bg-[#E8E4D8] px-6 py-3 text-lg font-semibold text-[#4B4B4B] transition-all duration-300 hover:bg-[var(--second)] hover:text-black hover:scale-105 hover:shadow-xl lg:w-auto'>
                                                    Comprar
                                                </button>

                                            </Link>

                                        </div>

                                    </div>

                                    <Link href={`/UI-Components/Shop/${item.id}`}>

                                        <div className='product-content z-10 mt-5'>

                                            <div className='flex items-center justify-between gap-4'>

                                                <h2 className='font-lufga pr-5 text-xl font-medium text-[var(--black)]'>
                                                    {item.title}
                                                </h2>

                                                <h3 className='font-mono text-2xl font-semibold text-[var(--black)]'>
                                                    {item.price}
                                                </h3>

                                            </div>

                                        </div>

                                    </Link>

                                </div>

                            </SwiperSlide>

                        ))}

                    </Swiper>

                </div>

            </div>

            <ToastContainer
                position='top-right'
                autoClose={1500}
            />

        </>
    )
}