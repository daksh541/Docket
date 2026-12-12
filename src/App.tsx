import React, { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ChaosSection } from './components/ChaosSection';
import { OrderDeskChat } from './components/OrderDeskChat';
import { SupplierDiscovery } from './components/SupplierDiscovery';
import { QuoteComparison } from './components/QuoteComparison';
import { ApprovalView } from './components/ApprovalView';
import { SourceSlipDemo } from './components/SourceSlipDemo';
import { ChatbotInterface } from './components/ChatbotInterface';
import { CorporateCompanyHub } from './components/CorporateCompanyHub';
import { DEFAULT_REQUEST, generateQuotesForPart } from './data/catalog';
import { PartRequest, SupplierQuote } from './types';

export const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<'story' | 'chat' | 'ops'>('chat');
  const [currentStage, setCurrentStage] = useState(1);
  const [isCompanyHubOpen, setIsCompanyHubOpen] = useState(false);
  const [partRequest, setPartRequest] = useState<PartRequest>(DEFAULT_REQUEST);
  const [quotes, setQuotes] = useState<SupplierQuote[]>(generateQuotesForPart(DEFAULT_REQUEST));
  const [primaryQuote, setPrimaryQuote] = useState<SupplierQuote>(quotes[0]);
  const [fallbackQuote, setFallbackQuote] = useState<SupplierQuote>(quotes[1]);
  const [status, setStatus] = useState<
    'draft' | 'rfq_sent' | 'quoted' | 'approved' | 'paid' | 'source_slipped' | 'dock_scanned' | 'reconciled' | 'closed'
  >('quoted');

  const handleScrollToStage = (stageNum: number) => {
    setCurrentStage(stageNum);
    const elementIds = ['', 'stage-ask', 'stage-sourcing', 'stage-approve'];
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

  const handleAdvanceToApproval = () => {
    setCurrentStage(3);
    const el = document.getElementById('stage-approve');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApprovePayment = () => {
    setStatus('paid');
    setCurrentStage(3);
  };

  const handleAdvanceToChatOps = () => {
    setViewMode('chat');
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
            onAdvanceToApproval={handleAdvanceToApproval}
          />

          <ApprovalView
            quote={primaryQuote}
            status={status}
            onApprovePayment={handleApprovePayment}
            onAdvanceToNext={handleAdvanceToChatOps}
          />

          <SourceSlipDemo />
        </main>
      )}

      {viewMode === 'chat' && (
        <div
          style={{
            position: 'fixed',
            top: 58,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: 'calc(100vh - 58px)',
            boxSizing: 'border-box',
            overflow: 'hidden',
            background: '#FAFBFD',
            zIndex: 10
          }}
        >
          <ChatbotInterface onBackToStory={() => setViewMode('story')} />
        </div>
      )}

      {viewMode === 'ops' && (
        <main
          style={{
            paddingTop: 104,
            paddingBottom: 64,
            maxWidth: 820,
            margin: '0 auto',
            paddingLeft: 24,
            paddingRight: 24
          }}
        >
          <div
            style={{
              padding: '28px 32px',
              borderRadius: 16,
              background: '#F8FAFC',
              border: '1px solid #E2E8F0'
            }}
          >
            <div style={{ fontWeight: 700, color: '#07122B', fontSize: 18, marginBottom: 8 }}>
              Production Ops Console — Arriving in Stage 3
            </div>
            <p style={{ color: '#475569', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
              Stage 2 introduces the full autonomous Order Desk Chatbot, VoIP vendor call &amp; encrypted messaging
              workflows, Waybill Flight Watch, and Live Reactive Invoice generation. The Production Ops Console,
              3-Way Dock Match, Inventory Shelf, and BOM Watch land in Stage 3.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setViewMode('chat')}
                style={{
                  padding: '10px 16px',
                  borderRadius: 8,
                  border: 'none',
                  background: '#309EFE',
                  color: '#FFFFFF',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Open Order Desk Chat
              </button>
              <button
                type="button"
                onClick={() => setViewMode('story')}
                style={{
                  padding: '10px 16px',
                  borderRadius: 8,
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  color: '#07122B',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Back to Story Showcase
              </button>
            </div>
          </div>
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
