
import React, { useState, useMemo } from 'react';
import { AppRoute, Ailment } from './types';
import { AILMENTS, CATEGORIES } from './data';
import Layout from './components/Layout';
import AilmentCard from './components/AilmentCard';
import { askRemedyAssistant } from './services/geminiService';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);
  const [selectedAilmentId, setSelectedAilmentId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const selectedAilment = useMemo(() => 
    AILMENTS.find(a => a.id === selectedAilmentId), 
    [selectedAilmentId]
  );

  const filteredAilments = useMemo(() => {
    return AILMENTS.filter(a => 
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleAilmentClick = (id: string) => {
    setSelectedAilmentId(id);
    setCurrentRoute(AppRoute.AILMENT_DETAIL);
    window.scrollTo(0, 0);
  };

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    
    setIsAiLoading(true);
    setAiResponse(null);
    try {
      const result = await askRemedyAssistant(aiQuery);
      setAiResponse(result);
    } catch (err) {
      setAiResponse("Sorry, something went wrong. Please try again later.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const renderHome = () => (
    <div>
      <section className="relative bg-emerald-50 py-20 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 opacity-10">
          <span className="text-[20rem]">🌿</span>
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-emerald-900 mb-6 leading-tight">
            Nature's Pharmacy, <br /><span className="text-emerald-600">Right in Your Kitchen.</span>
          </h2>
          <p className="text-xl text-emerald-800/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover thousands of science-backed natural remedies for common ailments and improve your wellness journey today.
          </p>
          <div className="max-w-xl mx-auto relative">
            <input 
              type="text" 
              placeholder="Search for an ailment (e.g. Acne, Headache...)"
              className="w-full px-6 py-4 rounded-full border border-emerald-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && setCurrentRoute(AppRoute.AILMENT_LIST)}
            />
            <button 
              onClick={() => setCurrentRoute(AppRoute.AILMENT_LIST)}
              className="absolute right-2 top-2 bottom-2 bg-emerald-600 text-white px-6 rounded-full font-semibold hover:bg-emerald-700 transition-colors"
            >
              Find
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Remedies</h2>
            <p className="text-gray-500">The most sought-after natural treatments this season.</p>
          </div>
          <button 
            onClick={() => setCurrentRoute(AppRoute.AILMENT_LIST)}
            className="mt-4 md:mt-0 text-emerald-600 font-semibold hover:underline"
          >
            Browse All Ailments &rarr;
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AILMENTS.slice(0, 3).map(ailment => (
            <AilmentCard key={ailment.id} ailment={ailment} onClick={handleAilmentClick} />
          ))}
        </div>
      </section>

      <section className="bg-white py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-emerald-800 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
            <div className="flex-1 z-10">
              <span className="inline-block px-4 py-1 rounded-full bg-emerald-700 text-emerald-100 text-sm font-bold mb-4 uppercase tracking-widest">
                Beta Feature
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Not sure what you need? Ask our AI.
              </h2>
              <p className="text-emerald-100/80 text-lg mb-8 leading-relaxed">
                Describe your symptoms or ask about specific herbs. Our NaturaAI assistant provides personalized natural suggestions.
              </p>
              <button 
                onClick={() => setCurrentRoute(AppRoute.AI_ASSISTANT)}
                className="bg-white text-emerald-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-50 transition-colors shadow-xl"
              >
                Start Consultation
              </button>
            </div>
            <div className="flex-1 text-8xl opacity-20 select-none">
              🤖✨🌿
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {CATEGORIES.map(cat => (
            <div 
              key={cat.id} 
              className="bg-white p-6 rounded-2xl border border-gray-100 text-center hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => {
                setSearchQuery(cat.id);
                setCurrentRoute(AppRoute.AILMENT_LIST);
              }}
            >
              <div className="text-4xl mb-4">{cat.icon}</div>
              <h3 className="font-bold text-gray-800">{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const renderAilmentList = () => (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Natural Remedy Library</h2>
        <div className="max-w-xl mx-auto">
          <input 
            type="text" 
            placeholder="Search our database..."
            className="w-full px-6 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredAilments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAilments.map(ailment => (
            <AilmentCard key={ailment.id} ailment={ailment} onClick={handleAilmentClick} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-medium text-gray-600">No matching ailments found.</h3>
          <p className="text-gray-400 mt-2">Try searching for something else or ask our AI assistant.</p>
          <button 
            onClick={() => setSearchQuery('')}
            className="mt-6 text-emerald-600 font-bold"
          >
            View All
          </button>
        </div>
      )}
    </div>
  );

  const renderAilmentDetail = () => {
    if (!selectedAilment) return renderHome();
    return (
      <div className="bg-white">
        <div className="h-[400px] w-full relative">
          <img src={selectedAilment.imageUrl} alt={selectedAilment.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-7xl mx-auto">
            <span className="text-emerald-400 font-bold tracking-widest uppercase text-sm mb-4 block">
              {selectedAilment.category}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
              {selectedAilment.name}
            </h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-4">Understanding {selectedAilment.name}</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                {selectedAilment.shortDescription}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-emerald-50 p-6 rounded-2xl">
                  <h3 className="font-bold text-emerald-900 mb-4 flex items-center">
                    <span className="mr-2">🔎</span> Common Symptoms
                  </h3>
                  <ul className="space-y-2">
                    {selectedAilment.symptoms.map((s, i) => (
                      <li key={i} className="text-emerald-800 flex items-start">
                        <span className="mr-2 text-emerald-500">•</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                    <span className="mr-2">❓</span> Primary Causes
                  </h3>
                  <ul className="space-y-2">
                    {selectedAilment.causes.map((c, i) => (
                      <li key={i} className="text-gray-700 flex items-start">
                        <span className="mr-2 text-gray-400">•</span> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">Home Remedies for {selectedAilment.name}</h2>
              <div className="space-y-12">
                {selectedAilment.remedies.map((remedy, idx) => (
                  <div key={idx} className="bg-white border-l-4 border-emerald-500 pl-6 py-2">
                    <h3 className="text-2xl font-bold text-emerald-900 mb-3">{remedy.title}</h3>
                    <p className="text-gray-700 mb-6 italic">{remedy.description}</p>
                    <div className="space-y-4">
                      <h4 className="font-bold uppercase text-xs tracking-wider text-gray-500">How to use:</h4>
                      <ol className="space-y-3">
                        {remedy.instructions.map((step, sIdx) => (
                          <li key={sIdx} className="flex gap-4">
                            <span className="flex-shrink-0 w-6 h-6 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-xs font-bold">
                              {sIdx + 1}
                            </span>
                            <span className="text-gray-800">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              <div className="bg-emerald-900 text-white p-8 rounded-3xl shadow-xl">
                <h3 className="text-xl font-bold mb-4">Safety First</h3>
                <p className="text-emerald-100 text-sm leading-relaxed mb-6">
                  While natural remedies are often safe, they can interact with medications. Always consult your doctor before starting a new regimen.
                </p>
                <div className="p-4 bg-emerald-800 rounded-xl text-xs text-emerald-300">
                  ⚠️ If you experience severe pain, high fever, or difficulty breathing, seek immediate medical attention.
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Related Conditions</h3>
                <div className="space-y-3">
                  {AILMENTS.filter(a => a.category === selectedAilment.category && a.id !== selectedAilment.id).map(a => (
                    <button 
                      key={a.id}
                      onClick={() => handleAilmentClick(a.id)}
                      className="w-full text-left p-3 hover:bg-white hover:shadow-sm rounded-lg transition-all text-sm font-medium text-emerald-700"
                    >
                      {a.name} &rarr;
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderAiAssistant = () => (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="bg-emerald-800 p-8 text-white">
          <h2 className="text-3xl font-bold mb-2">NaturaAI Assistant</h2>
          <p className="text-emerald-100">Ask about any ailment, herb, or symptom for natural advice.</p>
        </div>
        
        <div className="p-8">
          <form onSubmit={handleAiAsk} className="mb-10">
            <div className="flex gap-4">
              <input 
                type="text" 
                placeholder="Ask e.g., 'What helps with bloating after meals?'"
                className="flex-grow px-6 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-lg shadow-sm"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
              />
              <button 
                type="submit"
                disabled={isAiLoading}
                className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-colors disabled:opacity-50"
              >
                {isAiLoading ? 'Thinking...' : 'Consult'}
              </button>
            </div>
          </form>

          <div className="bg-gray-50 rounded-2xl p-8 min-h-[300px]">
            {isAiLoading ? (
              <div className="flex flex-col items-center justify-center h-full space-y-4 py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                <p className="text-gray-500 font-medium">Consulting our herbal database...</p>
              </div>
            ) : aiResponse ? (
              <div className="prose prose-emerald max-w-none">
                <div className="whitespace-pre-wrap text-gray-800 leading-relaxed font-normal">
                  {aiResponse}
                </div>
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <button 
                    onClick={() => {setAiQuery(''); setAiResponse(null);}}
                    className="text-emerald-600 font-semibold hover:underline"
                  >
                    Ask another question
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-12 space-y-6">
                <div className="text-6xl">🌿</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">How can I help you today?</h3>
                  <p className="text-gray-500 max-w-md mx-auto">
                    Tell me about what you're feeling, or ask for the benefits of a specific natural ingredient.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  {['Sleep remedies', 'Chamomile benefits', 'Natural headache relief'].map(suggestion => (
                    <button 
                      key={suggestion}
                      onClick={() => setAiQuery(suggestion)}
                      className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-emerald-700 hover:border-emerald-500 transition-colors"
                    >
                      "{suggestion}"
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Layout activeRoute={currentRoute} onNavigate={setCurrentRoute}>
      {currentRoute === AppRoute.HOME && renderHome()}
      {currentRoute === AppRoute.AILMENT_LIST && renderAilmentList()}
      {currentRoute === AppRoute.AILMENT_DETAIL && renderAilmentDetail()}
      {currentRoute === AppRoute.AI_ASSISTANT && renderAiAssistant()}
    </Layout>
  );
};

export default App;
