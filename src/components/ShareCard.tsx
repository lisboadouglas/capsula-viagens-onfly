import { forwardRef } from 'react'
import type { RetrospectiveData } from '../data/types'

interface ShareCardProps {
  data: RetrospectiveData
}

const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(({ data }, ref) => {
  const { bigNumbers, map, savings } = data
  const topRoute = map.topRoutes[0]

  return (
    <div
      ref={ref}
      style={{
        width: 1200,
        height: 630,
        background: 'linear-gradient(135deg, #0a1628 0%, #0e3355 60%, #0a1628 100%)',
        display: 'flex',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Poppins', sans-serif",
        color: '#ffffff',
      }}
    >
      {/* Subtle decorative circles */}
      <div
        style={{
          position: 'absolute',
          top: -80,
          right: 200,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(12,147,245,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -60,
          left: 100,
          width: 250,
          height: 250,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(12,147,245,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Left content area (~65%) */}
      <div
        style={{
          flex: '0 0 65%',
          padding: '48px 48px 40px 48px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Top: Logo + Title */}
        <div>
          <img
            src="/logo-onfly-azul.svg"
            alt="Onfly"
            crossOrigin="anonymous"
            style={{
              height: 32,
              marginBottom: 16,
              filter: 'brightness(2)',
            }}
          />
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
              color: '#ffffff',
            }}
          >
            Wrapped Onfly {data.year}
          </div>
          <div
            style={{
              width: 48,
              height: 3,
              background: '#0C93F5',
              borderRadius: 2,
              marginTop: 12,
            }}
          />
        </div>

        {/* Big numbers grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px 40px',
            marginTop: 8,
          }}
        >
          <div>
            <div style={{ fontSize: 36, fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
              {bigNumbers.totalTrips.toLocaleString('pt-BR')}
            </div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 2, fontWeight: 400 }}>
              viagens
            </div>
          </div>
          <div>
            <div style={{ fontSize: 36, fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
              R$ {bigNumbers.totalManaged}{bigNumbers.totalManagedUnit}
            </div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 2, fontWeight: 400 }}>
              gerenciados
            </div>
          </div>
          <div>
            <div style={{ fontSize: 36, fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
              {bigNumbers.activeCompanies.toLocaleString('pt-BR')}
            </div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 2, fontWeight: 400 }}>
              empresas
            </div>
          </div>
          <div>
            <div style={{ fontSize: 36, fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
              {bigNumbers.connectedCities}
            </div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 2, fontWeight: 400 }}>
              cidades
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* Top route */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(12,147,245,0.1)',
              borderRadius: 8,
              padding: '10px 16px',
              border: '1px solid rgba(12,147,245,0.2)',
            }}
          >
            <span style={{ fontSize: 18 }}>✈️</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#0C93F5' }}>
                {topRoute.from} → {topRoute.to}
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                a rota mais percorrida
              </div>
            </div>
          </div>

          {/* Economy highlight */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(34,197,94,0.08)',
              borderRadius: 8,
              padding: '10px 16px',
              border: '1px solid rgba(34,197,94,0.2)',
            }}
          >
            <span style={{ fontSize: 18 }}>💰</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#22c55e' }}>
                R$ {savings.totalSaved}{savings.totalSavedUnit} economizados
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                economia gerada pela plataforma
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', fontWeight: 400 }}>
          onfly.com.br
        </div>
      </div>

      {/* Right side: Ingrid photo (~35%) */}
      <div
        style={{
          flex: '0 0 35%',
          position: 'relative',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <img
          src="/banner-ingrid.webp"
          alt="Ingrid Guimarães"
          crossOrigin="anonymous"
          style={{
            height: '100%',
            width: 'auto',
            objectFit: 'cover',
            objectPosition: 'top center',
            position: 'absolute',
            bottom: 0,
            right: 0,
          }}
        />
        {/* Gradient overlay to blend with left side */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, #0a1628 0%, transparent 40%)',
            zIndex: 1,
          }}
        />
      </div>
    </div>
  )
})

ShareCard.displayName = 'ShareCard'

export default ShareCard
