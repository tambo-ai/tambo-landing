import cn from 'clsx'
import { Handshake, Shield } from 'lucide-react'
import { Theme } from '~/app/(pages)/_components/theme'
import { Wrapper } from '~/app/(pages)/_components/wrapper'
import { HashPattern } from '~/app/(pages)/home/_components/hash-pattern'
import { SocialCard } from '~/app/(pages)/home/_sections/social-proof'
import { socials } from '~/app/(pages)/home/_sections/social-proof/data'
import { FooterContent } from '~/components/footer-content'
import { Link } from '~/components/link'
import { siteConfig } from '~/libs/config'
import { getDiscordMembers } from '~/libs/discord'
import { getGitHubStars } from '~/libs/github'
import { ScrollToTop } from '~/libs/scroll-to-top'
import s from './contact-us.module.css'

export default async function ContactUsPage() {
  const [githubStars, discordMembers] = await Promise.all([
    getGitHubStars(),
    getDiscordMembers(),
  ])

  return (
    <Theme theme="light" global>
      <ScrollToTop />
      <div className="min-h-dvh flex flex-col bg-white">
        <Wrapper githubStars={githubStars} discordMembers={discordMembers} />
        <main className="flex-1">
          <div
            className={cn(
              'dr-pt-80 dr-px-20 dr-pb-80 dt:dr-pt-120 dt:dr-px-40 dt:dr-pb-60 relative overflow-x-hidden',
              s.container
            )}
          >
            <HashPattern className="absolute inset-0 text-teal opacity-[0.06] pointer-events-none" />

            <div className="w-full max-w-[1100px] mx-auto relative z-10 dt:grid dt:grid-cols-[1fr_minmax(0,480px)] dt:dr-gap-100 dt:items-center">
              {/* Left Column - Value Props */}
              <div className="dt:dr-max-w-500">
                {/* Mobile: Centered header */}
                <div className="text-center dr-mb-48 dr-mt-48 dt:hidden">
                  <h1 className="typo-h3 text-black dr-mb-20">
                    Partner with Tambo
                  </h1>
                  <p className="typo-p-l text-black dr-max-w-340 mx-auto leading-[1.6]">
                    We're working closely with select teams building agents in
                    React apps. Get direct access to Tambo's founders.
                  </p>
                </div>

                {/* Desktop: Full value props */}
                <div className="hidden dt:block">
                  <h1 className="typo-h1 text-black dr-mb-32">
                    Partner with Tambo
                  </h1>

                  <div className="dr-mb-40">
                    <div className="flex items-start dr-gap-16 dr-mb-24">
                      <Handshake className="dr-w-24 dr-h-24 flex-shrink-0 dr-mt-4 text-forest" />
                      <div>
                        <span className="typo-p-bold text-black">
                          Become a Design Partner.
                        </span>{' '}
                        <span className="typo-p text-black opacity-80">
                          We're working closely with select teams building
                          agents in React apps. Get direct access to Tambo's
                          founders for expert help.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start dr-gap-16">
                      <Shield className="dr-w-24 dr-h-24 flex-shrink-0 dr-mt-4 text-forest" />
                      <div>
                        <span className="typo-p-bold text-black">
                          Enterprise Support.
                        </span>{' '}
                        <span className="typo-p text-black opacity-80">
                          We'll help you set up on-prem, SSO, SOC 2, HIPAA,
                          whatever your security and compliance needs.
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Solink Quote Card */}
                  <SocialCard
                    className="[&>div:first-child]:dr-p-24 [&_p]:typo-p [&_.typo-p-bold]:dr-text-16"
                    social={socials[0]}
                  />
                </div>
              </div>

              {/* Right Column - Static Shutdown Notice */}
              <div className="w-full dr-max-w-480 dt:max-w-full mx-auto dt:mx-0">
                <div className="rounded-lg border border-dark-grey bg-white dr-p-24 dt:dr-p-32 flex flex-col dr-gap-16">
                  <h2 className="typo-h4 text-black">
                    Tambo Cloud has shut down
                  </h2>
                  <p className="typo-p text-black opacity-80">
                    The contact form is no longer active. Tambo Cloud shut down
                    on October 31, 2026, and the repository is archived.
                  </p>
                  <p className="typo-p text-black opacity-80">
                    Read the{' '}
                    <Link
                      href={siteConfig.links.shutdownPost}
                      className="underline underline-offset-2"
                    >
                      shutdown announcement
                    </Link>
                    , join the community on{' '}
                    <Link
                      href={siteConfig.links.discord}
                      className="underline underline-offset-2"
                    >
                      Discord
                    </Link>
                    , or see what the team is building now at{' '}
                    <Link
                      href="https://usecharming.com"
                      className="underline underline-offset-2"
                    >
                      Charming
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
        <FooterContent />
      </div>
    </Theme>
  )
}
