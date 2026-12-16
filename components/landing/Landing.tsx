import Image from 'next/image';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import GlobalStyles from '@mui/material/GlobalStyles';
import Typography from '@mui/material/Typography';
import { BrandLogo } from '@/components/brand/BrandLogo';

/** WhatsApp number for access requests (India, +91). */
const WHATSAPP_NUMBER = '916282434535';
const WHATSAPP_TEXT = 'Hi, I would like access to the DV360 Simulator (360sim.tech).';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

const BLUE = '#1a73e8';
const INK = '#202124';
const MUTED = '#5f6368';
const LINE = '#dadce0';
const SOFT = '#f8f9fa';
const WA_GREEN = '#25d366';

const practise = [
  {
    title: 'Campaigns, IOs and line items',
    body: 'Build the full DV360 structure: campaign goal and KPI, insertion order budget and pacing, line items with bids.',
  },
  {
    title: 'Targeting',
    body: 'Geography with radius and points of interest, apps and URLs, brand suitability, and the audience builder with size estimates.',
  },
  {
    title: 'Audiences',
    body: 'Create custom lists, combine them with AND groups and exclusions, and see what that does to reach.',
  },
  {
    title: 'Creatives and inventory',
    body: 'Attach display and video creatives, pick exchanges and deals, and see which line items can serve.',
  },
  {
    title: 'YouTube line items',
    body: 'Set up YouTube and video line items the way the real tool asks for them.',
  },
  {
    title: 'Reports',
    body: 'Run instant and offline reports on your own sandbox data: impressions, clicks, spend, by hour and by day.',
  },
];

const highlights = [
  'Your own private sandbox',
  'Follows the real DV360 layout',
  'Time moves forward, delivery fills in',
  'No real ads, no real spend',
];

export const faqs = [
  {
    q: 'Is this the real Display & Video 360?',
    a: 'No. It is a training simulator that follows the real DV360 layout. No real ads run and no money is spent. It is not affiliated with or endorsed by Google.',
  },
  {
    q: 'Do I need a DV360 login of my own?',
    a: 'No. Message us on WhatsApp with your name and email and we create your account. Your sandbox, with an advertiser and sample creatives, builds in about a minute.',
  },
  {
    q: 'How do I see results if no real ads run?',
    a: 'Activate what you built. The simulator moves time forward and fills in delivery, so you can read impressions, clicks and spend and then fix your setup.',
  },
  {
    q: 'Can a whole class or team join?',
    a: 'Yes. Tell us you are joining with a class when you message. Every person gets their own seat and their own sandbox.',
  },
];

const steps = [
  {
    n: '1',
    title: 'Ask for access',
    body: 'Message us on WhatsApp with your name and email. Tell us if you are joining with a class.',
  },
  {
    n: '2',
    title: 'Get your login',
    body: 'We create your account. Your own sandbox, with an advertiser and sample creatives, builds in about a minute.',
  },
  {
    n: '3',
    title: 'Practise on a running clock',
    body: 'Activate what you built. The simulator moves time forward and fills in delivery, so you can read results and fix things.',
  },
];

const forWho = [
  'Students who want to say "I have used DV360" in an interview and mean it',
  'Search and social marketers moving into programmatic roles',
  'Trainers who need every person in the room on their own seat',
];

function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M16.04 3C9 3 3.3 8.68 3.3 15.7c0 2.24.59 4.43 1.7 6.36L3.2 28.8l6.9-1.8a12.77 12.77 0 0 0 5.94 1.47h.01c7.03 0 12.74-5.69 12.74-12.7C28.79 8.7 23.07 3 16.04 3Zm0 23.3h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.1 1.07 1.1-3.99-.25-.41a10.5 10.5 0 0 1-1.62-5.6c0-5.83 4.76-10.57 10.62-10.57 5.85 0 10.6 4.74 10.6 10.57 0 5.84-4.76 10.6-10.55 10.6Zm5.82-7.92c-.32-.16-1.88-.92-2.17-1.03-.29-.1-.5-.16-.72.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.56-1.58-.95-.84-1.59-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.53-.72-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64s1.14 3.06 1.3 3.27c.16.21 2.24 3.41 5.43 4.78.76.33 1.35.52 1.81.67.76.24 1.45.2 2 .12.61-.09 1.88-.77 2.14-1.5.27-.74.27-1.37.19-1.5-.08-.13-.29-.21-.61-.37Z"
      />
    </svg>
  );
}

/** Fixed WhatsApp button, bottom right, on every screen size. */
export function WhatsAppFab() {
  return (
    <Box
      component="a"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Request access on WhatsApp"
      data-testid="whatsapp-cta"
      sx={{
        position: 'fixed',
        right: { xs: 16, sm: 24 },
        bottom: { xs: 16, sm: 24 },
        zIndex: 1300,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
        height: 52,
        px: { xs: 1.75, sm: 2.25 },
        borderRadius: 26,
        bgcolor: WA_GREEN,
        color: '#fff',
        fontFamily: 'inherit',
        fontWeight: 600,
        fontSize: 15,
        textDecoration: 'none',
        boxShadow: '0 4px 14px rgba(0,0,0,0.22)',
        transition: 'transform 120ms ease, box-shadow 120ms ease',
        '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 6px 18px rgba(0,0,0,0.26)' },
        '&:focus-visible': { outline: `3px solid ${INK}`, outlineOffset: 2 },
      }}
    >
      <WhatsAppIcon size={24} />
      <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
        Get access
      </Box>
    </Box>
  );
}

function Section({ children, bg, id }: { children: React.ReactNode; bg?: string; id?: string }) {
  return (
    <Box
      component="section"
      id={id}
      sx={{ bgcolor: bg, borderTop: bg ? `1px solid ${LINE}` : undefined }}
    >
      <Box sx={{ maxWidth: 1120, mx: 'auto', px: { xs: 2.5, sm: 4 }, py: { xs: 6, md: 9 } }}>
        {children}
      </Box>
    </Box>
  );
}

/** Public landing page shown at "/" to signed out visitors. */
export function Landing() {
  return (
    <Box sx={{ color: INK, bgcolor: '#fff', minHeight: '100vh' }}>
      {/* The app theme gives body a desktop min-width; this public page must fit phones. */}
      <GlobalStyles styles={{ body: { minWidth: '0 !important' } }} />
      {/* Top bar */}
      <Box
        component="header"
        sx={{
          borderBottom: `1px solid ${LINE}`,
          position: 'sticky',
          top: 0,
          bgcolor: 'rgba(255,255,255,0.96)',
          zIndex: 10,
        }}
      >
        <Box
          sx={{
            maxWidth: 1120,
            mx: 'auto',
            px: { xs: 2.5, sm: 4 },
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <BrandLogo height={30} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button
              variant="contained"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ textTransform: 'none', display: { xs: 'none', sm: 'inline-flex' } }}
            >
              Get access
            </Button>
            <Button variant="outlined" href="/sim/login" sx={{ textTransform: 'none' }}>
              Sign in
            </Button>
          </Box>
        </Box>
      </Box>

      <Box component="main">
        {/* Hero */}
        <Section>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: 'minmax(0, 1.1fr) minmax(0, 0.9fr)',
              },
              gap: { xs: 5, md: 8 },
              alignItems: 'center',
            }}
          >
            <Box>
              <Typography
                component="p"
                sx={{ color: BLUE, fontWeight: 600, fontSize: 14, letterSpacing: 0.4, mb: 1.5 }}
              >
                DV360 PRACTICE SANDBOX
              </Typography>
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: 34, md: 48 },
                  lineHeight: 1.12,
                  fontWeight: 500,
                  letterSpacing: -0.5,
                  mb: 2.5,
                }}
              >
                Learn DV360 on your own seat, before anyone gives you a real one.
              </Typography>
              <Typography
                sx={{ fontSize: { xs: 17, md: 19 }, lineHeight: 1.55, color: MUTED, mb: 4 }}
              >
                Most people never get a Display &amp; Video 360 login to practise on. Here every
                student gets a private sandbox. Build campaigns, insertion orders and line items,
                set targeting, then watch impressions, clicks and spend come in hour by hour.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<WhatsAppIcon size={20} />}
                  sx={{ textTransform: 'none', fontSize: 16, px: 3, py: 1.25 }}
                >
                  Get access on WhatsApp
                </Button>
                <Button
                  variant="text"
                  size="large"
                  href="/sim/login"
                  sx={{ textTransform: 'none', fontSize: 16, px: 2 }}
                >
                  I already have a login
                </Button>
              </Box>
              <Box
                component="ul"
                aria-label="Highlights"
                sx={{
                  m: 0,
                  mt: 3,
                  p: 0,
                  listStyle: 'none',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 1,
                }}
              >
                {highlights.map((h) => (
                  <Box
                    component="li"
                    key={h}
                    sx={{
                      border: `1px solid ${LINE}`,
                      borderRadius: 999,
                      px: 1.75,
                      py: 0.5,
                      fontSize: 13.5,
                      color: MUTED,
                      bgcolor: SOFT,
                    }}
                  >
                    {h}
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Mock of the tool: campaign → IO → line item with delivery */}
            <Box
              aria-hidden="true"
              sx={{
                border: `1px solid ${LINE}`,
                borderRadius: 3,
                boxShadow: '0 10px 30px rgba(60,64,67,0.15)',
                overflow: 'hidden',
                bgcolor: '#fff',
                fontSize: 13,
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  px: 2,
                  py: 1.25,
                  borderBottom: `1px solid ${LINE}`,
                  bgcolor: SOFT,
                  display: 'flex',
                  gap: 0.75,
                }}
              >
                {['#ea4335', '#fbbc04', '#34a853'].map((c) => (
                  <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c }} />
                ))}
              </Box>
              <Box sx={{ p: 2.5 }}>
                <Typography sx={{ fontSize: 12, color: MUTED, mb: 0.5 }}>
                  Demo advertiser › Winter sale › Prospecting IO
                </Typography>
                <Typography sx={{ fontSize: 18, fontWeight: 500, mb: 1 }}>Line items</Typography>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    fontSize: 12,
                    color: '#1e8e3e',
                    mb: 1.5,
                    '@keyframes simPulse': { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.3 } },
                    '& .dot': {
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: '#1e8e3e',
                      animation: 'simPulse 1.6s ease-in-out infinite',
                    },
                    '@media (prefers-reduced-motion: reduce)': { '& .dot': { animation: 'none' } },
                  }}
                >
                  <span className="dot" />
                  Simulated clock running
                </Box>
                <Box sx={{ overflowX: 'auto' }}>
                  <Box
                    component="table"
                    sx={{
                      width: '100%',
                      minWidth: 300,
                      borderCollapse: 'collapse',
                      '& th, & td': { textAlign: 'left', py: 1, borderBottom: `1px solid ${LINE}` },
                      '& th': { color: MUTED, fontWeight: 500, fontSize: 12 },
                      '& td.n, & th.n': { textAlign: 'right' },
                    }}
                  >
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Status</th>
                        <th className="n">Impr.</th>
                        <th className="n">Clicks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Display 300x250', 'Active', '48,210', '96'],
                        ['Video 15s', 'Active', '21,904', '41'],
                        ['Retargeting', 'Draft', '0', '0'],
                      ].map(([name, status, impr, clicks]) => (
                        <tr key={name}>
                          <td>{name}</td>
                          <td>
                            <Box
                              component="span"
                              sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}
                            >
                              <Box
                                component="span"
                                sx={{
                                  width: 8,
                                  height: 8,
                                  borderRadius: '50%',
                                  bgcolor: status === 'Active' ? '#1e8e3e' : '#9aa0a6',
                                }}
                              />
                              {status}
                            </Box>
                          </td>
                          <td className="n">{impr}</td>
                          <td className="n">{clicks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Box>
                </Box>
                <Typography sx={{ fontSize: 12, color: MUTED, mt: 1.5 }}>
                  Sample numbers from a sandbox. No real ads run.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Section>

        {/* What you practise */}
        <Section bg={SOFT} id="practise">
          <Typography component="h2" sx={{ fontSize: { xs: 26, md: 32 }, fontWeight: 500, mb: 1 }}>
            What you can practise
          </Typography>
          <Typography sx={{ color: MUTED, fontSize: 17, mb: 4, mt: 0.5, maxWidth: 680 }}>
            The screens follow the real DV360 layout, so what you learn here carries over when you
            get a live seat.
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
              gap: 2,
            }}
          >
            {practise.map((p) => (
              <Box
                key={p.title}
                sx={{ bgcolor: '#fff', border: `1px solid ${LINE}`, borderRadius: 2, p: 3 }}
              >
                <Typography component="h3" sx={{ fontSize: 17, fontWeight: 600, mb: 1 }}>
                  {p.title}
                </Typography>
                <Typography sx={{ color: MUTED, fontSize: 15, lineHeight: 1.55 }}>
                  {p.body}
                </Typography>
              </Box>
            ))}
          </Box>
        </Section>

        {/* How it works */}
        <Section id="how">
          <Typography component="h2" sx={{ fontSize: { xs: 26, md: 32 }, fontWeight: 500, mb: 4 }}>
            How it works
          </Typography>
          <Box
            sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 4 }}
          >
            {steps.map((s) => (
              <Box key={s.n}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    bgcolor: BLUE,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 600,
                    mb: 2,
                  }}
                >
                  {s.n}
                </Box>
                <Typography component="h3" sx={{ fontSize: 18, fontWeight: 600, mb: 1 }}>
                  {s.title}
                </Typography>
                <Typography sx={{ color: MUTED, fontSize: 15, lineHeight: 1.6 }}>
                  {s.body}
                </Typography>
              </Box>
            ))}
          </Box>
        </Section>

        {/* Who it is for */}
        <Section bg={SOFT} id="who">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '0.8fr 1.2fr' },
              gap: { xs: 3, md: 6 },
              alignItems: 'start',
            }}
          >
            <Typography component="h2" sx={{ fontSize: { xs: 26, md: 32 }, fontWeight: 500 }}>
              Who it is for
            </Typography>
            <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 1.5 }}>
              {forWho.map((w) => (
                <Box
                  component="li"
                  key={w}
                  sx={{
                    bgcolor: '#fff',
                    border: `1px solid ${LINE}`,
                    borderRadius: 2,
                    px: 2.5,
                    py: 2,
                    fontSize: 16,
                    lineHeight: 1.5,
                  }}
                >
                  {w}
                </Box>
              ))}
            </Box>
          </Box>
        </Section>

        {/* FAQ */}
        <Section id="faq">
          <Typography component="h2" sx={{ fontSize: { xs: 26, md: 32 }, fontWeight: 500, mb: 3 }}>
            Questions
          </Typography>
          <Box sx={{ display: 'grid', gap: 1.5, maxWidth: 820 }}>
            {faqs.map((f) => (
              <Box
                component="details"
                key={f.q}
                sx={{
                  border: `1px solid ${LINE}`,
                  borderRadius: 2,
                  px: 2.5,
                  py: 1.75,
                  '& summary': {
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: 16,
                    listStyle: 'none',
                  },
                  '& summary::-webkit-details-marker': { display: 'none' },
                  '& summary::after': {
                    content: '"+"',
                    float: 'right',
                    color: BLUE,
                    fontWeight: 500,
                  },
                  '&[open] summary::after': { content: '"–"' },
                  '& summary:focus-visible': { outline: `3px solid ${BLUE}`, outlineOffset: 4 },
                }}
              >
                <summary>{f.q}</summary>
                <Typography sx={{ color: MUTED, fontSize: 15, lineHeight: 1.6, mt: 1.25 }}>
                  {f.a}
                </Typography>
              </Box>
            ))}
          </Box>
        </Section>
        {/* Final CTA */}
        <Section id="access">
          <Box
            sx={{
              bgcolor: INK,
              color: '#fff',
              borderRadius: 3,
              p: { xs: 4, md: 6 },
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 3,
              alignItems: { xs: 'flex-start', md: 'center' },
              justifyContent: 'space-between',
            }}
          >
            <Box>
              <Typography
                component="h2"
                sx={{ fontSize: { xs: 24, md: 30 }, fontWeight: 500, mb: 1 }}
              >
                Want a seat?
              </Typography>
              <Typography sx={{ color: '#bdc1c6', fontSize: 16 }}>
                Send us a WhatsApp message. We reply with your login details.
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="large"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<WhatsAppIcon size={20} />}
              sx={{
                textTransform: 'none',
                fontSize: 16,
                px: 3,
                py: 1.25,
                bgcolor: WA_GREEN,
                color: '#0b3d1f',
                '&:hover': { bgcolor: '#1ebe5b' },
              }}
            >
              Request access
            </Button>
          </Box>
        </Section>
      </Box>

      {/* Footer */}
      <Box component="footer" sx={{ borderTop: `1px solid ${LINE}` }}>
        <Box
          sx={{
            maxWidth: 1120,
            mx: 'auto',
            px: { xs: 2.5, sm: 4 },
            py: 4,
            pb: { xs: 12, sm: 5 },
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
          }}
        >
          <Box
            component="a"
            href="https://adsmentor.in"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ display: 'inline-flex' }}
          >
            <Image
              src="/brand/adsmentor-logo-horizontal.png"
              alt="Ads Mentor"
              width={836}
              height={257}
              style={{ height: 32, width: 'auto' }}
            />
          </Box>
          <Typography sx={{ color: MUTED, fontSize: 13, maxWidth: 560 }}>
            A training simulator. No real ads run and no money is spent. Not affiliated with or
            endorsed by Google. Display &amp; Video 360 is a trademark of Google LLC.
          </Typography>
        </Box>
      </Box>

      <WhatsAppFab />
    </Box>
  );
}
