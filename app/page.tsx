"use client"
 
import { motion, useScroll, useTransform } from "framer-motion"

function Parallax() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0,500], [0,-100])

  return(
    <motion.div style={{ y }} className="text-6xl font-bold">
      Saiph Team 
    </motion.div>
  )
}

function AnimatedText({text=""}){
  const texto = text
  return (
    <h1 className="text-4xl font-bold flex flex-wrap justify-center">
      {texto.split(" ").map((word, i) => (
        <motion.span
        key={i}
        initial={{opacity:0, y:20}}
        whileInView={{opacity:1, y:0}}
        transition={{delay: i * 0.1}}
        viewport={{once:false}}
        className="mr-2 py-5">
          {word}
        </motion.span>
      ))}
    </h1>
  )
}

export default function Home(){
  return(
    <main className="relative min-h-screen bg-[#0B0F1A] text-white overflow-hidden">
      
      {/*GLOW BACKGROUND*/}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/30 rounded-fill blur-[150px]"></div>
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]"></div>
      
      {/*Hero*/}
      <section className="min-h-screen flex items-center justify-center px-6 text-center relative z-10">
        <motion.div
          initial={{opacity: 0 , y: 40}}
          animate={{opacity: 1 , y: 0}}
          transition={{duration: 0.8}}
          className="max-w-3xl"
          >

            <Parallax />

            <p className="text-lg text-gray-300 mb-8">
              Toda grande presenca comeca pela base
              Criamos landing pages modernas, estrategicas e feitas para destacar sua marca no digital
            </p>
        
            <motion.button
            whileHover={{scale: 1.05}}
            whileTap={{scale:0.95}}
            className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-lg font-medium"
            >
              Construir minha base
            </motion.button>
          </motion.div>
        </section>

    <motion.div
    initial={{width: 0}}
    whileInView={{width: "300px"}}
    transition={{duration: 1.5}}
    viewport={{once: false}}
    className="h-1 bg-blue-500 mx-auto mb-8">

    </motion.div>

    {/*Servicos*/}
    <section className="py-24 px-6 relative z-10">
      <motion.div
      initial={{opacity:0 , y:40}}
      whileInView={{opacity:1, y:0}}
      transition={{duration: 0.8}}
      viewport={{once:false}}
      className="max-w-6xl mx-auto text-center"
      >
        <AnimatedText text={"Nossos Servicos"}/>

        <div className="grid md:grid-cols-3 gap-8">

          {/*Card 1*/}
          <motion.div
          whileHover={{y:-10, rotateX: 5, rotateY:5}}
          transition={{type:"spring", stiffness: 300}}
          className="bg-[#111827] p-8 rounded-2xl shadow-lg"
          >

            <h3 className="text-xl font-semibold mb-4">
              Landing Estrategica
            </h3>

            <p className="text-gray-4000">
              Estrutura para conversao, com copy pensada e foco em resultado.
            </p>
          </motion.div>

          {/*Card 2*/}
          <motion.div
          whileHover={{y:-10, rotateX: -5, rotateY:5}}
          transition={{type:"spring", stiffness: 300}}
          className="bg-[#111827] p-8 rounded-2xl shadow-lg"
          >
             <h3 className="text-xl font-semibold mb-4">
              Design Interativo
            </h3>

            <p className="text-gray-4000">
              Animacoes suaves e experiencia moderna que destacam sua marca
            </p>
          </motion.div>

          {/*Card 3*/}
          <motion.div
          whileHover={{y:-10, rotateX: 5, rotateY:5}}
          transition={{type:"spring", stiffness: 300}}
          className="bg-[#111827] p-8 rounded-2xl shadow-lg"
          >
             <h3 className="text-xl font-semibold mb-4">
              Integracoes Inteligentes
            </h3>

            <p className="text-gray-4000">
              APIs, automacoes e estruturas tecnicas para crescimento digital
            </p>
          </motion.div>

        </div>
      </motion.div>
    </section>


      {/*CTA FINAL*/}
      <section className="py-24 px-6 text-center relative z-10">
        <motion.div
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{duration: 1}}
      viewport={{once:false}}
      className="max-w-2xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-6">
          Pronto para construir sua base digital?
        </h2>

        <motion.button
        whileHover={{scale:1.05}}
        whileTap={{scale:0.95}}
        className="bg-blue-600 houver:bg-blue-700 transition px-8 py-4 rounded-lg font-medium">
          Falar com a Saiph
        </motion.button>
      </motion.div>
      </section>

    {/*Quem somos*/}
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative z-10">
      <motion.div
      initial={{opacity:0, y:20}}
      whileInView={{opacity:1, y:0}}
      transition={{duration: 0.8}}
      viewport={{once:false}}
      className="text-4xl font-bold mb-12"
      >
       <AnimatedText text={"Por que escolher a Saiph Team?"}/>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {/*Card 1*/}
         <motion.div
         initial={{opacity : 0, y: -4}}
         whileInView={{opacity:1}}
         transition={{duration: 1, type:"spring", stiffness: 300}}
         viewport={{once:false}}
         >
          <AnimatedText text={"Quem Somos?"}/>
          <motion.p 
            initial={{opacity:0, y:20}}
            whileInView={{opacity:1, y:0}}
            transition={{duration: 0.8}}
            viewport={{once:false}}
            className="text-gray-400 mt-4">
            
           A Saiph Team nasceu da união entre tecnologia, estratégia e visão criativa.
Somos uma equipe formada por estudantes de Sistemas de Informação e profissionais com base técnica sólida, movidos pela ideia de construir a base digital que toda empresa precisa para ser vista.

Assim como a estrela Saiph sustenta a constelação de Órion, acreditamos que toda grande presença online começa por uma estrutura bem planejada. Não criamos apenas páginas — construímos experiências digitais estratégicas, modernas e orientadas a resultado.

Nosso foco está em landing pages que combinam design interativo, performance e inteligência técnica, utilizando as melhores ferramentas do mercado e o apoio estratégico da IA.
          </motion.p>
         </motion.div>

        {/*Card 2*/}
        <motion.div
         initial={{opacity : 0, y: -4}}
         whileInView={{opacity:1}}
         whileHover={{y:-10, rotateX: 3, rotateY:3}}
         transition={{duration: 1, type:"spring", stiffness: 300}}
         viewport={{once:false}}
         className="bg-[#111827] p-8 rounded-2xl shadow-lg">
          <AnimatedText text={"O que nos diferencia!"}/>
          <label htmlFor=""></label>

          <ul>

            <li>🚀 Estrutura pensada para conversão<br /></li>

            <li>🎨 Design moderno e interativo <br /></li>

            <li>⚙️ Integrações e automações inteligentes <br /></li>

            <li>📊 Foco em resultado, não apenas estética <br /></li>

            <li>🧠 Tecnologia + estratégia de comunicação <br /></li>

            <li>🌌 Identidade forte e visão de longo prazo</li>

          </ul>

         </motion.div>
        
      </div> 
    </section>
    </main>
  )
}