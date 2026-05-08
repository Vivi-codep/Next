import Image from 'next/image';
import hero from '@/../public/Hero.png';

export default function Hero() {
  return (
    <section className='relative overflow-hidden bg-white px-[8%] pb-16 pt-12 lg:px-[10%] lg:pt-14'>
      <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 lg:flex-row lg:items-center'>

        {/* TEXTO */}
        <div className='w-full lg:w-1/2 lg:-mt-6'>
          <div className='hero-content max-w-[620px]'>

            <h1 className='font-golos text-5xl font-semibold leading-[1.05] tracking-[-2px] text-[var(--black)] md:text-6xl lg:text-[5rem]'>

              <span className='block'>
                Sabor de casa.
              </span>

              <span className='mt-4 flex items-center gap-3 text-[var(--second)]'>
                <span className='h-3 w-3 rounded-full bg-[var(--second)] shadow-sm'></span>

                <span className='text-[2.2rem] font-semibold lg:text-[2.5rem]'>
                  Feito com carinho
                </span>
              </span>

              <span className='mt-3 block'>
                todos os dias fresquinho pra você.
              </span>

            </h1>

            <p className='font-golos mt-7 max-w-[520px] text-lg leading-relaxed text-gray-500 md:text-xl'>
              Entregas grátis em pedidos acima de{' '}
              <span className='font-semibold text-[var(--second)]'>
                R$39,90
              </span>
            </p>

            <div className='mt-10 flex flex-wrap items-center gap-4'>

              {/* BOTÃO PRINCIPAL */}
              <button className='font-golos rounded-xl bg-[var(--second)] px-7 py-3 text-lg font-semibold text-black transition-all duration-300 hover:scale-[1.03] hover:shadow-xl active:scale-95'>
                Fazer Pedido
              </button>

              {/* BOTÃO SECUNDÁRIO */}
              <button className='font-golos rounded-xl border border-[#e7dfb2] bg-transparent px-7 py-3 text-lg font-medium text-[var(--black)] transition-all duration-300 hover:border-[var(--second)] hover:text-[var(--second)] active:scale-95'>
                Ver Cardápio
              </button>

            </div>

          </div>
        </div>

        {/* IMAGEM */}
        <div className='flex w-full justify-center lg:w-1/2 lg:justify-end'>
          <div className='hero-image relative flex w-full justify-center lg:justify-end'>

            <div className='border-shap1'></div>
            <div className='border-shap2'></div>

            <div className='hero-ring -left-6 -top-6'></div>
            <div className='hero-ring -bottom-8 left-10'></div>
            <div className='hero-ring -right-6 top-1/2 -translate-y-1/2'></div>

            <Image
              src={hero}
              alt='Imagem da padaria'
              priority
              className='relative z-10 w-full max-w-[760px] drop-shadow-2xl md:w-[90%] lg:w-[102%]'
            />

          </div>
        </div>

      </div>
    </section>
  );
}