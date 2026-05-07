import Image from 'next/image';

export default function Hero() {
  return (
    <section className="bg-[var(--prim-light)] px-[8%] py-12 lg:px-[10%]">
      
      {/* Container principal */}
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 lg:flex-row">
        
        {/* Coluna da esquerda */}
        <div className="w-full lg:w-1/2">
          <div className="hero-content">
            
            <h1 className="GolosText text-5xl font-semibold leading-[1.05] text-[var(--black)] md:text-6xl lg:text-[5rem]">
              Seu estilo começa aqui.

              <span className="mt-2 flex items-center gap-3">
                <Image
                  src="/hero-shape1.png"
                  alt="icone decorativo"
                  width={48}
                  height={48}
                  className="h-10 w-10 md:h-12 md:w-12"
                />
                <span className="text-[var(--second)]">
                  Moda feita
                </span>
              </span>

              <span className="block">
                com amor e cuidado.
              </span>
            </h1>

          </div>
        </div>

        {/* Efeitos */}
        <div className="hero-shape3"></div>
        <div className="hero-shape4"></div>

      </div>
    </section>
  );
}