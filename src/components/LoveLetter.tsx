import { motion } from "motion/react";
import { FloatingHearts } from "./Particles";

export function LoveLetter() {
  return (
    <section
      id="surpresa"
      className="relative min-h-screen w-full overflow-hidden px-4 py-24"
      style={{
        background:
          "radial-gradient(ellipse at top, oklch(0.22 0.12 18) 0%, oklch(0.08 0.04 20) 70%)",
      }}
    >
      <FloatingHearts />

      <motion.div
        initial={{ opacity: 0, y: 80, rotateX: -20 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="paper-card relative z-10 mx-auto max-w-2xl rounded-2xl p-10 sm:p-14 md:p-16"
        style={{ perspective: 1000 }}
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
            className="mb-4 inline-block text-4xl"
          >
            ❤️
          </motion.div>
          <h2 className="font-script text-4xl leading-tight text-[oklch(0.4_0.22_22)] sm:text-5xl md:text-6xl">
            Para o amor da minha vida
          </h2>
          <div className="mx-auto my-8 h-px w-24 bg-[oklch(0.5_0.2_22/0.4)]" />
        </div>

        <div className="font-display space-y-5 text-base leading-relaxed text-[oklch(0.25_0.05_30)] sm:text-lg">
          <p className="font-script text-2xl text-[oklch(0.45_0.22_22)]">Meu amor,</p>
          <p>
            Cada dia ao seu lado é uma nova aventura — como se o mundo ganhasse
            cores mais vivas só porque você existe nele comigo. Você é a minha
            pessoa, meu lar, meu riso fácil no fim do dia.
          </p>
          <p>
            Se eu pudesse escolher um super poder, escolheria parar o tempo nos
            momentos com você. Mas como não posso, prometo guardar cada um
            deles no coração — e construir muitos outros pela frente.
          </p>
          <p>
            Obrigado por ser meu universo inteiro.{" "}
            <span className="font-script text-2xl text-[oklch(0.5_0.25_22)]">
              Te amo hoje, amanhã e sempre.
            </span>
          </p>
          <p className="pt-4 text-right font-script text-3xl text-[oklch(0.45_0.22_22)]">
            — Com todo o meu amor,
            <br />
            Leo ❤️
          </p>
        </div>

        {/* corner hearts */}
        <span className="absolute -top-4 -left-4 text-3xl drop-shadow-[0_0_10px_oklch(0.7_0.28_20)]">❤</span>
        <span className="absolute -bottom-4 -right-4 text-3xl drop-shadow-[0_0_10px_oklch(0.7_0.28_20)]">❤</span>
      </motion.div>
    </section>
  );
}