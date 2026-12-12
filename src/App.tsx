import React, { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ChaosSection } from './components/ChaosSection';
import { OrderDeskChat } from './components/OrderDeskChat';
import { SupplierDiscovery } from './components/SupplierDiscovery';
import { QuoteComparison } from './components/QuoteComparison';
import { SourceSlipDemo } from './components/SourceSlipDemo';
import { GoogleMapsSourcing } from './components/GoogleMapsSourcing';
import { CorporateCompanyHub } from './components/CorporateCompanyHub';
import { DEFAULT_REQUEST, generateQuotesForPart } from './data/catalog';
import { defaultLocations } from './services/geminiService';
import { PartRequest, SupplierQuote } from './types';

export const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<'story' | 'chat' | 'ops'>('story');
  const [currentStage, setCurrentStage] = useState(1);
  const [isCompanyHubOpen, setIsCompanyHubOpen] = useState(false);
  const [partRequest, setPartRequest] = useState<PartRequest>(DEFAULT_REQUEST);
  const [quotes, setQuotes] = useState<SupplierQuote[]>(generateQuotesForPart(DEFAULT_REQUEST));
  const [primaryQuote, setPrimaryQuote] = useState<SupplierQuote>(quotes[0]);
  const [fallbackQuote, setFallbackQuote] = useState<SupplierQuote>(quotes[1]);
  const [selectedLocId, setSelectedLocId] = useState<string>(defaultLocations[0]?.id ?? 'loc-cn');
  const [status, setStatus] = useState<
    'draft' | 'rfq_sent' | 'quoted' | 'approved' | 'paid' | 'source_slipped' | 'dock_scanned' | 'reconciled' | 'closed'
  >('quoted');

  const handleScrollToStage = (stageNum: number) => {
    setCurrentStage(stageNum);
    const elementIds = ['', 'stage-ask', 'stage-sourcing', 'stage-comparison', 'stage-sourcing-radar'];
    if (elementIds[stageNum]) {
      const el = document.getElementById(elementIds[stageNum]);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleUpdatePart = (mpn: string, qty: number, date: string) => {
    const updated: PartRequest = {
      ...partRequest,
      mpn,
      requestedQty: qty,
      needByDate: date
    };
    setPartRequest(updated);
    const newQuotes = generateQuotesForPart(updated);
    setQuotes(newQuotes);
    setPrimaryQuote(newQuotes[0]);
    setFallbackQuote(newQuotes[1]);
    setStatus('quoted');
  };

  const handleAdvanceToSourcing = () => {
    setStatus('rfq_sent');
    setCurrentStage(2);
    const el = document.getElementById('stage-sourcing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAdvanceToComparison = () => {
    setStatus('quoted');
    const el = document.getElementById('stage-comparison');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAdvanceToRadar = () => {
    setCurrentStage(3);
    const el = document.getElementById('stage-sourcing-radar');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', overflowX: 'hidden' }}>
      <CustomCursor />

      <Navbar
        currentStage={currentStage}
        onSelectStage={handleScrollToStage}
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
        isDarkTheme={viewMode === 'story' && currentStage === 0}
        onOpenCompanyHub={() => setIsCompanyHubOpen(true)}
      />

      {viewMode === 'story' && (
        <main>
          <HeroSection
            onStart={() => setViewMode('chat')}
            onScrollToNext={() => {
              const el = document.getElementById('stage-ask');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          <ChaosSection />

          <OrderDeskChat
            request={partRequest}
            onUpdatePart={handleUpdatePart}
            onAdvanceToSourcing={handleAdvanceToSourcing}
            onOpenChatbot={() => setViewMode('chat')}
            status={status}
          />

          <SupplierDiscovery
            quotes={quotes}
            onAdvanceToComparison={handleAdvanceToComparison}
            status={status}
          />

          <QuoteComparison
            primaryQuote={primaryQuote}
            fallbackQuote={fallbackQuote}
            allQuotes={quotes}
            onSelectPrimary={(q) => setPrimaryQuote(q)}
            onAdvanceToApproval={handleAdvanceToRadar}
          />

          <section
            id="stage-sourcing-radar"
            style={{
              maxWidth: 1120,
              margin: '0 auto',
              padding: '64px 24px 32px'
            }}
          >
            <GoogleMapsSourcing
              locations={defaultLocations}
              selectedId={selectedLocId}
              onSelectLocation={setSelectedLocId}
              moq={partRequest.requestedQty}
            />
          </section>

          <SourceSlipDemo />
        </main>
      )}

      {(viewMode === 'chat' || viewMode === 'ops') && (
        <main
          style={{
            paddingTop: 88,
            paddingBottom: 64,
            maxWidth: 1120,
            margin: '0 auto',
            paddingLeft: 24,
            paddingRight: 24
          }}
        >
          <div
            style={{
              marginBottom: 24,
              padding: '16px 20px',
              borderRadius: 12,
              background: '#F1F5F9',
              border: '1px solid #E2E8F0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              flexWrap: 'wrap'
            }}
          >
            <div>
              <div style={{ fontWeight: 600, color: '#07122B', fontSize: 15 }}>
                Global Sourcing Radar — Stage 1 Foundation
              </div>
              <div style={{ color: '#475569', fontSize: 13 }}>
                Full conversational Order Desk, Flight Watch, and Dock Reconciliation arrive in upcoming milestones.
              </div>
            </div>
            <button
              type="button"
              onClick={() => setViewMode('story')}
              style={{
                padding: '8px 14px',
                borderRadius: 8,
                border: '1px solid #07122B',
                background: '#07122B',
                color: '#FFFFFF',
                fontSize: 13,
                fontWeight: 500,
                cursor: 'pointer'
              }}
            >
              Back to Story
            </button>
          </div>

          <GoogleMapsSourcing
            locations={defaultLocations}
            selectedId={selectedLocId}
            onSelectLocation={setSelectedLocId}
            moq={partRequest.requestedQty}
          />
        </main>
      )}

      <CorporateCompanyHub
        isOpen={isCompanyHubOpen}
        onClose={() => setIsCompanyHubOpen(false)}
        activePartName={partRequest.description}
        poNumber="AG37-2026-9821"
        totalSpend={primaryQuote.landedCost}
        onOpenGovernance={() => setViewMode('chat')}
      />
    </div>
  );
};

export default App;
