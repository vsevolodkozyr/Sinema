import { FooterNav } from "@/src/components/layouts/FooterNav";
import { Logo } from "@/src/components/layouts/Logo";
import { Rights } from "@/src/components/layouts/Rights";
import { Socials } from "@/src/components/layouts/Socials";
import { Container } from "@/src/components/layouts/Container";

export function Footer() {
  return (
    // px-[80px]
    <footer className="w-full shrink-0">
      <div className="pt-[100px]">
        <Container>
          <div className="flex justify-between items-center gap-10 flex-wrap">
            <div className="flex flex-col gap-8 max-w-[467px]">
              <div className="flex flex-col gap-8">
                <Logo />
                <p className="typo-label-l text-neutral-200">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry&apos;s
                  standard dummy text ever since the 1500s, when an
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <Socials />
                <Rights />
              </div>
            </div>
            <div className="max-w-[575px] grow">
              <FooterNav />
            </div>
          </div>
        </Container>
        <div className="w-full h-[351px] relative z-0 opacity-35">
          <div className="z-2 absolute inset-0 bg-linear-to-b from-10% to-100% from-black to-transparent"></div>
          <img
            className="object-cover size-full absolute object-[50%_65%] z-1"
            src="/images/footer2.jpg"
            alt=""
          />
        </div>
      </div>
    </footer>
  );
}
