import React, { useState, useEffect } from 'react';
import { TripHeader } from './components/TripHeader';
import { StudentForm } from './components/StudentForm';
import { TripDetails } from './types';
import { Link as LinkIcon, Check, Settings, MessageCircle } from 'lucide-react';

// Custom UN Accessibility Logo Component
const UNAccessibilityIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="6" />
    <circle cx="50" cy="22" r="7" fill="currentColor" />
    <path 
      d="M50 29 V 55 M22 40 H 78 M50 55 L 28 78 M50 55 L 72 78" 
      stroke="currentColor" 
      strokeWidth="6" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
    <circle cx="22" cy="40" r="5.5" fill="currentColor" />
    <circle cx="78" cy="40" r="5.5" fill="currentColor" />
    <circle cx="28" cy="78" r="5.5" fill="currentColor" />
    <circle cx="72" cy="78" r="5.5" fill="currentColor" />
  </svg>
);

const App: React.FC = () => {
  // State for Trip Details (Header)
  const [tripDetails, setTripDetails] = useState<TripDetails>({
    schoolName: 'Escola Modelo',
    grade: '1º Ano',
    date: '', // Vazio para texto livre
    destination: 'Destino Exemplo'
  });

  const [isEditingHeader, setIsEditingHeader] = useState(false);
  const [isParentMode, setIsParentMode] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  // Load params from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const school = params.get('school');
    const destination = params.get('destination');
    // A data pode vir vazia, mas se tiver escola ou destino, consideramos modo pai
    
    if (school || destination) {
      // PARENT MODE: Data comes from URL
      setIsParentMode(true);
      setTripDetails({
        schoolName: school || '',
        grade: params.get('grade') || '',
        destination: destination || '',
        date: params.get('date') || ''
      });
      setIsEditingHeader(false);
    } else {
      // AGENCY MODE: Default state, ready to edit
      setIsEditingHeader(true);
    }
  }, []);

  const handleHeaderChange = (field: keyof TripDetails, value: string) => {
    setTripDetails(prev => ({ ...prev, [field]: value }));
  };

  const getShareUrl = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const params = new URLSearchParams();
    if (tripDetails.schoolName) params.append('school', tripDetails.schoolName);
    if (tripDetails.grade) params.append('grade', tripDetails.grade);
    if (tripDetails.destination) params.append('destination', tripDetails.destination);
    if (tripDetails.date) params.append('date', tripDetails.date);
    return `${baseUrl}?${params.toString()}`;
  };

  const copyLink = () => {
    const fullUrl = getShareUrl();
    navigator.clipboard.writeText(fullUrl).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 3000);
    });
  };

  // Botão de contato para os pais (Rodapé)
  const contactAgency = () => {
    const message = "Olá Patitour, estou preenchendo o formulário e tenho uma dúvida.";
    window.open(`https://wa.me/5519997474575?text=${message}`, '_blank');
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] pb-12">
      
      {/* AGENCY ADMIN PANEL - Only visible to you (when no params in URL) */}
      {!isParentMode && (
        <div className="bg-black text-white border-b border-gray-800 sticky top-0 z-50 shadow-lg">
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-3 flex flex-col md:flex-row justify-between items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-brand-yellow p-1.5 rounded text-slate-900">
                <Settings size={18} />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white leading-none">Painel da Agência</h3>
                <p className="text-[10px] text-gray-400 mt-0.5">Preencha os dados abaixo para gerar o link.</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={copyLink}
                className={`
                  flex items-center gap-2 px-6 py-2 rounded-full font-bold text-sm transition-all transform active:scale-95
                  ${linkCopied 
                    ? 'bg-gray-700 text-green-400' 
                    : 'bg-brand-green text-white hover:bg-[#538549] shadow-md'
                  }
                `}
              >
                {linkCopied ? (
                  <>
                    <Check size={16} />
                    Link Copiado!
                  </>
                ) : (
                  <>
                    <LinkIcon size={16} />
                    Copiar Link
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Branding Bar */}
      <div className="bg-white border-b border-gray-100 py-3 px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 font-bold text-brand-green text-xl tracking-tighter">
           <UNAccessibilityIcon className="w-8 h-8 text-brand-green" />
           PATITOUR
        </div>
        <div className="text-xs text-gray-400 uppercase font-medium tracking-widest hidden sm:block">
          Turismo Pedagógico
        </div>
      </div>

      {/* Dynamic Header Section */}
      <TripHeader 
        details={tripDetails}
        onChange={handleHeaderChange}
        isEditable={isEditingHeader}
        toggleEdit={() => setIsEditingHeader(!isEditingHeader)}
        isParentMode={isParentMode}
      />

      {/* Main Form Content */}
      <main className="max-w-4xl mx-auto px-4 md:px-8">
        
        <div className="text-center mb-10">
           <h2 className="text-5xl font-hand text-brand-green mb-2 drop-shadow-sm">Tudo sobre mim</h2>
           <p className="text-gray-500 font-medium max-w-lg mx-auto">
             Este formulário nos ajuda a garantir que a experiência do aluno seja segura, divertida e acolhedora.
           </p>
        </div>

        <StudentForm tripDetails={tripDetails} />

        {/* Footer Credits */}
        <footer className="mt-16 border-t border-gray-200 pt-8 text-center text-gray-400 text-sm mb-8 flex flex-col items-center gap-4">
          <div>
            <p>© {new Date().getFullYear()} Patitour Turismo Pedagógico.</p>
            <p className="mt-2">
              Metodologia inspirada por <span className="font-bold text-brand-green">Fabrine Fernandes Psicopedagoga</span>.
            </p>
          </div>
          
          <button 
            onClick={contactAgency}
            className="flex items-center gap-2 bg-[#25D366] text-white hover:bg-[#20bd5a] font-bold text-xs px-4 py-2 rounded-full shadow-sm transition-all"
          >
            <MessageCircle size={14} />
            Dúvidas? Fale Conosco
          </button>
        </footer>
      </main>
    </div>
  );
};

export default App;